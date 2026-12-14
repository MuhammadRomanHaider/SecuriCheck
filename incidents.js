/* =========================================================
   SecuriCheck — Module 3: Local Incident Log & Adaptive Recovery
   100% On-Device Storage | Source-Aware Checklist Generator
   ========================================================= */

const INCIDENTS_STORAGE_KEY = "sc_incidents_v1";

const SOURCE_APPS = [
  { id: "gmail", en: "Gmail / Email", ur: "جی میل / ای میل", icon: "✉️" },
  { id: "whatsapp", en: "WhatsApp", ur: "واٹس ایپ", icon: "💬" },
  { id: "instagram", en: "Instagram", ur: "انسٹاگرام", icon: "📸" },
  { id: "facebook", en: "Facebook", ur: "فیس بک", icon: "📘" },
  { id: "linkedin", en: "LinkedIn", ur: "لنکڈ ان", icon: "💼" },
  { id: "other", en: "SMS / Other", ur: "ایس ایم ایس / دیگر", icon: "📱" }
];

const APP_SECURITY_HINTS = {
  gmail: {
    en: "Gmail → Google Account → Security → Your devices (sign out unknown devices) & 2-Step Verification.",
    ur: "جی میل ← Google Account ← Security ← Your devices (نامعلوم ڈیوائسز ہٹائیں) اور 2-Step Verification آن کریں۔"
  },
  whatsapp: {
    en: "WhatsApp → Settings → Linked Devices (log out unknown sessions) & Account → Two-step verification.",
    ur: "واٹس ایپ ← Settings ← Linked Devices (نامعلوم سیشن ہٹائیں) اور Two-step verification آن کریں۔"
  },
  instagram: {
    en: "Instagram → Settings → Accounts Center → Password and security → Where you're logged in.",
    ur: "انسٹاگرام ← Settings ← Accounts Center ← Password and security ← Where you're logged in۔"
  },
  facebook: {
    en: "Facebook → Settings & privacy → Accounts Center → Password and security → Change password & 2FA.",
    ur: "فیس بک ← Settings & privacy ← Accounts Center ← Password and security ← پاس ورڈ تبدیل کریں اور 2FA آن کریں۔"
  },
  linkedin: {
    en: "LinkedIn → Settings & Privacy → Sign in & security → Where you're signed in & Two-step verification.",
    ur: "لنکڈ ان ← Settings & Privacy ← Sign in & security ← سیشنز چیک کریں اور Two-step verification آن کریں۔"
  },
  other: {
    en: "Open the affected account's Security settings, change your password, and enable 2FA.",
    ur: "متعلقہ اکاؤنٹ کی Security سیٹنگز کھولیں، پاس ورڈ تبدیل کریں اور 2FA آن کریں۔"
  }
};

