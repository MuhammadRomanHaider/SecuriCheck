/* =========================================================
   SecuriCheck — Module 2 (Refined): On-Device Heuristic Engine
   100% Client-Side | Zero Network Calls | LOTS Cloud Detection
   ========================================================= */

const TWO_PART_TLDS = new Set([
  "gov.pk", "edu.pk", "com.pk", "org.pk", "net.pk",
  "co.uk", "ac.uk", "gov.uk", "com.au", "co.in"
]);

const URL_SHORTENERS = new Set([
  "bit.ly", "tinyurl.com", "t.co", "rb.gy", "cutt.ly",
  "is.gd", "shorturl.at", "ow.ly", "goo.gl", "tiny.cc"
]);

// Public cloud storage / static hosting commonly abused in LOTS phishing
const PUBLIC_CLOUD_HOSTS = new Set([
  "storage.googleapis.com",
  "storage.cloud.google.com",
  "firebasestorage.googleapis.com",
  "s3.amazonaws.com",
  "blob.core.windows.net",
  "r2.dev",
  "web.app"
]);

const HIGH_RISK_TLDS = new Set([
  "xyz", "top", "click", "tk", "ml", "ga", "cf", "gq",
  "zip", "mov", "work", "loan", "buzz", "rest", "icu"
]);

const PROTECTED_BRANDS = [
  { name: "Gmail / Google", tokens: ["gmail", "google"], official: ["google.com", "gmail.com", "googleapis.com"] },
  { name: "WhatsApp", tokens: ["whatsapp"], official: ["whatsapp.com", "wa.me"] },
  { name: "Facebook", tokens: ["facebook"], official: ["facebook.com", "fb.com", "meta.com"] },
  { name: "Instagram", tokens: ["instagram"], official: ["instagram.com"] },
  { name: "LinkedIn", tokens: ["linkedin"], official: ["linkedin.com"] },
  { name: "Microsoft / Outlook", tokens: ["microsoft", "outlook", "office365"], official: ["microsoft.com", "outlook.com", "live.com", "office.com"] },
  { name: "PayPal", tokens: ["paypal"], official: ["paypal.com"] },
  { name: "JazzCash / Easypaisa", tokens: ["jazzcash", "easypaisa"], official: ["jazzcash.com.pk", "easypaisa.com.pk"] },
  { name: "HEC Pakistan", tokens: ["hecgov", "hec-pk"], official: ["hec.gov.pk"] }
];

const SUSPICIOUS_URL_KEYWORDS = [
  "verify", "login", "signin", "update", "suspend", "urgent", "inactive",
  "security-alert", "confirm", "account", "otp", "prize", "bonus", "wallet", "storage"
];

const URGENCY_MESSAGE_PHRASES = [
  "urgent", "immediately", "suspended", "unusual sign-in", "final reminder",
  "verify your account", "review options", "storage", "click here", "limited time", "won a prize", "otp"
];

const TRACKING_PARAM_KEYS = new Set([
  "pid", "uid", "vid", "cid", "act", "tid", "mid", "rid", "clickid", "trk", "token", "email"
]);

function normalizeLookalikes(text) {
  return text
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s");
}

// Safely extract hidden <a href="..."> URL from copied HTML (e.g., Gmail buttons)
function extractUrlFromHtml(htmlString) {
  if (!htmlString) return null;
  try {
    const doc = new DOMParser().parseFromString(htmlString, "text/html");
    const links = Array.from(doc.querySelectorAll("a[href]"));
    for (const a of links) {
      const href = (a.getAttribute("href") || "").trim();
      if (/^https?:\/\//i.test(href)) {
        return href;
      }
    }
  } catch {
    return null;
  }
  return null;
}

// Extract the first URL from a pasted link or full chat/email message
function extractUrlFromText(rawText) {
  const cleaned = rawText.trim();
  if (!cleaned) return null;

  const explicitMatch = cleaned.match(/https?:\/\/[^\s<>"']+/i);
  if (explicitMatch) {
    return {
      rawUrl: explicitMatch[0].replace(/[.,!?;:)\]]+$/, ""),
      extractedFromMessage: cleaned.length > explicitMatch[0].length + 5,
      protocolOmitted: false
    };
  }

  const bareMatch = cleaned.match(/\b(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s<>"']*)?/i);
  if (bareMatch) {
    const candidate = bareMatch[0].replace(/[.,!?;:)\]]+$/, "");
    if (/[a-zA-Z]/.test(candidate.split(".").pop())) {
      return {
        rawUrl: candidate,
        extractedFromMessage: cleaned.length > candidate.length + 5,
        protocolOmitted: true
      };
    }
  }

  return null;
}

function splitDomainParts(hostname) {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  const isIPv4 = /^(\d{1,3}\.){3}\d{1,3}$/.test(host);
  if (isIPv4) {
    return { subdomain: "(none)", rootDomain: host, tld: "IPv4 Address", isIPv4: true };
  }

  const parts = host.split(".");
  if (parts.length < 2) {
    return { subdomain: "(none)", rootDomain: host, tld: "(unknown)", isIPv4: false };
  }

  const lastTwo = parts.slice(-2).join(".");
  if (TWO_PART_TLDS.has(lastTwo) && parts.length >= 3) {
    return {
      subdomain: parts.slice(0, -3).join(".") || "(none)",
      rootDomain: parts.slice(-3).join("."),
      tld: "." + lastTwo,
      isIPv4: false
    };
  }

  return {
    subdomain: parts.slice(0, -2).join(".") || "(none)",
    rootDomain: parts.slice(-2).join("."),
    tld: "." + parts[parts.length - 1],
    isIPv4: false
  };
}

function isPublicCloudHost(hostname) {
  if (PUBLIC_CLOUD_HOSTS.has(hostname)) return true;
  return Array.from(PUBLIC_CLOUD_HOSTS).some((h) => hostname.endsWith("." + h));
}