function loadIncidents() {
  try {
    const raw = localStorage.getItem(INCIDENTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveIncidents(incidents) {
  localStorage.setItem(INCIDENTS_STORAGE_KEY, JSON.stringify(incidents));
}

function clearAllIncidents() {
  localStorage.removeItem(INCIDENTS_STORAGE_KEY);
}

// Generate an adaptive recovery checklist based on user impact & source app
function buildAdaptiveChecklist(sourceId, impact) {
  const hint = APP_SECURITY_HINTS[sourceId] || APP_SECURITY_HINTS.other;

  if (impact === "credentials") {
    return [
      {
        id: "c1",
        done: false,
        enTitle: "Change your password immediately (and anywhere you reused it)",
        urTitle: "فوری طور پر اپنا پاس ورڈ تبدیل کریں (اور جہاں وہی پاس ورڈ استعمال ہوا ہو)",
        enHint: hint.en,
        urHint: hint.ur
      },
      {
        id: "c2",
        done: false,
        enTitle: "Revoke unknown active sessions / linked devices",
        urTitle: "تمام نامعلوم فعال سیشنز یا منسلک ڈیوائسز لاگ آؤٹ کریں",
        enHint: "Kick out any attacker who already signed in with the stolen code or password.",
        urHint: "اگر کسی نے چوری شدہ کوڈ سے لاگ ان کیا ہو تو اسے فوراً باہر نکالیں۔"
      },
      {
        id: "c3",
        done: false,
        enTitle: "Turn on 2-Factor Authentication (2FA)",
        urTitle: "ٹو فیکٹر آتھنٹیکیشن (2FA) فعال کریں",
        enHint: "Use an authenticator app or SMS backup so a password alone is never enough.",
        urHint: "آتھنٹیکیٹر ایپ یا ایس ایم ایس کوڈ فعال کریں تاکہ صرف پاس ورڈ کافی نہ ہو۔"
      },
      {
        id: "c4",
        done: false,
        enTitle: "Report the sender & warn classmates/family if needed",
        urTitle: "بھیجنے والے کو رپورٹ کریں اور ضرورت ہو تو دوستوں/گھر والوں کو آگاہ کریں",
        enHint: "Mark the message as Phishing/Spam so the platform blocks it for others too.",
        urHint: "پیغام کو Phishing یا Spam رپورٹ کریں تاکہ دوسرے بھی محفوظ رہیں۔"
      }
    ];
  }

  if (impact === "clicked") {
    return [
      {
        id: "k1",
        done: false,
        enTitle: "Close the browser tab & do not enter any info",
        urTitle: "براؤزر ٹیب فوراً بند کریں اور کوئی معلومات درج نہ کریں",
        enHint: "Simply opening a page without typing or installing anything limits most phishing harm.",
        urHint: "صرف لنک کھلنے پر معلومات دیے بغیر بند کر دینے سے زیادہ تر نقصان سے بچا جا سکتا ہے۔"
      },
      {
        id: "k2",
        done: false,
        enTitle: "Check Downloads folder & delete any unexpected file/APK",
        urTitle: "ڈاؤن لوڈز فولڈر چیک کریں اور کوئی بھی غیر متوقع فائل یا APK ڈیلیٹ کریں",
        enHint: "Never install downloaded files from unknown links.",
        urHint: "نامعلوم لنکس سے ڈاؤن لوڈ ہونے والی کوئی فائل ہرگز انسٹال نہ کریں۔"
      },
      {
        id: "k3",
        done: false,
        enTitle: "Clear browser site data / cookies if it looked suspicious",
        urTitle: "اگر پیج مشکوک تھا تو براؤزر کی کوکیز اور سائٹ ڈیٹا صاف کریں",
        enHint: "Browser Settings → Privacy → Clear recent browsing/site data.",
        urHint: "براؤزر سیٹنگز ← Privacy ← حالیہ سائٹ ڈیٹا صاف کریں۔"
      },
      {
        id: "k4",
        done: false,
        enTitle: "Report & block the sender in the source app",
        urTitle: "متعلقہ ایپ میں بھیجنے والے کو بلاک اور رپورٹ کریں",
        enHint: hint.en,
        urHint: hint.ur
      }
    ];
  }

  // impact === "received" (Only received it — light prevention checklist)
  return [
    {
      id: "r1",
      done: false,
      enTitle: "Mark as Spam / Phishing in the source app",
      urTitle: "متعلقہ ایپ میں پیغام کو اسپیم یا فشنگ رپورٹ کریں",
      enHint: "Helps automated filters block the same scam for other students.",
      urHint: "اس سے دوسرے طلباء کو بھی اس دھوکے سے بچانے میں مدد ملتی ہے۔"
    },
    {
      id: "r2",
      done: false,
      enTitle: "Block the unknown sender & delete the message",
      urTitle: "نامعلوم بھیجنے والے کو بلاک کریں اور پیغام حذف کر دیں",
      enHint: "Prevents accidental taps on the link later.",
      urHint: "تاکہ بعد میں غلطی سے بھی لنک پر کلک نہ ہو۔"
    }
  ];
}

function createIncidentRecord({ url, rootDomain, riskLevel, riskScore, sourceId, impact, note }) {
  return {
    id: "inc_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    createdAt: new Date().toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) +
      " · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    url: url || "(No URL attached)",
    rootDomain: rootDomain || "Manual Entry",
    riskLevel: riskLevel || "suspicious",
    riskScore: typeof riskScore === "number" ? riskScore : null,
    sourceId: sourceId || "gmail",
    impact: impact || "received",
    note: (note || "").trim(),
    steps: buildAdaptiveChecklist(sourceId, impact)
  };
}