function analyzeInput(rawInput, options = {}) {
  const extracted = extractUrlFromText(rawInput);
  if (!extracted) {
    // Detect if user probably copied a button label (e.g., "REVIEW OPTIONS") without its URL
    const words = rawInput.trim().split(/\s+/).filter(Boolean);
    const looksLikeButtonText = words.length >= 1 && words.length <= 5 && !rawInput.includes(".");
    return { valid: false, looksLikeButtonText };
  }

  const parseTarget = extracted.protocolOmitted
    ? "https://" + extracted.rawUrl
    : extracted.rawUrl;

  let urlObj;
  try {
    urlObj = new URL(parseTarget);
  } catch {
    return { valid: false, looksLikeButtonText: false };
  }

  const hostname = urlObj.hostname.toLowerCase();
  const domainParts = splitDomainParts(hostname);
  const fullPath = (urlObj.pathname + urlObj.search).toLowerCase();
  const normalizedHost = normalizeLookalikes(hostname);
  const cloudHosted = isPublicCloudHost(hostname);
  const isShortener = URL_SHORTENERS.has(domainParts.rootDomain);

  // Parse query parameters for Sandbox inspection
  const queryParams = [];
  const trackingKeysHit = [];
  urlObj.searchParams.forEach((value, key) => {
    queryParams.push({ key, value });
    if (TRACKING_PARAM_KEYS.has(key.toLowerCase())) {
      trackingKeysHit.push(key);
    }
  });

  let score = 0;
  const findings = [];

  // Rule 1: Explicit unencrypted HTTP
  if (!extracted.protocolOmitted && urlObj.protocol === "http:") {
    score += 20;
    findings.push({
      severity: "warn",
      points: 20,
      en: "Uses unencrypted HTTP instead of HTTPS — sensitive data or passwords can be exposed.",
      ur: "یہ لنک محفوظ HTTPS کے بجائے غیر محفوظ HTTP استعمال کر رہا ہے۔"
    });
  }

  // Rule 2: Raw IP address
  if (domainParts.isIPv4) {
    score += 40;
    findings.push({
      severity: "high",
      points: 40,
      en: "Points directly to a raw IP address instead of a real website domain — a classic phishing tactic.",
      ur: "یہ لنک اصل ویب سائٹ نام کے بجائے براہ راست IP ایڈریس استعمال کر رہا ہے۔"
    });
  }

  // Rule 3: "@" redirect trick
  if (extracted.rawUrl.includes("@")) {
    score += 40;
    findings.push({
      severity: "high",
      points: 40,
      en: "Contains an '@' symbol inside the link, which browsers use to hide the real destination.",
      ur: "لنک میں '@' کی علامت ہے جو اصل منزل کو چھپانے کے لیے استعمال ہو سکتی ہے۔"
    });
  }

  // Rule 4: Punycode / Homograph lookalikes
  if (hostname.includes("xn--") || /[^\x00-\x7F]/.test(hostname)) {
    score += 40;
    findings.push({
      severity: "high",
      points: 40,
      en: "Uses disguised international/Punycode characters that mimic legitimate domain names.",
      ur: "ڈومین میں ملتے جلتے جعلی حروف (Punycode) استعمال کیے گئے ہیں۔"
    });
  }

  // Rule 5: Abused Public Cloud Storage / LOTS Phishing (e.g., storage.googleapis.com)
  if (cloudHosted) {
    score += 35;
    findings.push({
      severity: "high",
      points: 35,
      en: `Hosted on public cloud storage (${hostname}) where anyone can upload fake pages to bypass spam filters.`,
      ur: `یہ لنک عوامی کلاؤڈ اسٹوریج (${hostname}) پر موجود ہے جہاں کوئی بھی جعلی پیج اپ لوڈ کر سکتا ہے۔`
    });

    if (/\.(html?|php|aspx?)(\?|$)/i.test(urlObj.pathname)) {
      score += 20;
      findings.push({
        severity: "high",
        points: 20,
        en: "Serves a standalone HTML webpage directly from a public storage bucket — a major cloud-phishing pattern.",
        ur: "یہ عوامی اسٹوریج بکٹ سے براہ راست HTML پیج چلا رہا ہے جو کلاؤڈ فشنگ کی بڑی علامت ہے۔"
      });
    }
  }

  // Rule 6: Brand Impersonation / Typosquatting
  for (const brand of PROTECTED_BRANDS) {
    const isOfficial = brand.official.includes(domainParts.rootDomain);
    if (!isOfficial) {
      const matched = brand.tokens.some(
        (token) => hostname.includes(token) || normalizedHost.includes(token)
      );
      if (matched) {
        score += 45;
        findings.push({
          severity: "high",
          points: 45,
          en: `Impersonates ${brand.name}, but the real owner domain is "${domainParts.rootDomain}".`,
          ur: `یہ لنک ${brand.name} کی نقل کر رہا ہے، جبکہ اصل ڈومین "${domainParts.rootDomain}" ہے۔`
        });
        break;
      }
    }
  }

  // Rule 7: URL Shortener
  if (isShortener) {
    score += 30;
    findings.push({
      severity: "warn",
      points: 30,
      en: `Uses a link shortener (${domainParts.rootDomain}) that hides where the link actually leads.`,
      ur: `یہ لنک شارٹنر (${domainParts.rootDomain}) استعمال کرتا ہے جو اصل ویب سائٹ کو چھپاتا ہے۔`
    });
  }

  // Rule 8: Email Campaign / Victim Tracking Parameters
  if (trackingKeysHit.length >= 2) {
    score += 15;
    findings.push({
      severity: "warn",
      points: 15,
      en: `Includes victim-tracking IDs (${trackingKeysHit.slice(0, 3).join(", ")}) often used in mass phishing campaigns.`,
      ur: `اس لنک میں ٹریکنگ کوڈز (${trackingKeysHit.slice(0, 3).join(", ")}) شامل ہیں جو فشنگ مہمات میں استعمال ہوتے ہیں۔`
    });
  }

  // Rule 9: High-risk TLD
  const cleanTld = domainParts.tld.replace(/^\./, "");
  if (HIGH_RISK_TLDS.has(cleanTld)) {
    score += 20;
    findings.push({
      severity: "warn",
      points: 20,
      en: `Uses the ".${cleanTld}" extension, which is frequently used in low-cost phishing campaigns.`,
      ur: `اس لنک کا اختتام ".${cleanTld}" پر ہے جو اکثر فشنگ لنکس میں استعمال ہوتا ہے۔`
    });
  }

  // Rule 10: Deep subdomains & credential-lure keywords
  const subCount = domainParts.subdomain === "(none)" ? 0 : domainParts.subdomain.split(".").length;
  if (subCount >= 3) {
    score += 15;
    findings.push({
      severity: "warn",
      points: 15,
      en: "Contains unusually deep subdomains, often used to push the true domain out of sight.",
      ur: "اس لنک میں بہت زیادہ سب ڈومینز ہیں جو اصل ڈومین کو چھپا سکتے ہیں۔"
    });
  }

  const matchedKeywords = SUSPICIOUS_URL_KEYWORDS.filter(
    (kw) => fullPath.includes(kw) || hostname.includes(kw)
  );
  if (matchedKeywords.length >= 2) {
    score += 15;
    findings.push({
      severity: "warn",
      points: 15,
      en: `Link contains account-lure words (${matchedKeywords.slice(0, 3).join(", ")}) common in credential traps.`,
      ur: `لنک میں مشتبہ الفاظ (${matchedKeywords.slice(0, 3).join(", ")}) شامل ہیں۔`
    });
  }

  // Rule 11: Urgency cues in surrounding message text
  if (extracted.extractedFromMessage) {
    const lowerMsg = rawInput.toLowerCase();
    const urgencyHits = URGENCY_MESSAGE_PHRASES.filter((p) => lowerMsg.includes(p));
    if (urgencyHits.length > 0) {
      score += 10;
      findings.push({
        severity: "info",
        points: 10,
        en: `Surrounding message uses urgency pressure ("${urgencyHits[0]}") — scammers rush victims so they don't verify.`,
        ur: `پیغام میں جلدی کرنے کا دباؤ ("${urgencyHits[0]}") ڈالا جا رہا ہے جو دھوکہ دہی کی علامت ہے۔`
      });
    }
  }

  score = Math.min(100, score);

  let level = "safe";
  if (score >= 55) {
    level = "high";
  } else if (score >= 25) {
    level = "suspicious";
  }

  const severityRank = { high: 3, warn: 2, info: 1 };
  findings.sort((a, b) => severityRank[b.severity] - severityRank[a.severity]);

  let hostTypeEn = "Standard Web Host";
  let hostTypeUr = "عام ویب ہوسٹ";
  if (cloudHosted) {
    hostTypeEn = "Public Cloud Storage Bucket (LOTS)";
    hostTypeUr = "عوامی کلاؤڈ اسٹوریج بکٹ";
  } else if (isShortener) {
    hostTypeEn = "URL Shortener / Redirector";
    hostTypeUr = "لنک شارٹنر / ری ڈائریکٹر";
  } else if (domainParts.isIPv4) {
    hostTypeEn = "Raw IPv4 Server";
    hostTypeUr = "براہ راست IP ایڈریس";
  }

  return {
    valid: true,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    rawUrl: extracted.rawUrl,
    protocol: extracted.protocolOmitted ? "Omitted (assumed HTTPS)" : urlObj.protocol.replace(":", "").toUpperCase(),
    tlsSecure: extracted.protocolOmitted || urlObj.protocol === "https:",
    hostname,
    subdomain: domainParts.subdomain,
    rootDomain: domainParts.rootDomain,
    tld: domainParts.tld,
    path: urlObj.pathname || "/",
    pathAndQuery: (urlObj.pathname + urlObj.search) || "/",
    queryParams,
    trackingKeysHit,
    hostTypeEn,
    hostTypeUr,
    extractedFromMessage: extracted.extractedFromMessage,
    extractedFromHtml: Boolean(options.extractedFromHtml),
    score,
    level,
    findings
  };
}