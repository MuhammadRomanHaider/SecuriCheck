/* =========================================================
   SecuriCheck — Complete App Controller (Modules 1, 2 & 3)
   ========================================================= */

const I18N = {
  en: {
    splashTagline: "100% On-Device Phishing Inspector",
    splashHint: "Tap anywhere to continue",
    privacyBadge: "100% On-Device · Private",
    scanTitle: "Inspect a Suspicious Link",
    scanSubtitle: "Paste a URL, a copied Gmail button, or a full WhatsApp message. Links stay non-clickable and are checked locally.",
    inputLabel: "Suspicious link or message text",
    btnClear: "Clear",
    inputHelp: "Tip: Long-press any chat message or email button and tap Copy Link Address so you never accidentally open it.",
    btnPaste: "📋 Paste",
    btnScan: "🔍 Inspect Link",
    samplesTitle: "Try a Quick Sample",
    samplesSubtitle: "Test how SecuriCheck flags safe, shortened, cloud-hosted, and spoofed URLs:",
    sampleSafe: "Safe Site",
    sampleSuspicious: "Shortened Link",
    sampleCloud: "Cloud Phish",
    samplePhishing: "Fake Gmail",
    emptyScanTitle: "Ready to Inspect",
    emptyScanDesc: "Paste a link or tap a sample above to view its risk level, plain-language warning reasons, and technical breakdown.",
    sandboxTitle: "Safe Preview Sandbox",
    sandboxSubtitle: "Inspect URL anatomy and tracking parameters safely—scripts, cookies, and live browsing are blocked.",
    emptySandboxTitle: "No Link Loaded in Sandbox",
    emptySandboxDesc: "Scan a link first and choose 'Inspect in Safe Preview Sandbox' to examine it safely without exposing your browser sessions.",
    incidentsTitle: "Incident Log & Recovery",
    incidentsSubtitle: "Track suspicious messages locally and follow guided recovery steps if you tapped a bad link.",
    filterAll: "All",
    filterActive: "In Progress",
    filterSecured: "Secured",
    btnManualLog: "➕ Log Incident",
    btnWipeAll: "🗑️ Wipe All",
    emptyIncidentsTitle: "No Incidents Logged Yet",
    emptyIncidentsDesc: "After scanning a suspicious link, tap 'Log Incident & Recovery' to track source apps and complete tailored safety steps.",
    guideTitle: "Safety Guide & Privacy",
    guideSubtitle: "Learn how to copy links safely (including email buttons), manage your local privacy, and view HCI principles.",
    copyGuideTitle: "How to Copy a Link Without Opening It",
    copyStep1: "In WhatsApp or Instagram: long-press the entire message and tap Copy or Share → SecuriCheck.",
    copyStep2: "For clickable Gmail buttons (like 'Review Options'): long-press on mobile or right-click on PC and tap 'Copy link address'.",
    copyStep3: "Paste it into SecuriCheck—even copied HTML buttons are extracted safely without opening your browser.",
    privacyCardTitle: "Zero-Upload Privacy Guarantee",
    privacyCardDesc: "All link checks and incident records run 100% inside your device's browser. Nothing is sent to any server, developer, or third party.",
    btnWipeDevice: "🗑️ Wipe All Local Data From This Device",
    hciAccordionTitle: "🎓 About & HCI Principles Applied",
    navScan: "Scan",
    navSandbox: "Sandbox",
    navIncidents: "Incidents",
    navGuide: "Guide",
    logModalTitle: "Log Incident & Build Recovery Steps",
    logUrlLabel: "Suspicious Link / Reference",
    logSourceLabel: "Where did you receive it?",
    logImpactLabel: "What happened?",
    impactReceived: "Only received it (did not click)",
    impactClicked: "I tapped / opened the link",
    impactCreds: "I entered a password, OTP, or details",
    logNoteLabel: "Short note (Optional)",
    btnCancel: "Cancel",
    btnSaveIncident: "Save & Start Checklist",
    errEmpty: "Paste a link or tap one of the quick samples below to run an inspection.",
    errButtonCopy: "It looks like you copied a button label without its URL. Long-press (phone) or right-click (PC) the button and tap 'Copy link address'.",
    errNoUrl: "We couldn't find a web link in that text. Paste a full URL like https://example.com or a message containing a link."
  },
  ur: {
    splashTagline: "مکمل طور پر آف لائن فشنگ لنک انسپکٹر",
    splashHint: "جاری رکھنے کے لیے کہیں بھی ٹیپ کریں",
    privacyBadge: "مکمل طور پر آف لائن · محفوظ",
    scanTitle: "مشکوک لنک کی جانچ کریں",
    scanSubtitle: "لنک، جی میل بٹن یا پورا واٹس ایپ پیغام یہاں پیسٹ کریں۔ لنک کلک نہیں ہوگا اور جانچ صرف آپ کے فون پر ہوگی۔",
    inputLabel: "مشکوک لنک یا پیغام کا متن",
    btnClear: "صاف کریں",
    inputHelp: "مشورہ: لنک یا ای میل بٹن کو دبا کر (Long-press) 'Copy link address' منتخب کریں تاکہ لنک غلطی سے نہ کھلے۔",
    btnPaste: "📋 پیسٹ کریں",
    btnScan: "🔍 جانچ کریں",
    samplesTitle: "فوری نمونہ آزمائیں",
    samplesSubtitle: "دیکھیں کہ SecuriCheck محفوظ، مختصر، کلاؤڈ فشنگ اور جعلی لنکس کی شناخت کیسے کرتا ہے:",
    sampleSafe: "محفوظ سائٹ",
    sampleSuspicious: "مختصر لنک",
    sampleCloud: "کلاؤڈ فشنگ",
    samplePhishing: "جعلی جی میل",
    emptyScanTitle: "جانچ کے لیے تیار",
    emptyScanDesc: "خطرے کی سطح، آسان وجوہات اور تکنیکی تفصیل دیکھنے کے لیے اوپر لنک پیسٹ کریں یا نمونہ منتخب کریں۔",
    sandboxTitle: "محفوظ سینڈ باکس پیش نظارہ",
    sandboxSubtitle: "اسکرپٹس اور کوکیز کے بغیر لنک کی ساخت اور ٹریکنگ کوڈز کا محفوظ طریقے سے معائنہ کریں۔",
    emptySandboxTitle: "سینڈ باکس میں کوئی لنک نہیں",
    emptySandboxDesc: "پہلے کسی لنک کی جانچ کریں اور پھر 'محفوظ سینڈ باکس میں دیکھیں' منتخب کریں۔",
    incidentsTitle: "واقعات کا ریکارڈ اور بحالی",
    incidentsSubtitle: "مشکوک پیغامات کا ریکارڈ رکھیں اور غلطی سے کلک ہونے کی صورت میں حفاظتی اقدامات دیکھیں۔",
    filterAll: "تمام",
    filterActive: "جاری",
    filterSecured: "محفوظ شدہ",
    btnManualLog: "➕ نیا واقعہ",
    btnWipeAll: "🗑️ سب مٹائیں",
    emptyIncidentsTitle: "ابھی تک کوئی واقعہ درج نہیں",
    emptyIncidentsDesc: "کسی مشکوک لنک کی جانچ کے بعد اسے ریکارڈ کریں اور مرحلہ وار حفاظتی چیک لسٹ مکمل کریں۔",
    guideTitle: "حفاظتی رہنما اور پرائیویسی",
    guideSubtitle: "ای میل بٹن اور پیغامات سے محفوظ طریقے سے لنک کاپی کرنے کا طریقہ اور HCI اصول دیکھیں۔",
    copyGuideTitle: "بغیر کھولے لنک کاپی کرنے کا طریقہ",
    copyStep1: "واٹس ایپ یا انسٹاگرام پر پورے پیغام کو دیر تک دبا کر Copy یا Share → SecuriCheck منتخب کریں۔",
    copyStep2: "جی میل کے بٹن (جیسے 'Review Options') پر موبائل میں Long-press یا کمپیوٹر پر Right-click کر کے 'Copy link address' دبائیں۔",
    copyStep3: "یہاں پیسٹ کریں—ایپ کاپی شدہ HTML بٹن سے بھی اصل لنک محفوظ طریقے سے نکال لیتی ہے۔",
    privacyCardTitle: "زیرو اپ لوڈ پرائیویسی کی ضمانت",
    privacyCardDesc: "تمام جانچ اور ریکارڈ صرف آپ کے اپنے ڈیوائس پر رہتے ہیں۔ کوئی ڈیٹا کسی سرور پر نہیں بھیجا جاتا۔",
    btnWipeDevice: "🗑️ اس ڈیوائس سے تمام مقامی ڈیٹا مٹائیں",
    hciAccordionTitle: "🎓 ایپ کے بارے میں اور HCI اصول",
    navScan: "جانچ",
    navSandbox: "سینڈ باکس",
    navIncidents: "ریکارڈ",
    navGuide: "رہنما",
    logModalTitle: "واقعہ درج کریں اور حفاظتی چیک لسٹ بنائیں",
    logUrlLabel: "مشکوک لنک / حوالہ",
    logSourceLabel: "یہ پیغام کہاں موصول ہوا؟",
    logImpactLabel: "کیا ہوا؟",
    impactReceived: "صرف موصول ہوا (کلک نہیں کیا)",
    impactClicked: "لنک پر کلک ہو گیا",
    impactCreds: "پاس ورڈ، OTP یا معلومات درج کر دیں",
    logNoteLabel: "مختصر نوٹ (اختیاری)",
    btnCancel: "منسوخ کریں",
    btnSaveIncident: "محفوظ کریں اور چیک لسٹ شروع کریں",
    errEmpty: "جانچ کے لیے کوئی لنک پیسٹ کریں یا نیچے دیے گئے نمونوں میں سے ایک منتخب کریں۔",
    errButtonCopy: "لگتا ہے آپ نے صرف بٹن کا متن کاپی کیا ہے، لنک نہیں۔ بٹن کو دبا کر رکھیں (موبائل) یا رائٹ کلک (کمپیوٹر) کر کے 'Copy link address' منتخب کریں۔",
    errNoUrl: "اس متن میں کوئی ویب لنک نہیں ملا۔ براہ کرم مکمل لنک جیسے https://example.com پیسٹ کریں۔"
  }
};

const HCI_PRINCIPLES_CONTENT = {
  en: [
    "<strong>Norman’s Principles:</strong> Non-clickable URL display (Constraints), 48px thumb-zone buttons (Affordance & Visibility), instant toasts & smooth scroll (Feedback).",
    "<strong>Cognitive Psychology:</strong> Top 3 plain-language reasons (Working Memory chunking), progressive disclosure for technical anatomy, colored + shaped icons (Pre-attentive cues).",
    "<strong>Nielsen & Shneiderman:</strong> 2-step risk confirmation vs. Undo toast on single delete (Error Prevention & Reversal), adaptive checklist closure ('Incident Secured'), false-positive override.",
    "<strong>WCAG POUR & i18n (Ch. 6):</strong> ≥ 4.5:1 contrast in Light & Cyber-Dark themes, never color alone, keyboard focus rings, offline PWA cache, and full English (LTR) / Urdu (RTL) mirroring."
  ],
  ur: [
    "<strong>نارمن کے اصول (Norman):</strong> غیر کلک لنک باکس (Constraints)، بڑے 48px بٹن (Affordance & Visibility)، اور فوری فیڈ بیک (Feedback)۔",
    "<strong>علمِ نفسیات (Cognitive Psychology):</strong> کم ذہنی بوجھ کے لیے صرف 3 آسان وجوہات، تکنیکی تفصیل کے لیے Progressive Disclosure، اور رنگ کے ساتھ علامتیں۔",
    "<strong>نیلسن اور شنائیڈرمین (Nielsen & Shneiderman):</strong> خطرناک لنک کے لیے 2 مرحلہ تصدیق، ڈیلیٹ پر Undo سہولت، اور بحالی چیک لسٹ کا مکمل اختتام (Closure)۔",
    "<strong>رسائی اور زبانیں (WCAG POUR & RTL):</strong> لائٹ/ڈارک ہائی کنٹراسٹ تھیم، آف لائن PWA سہولت، اور مکمل انگریزی (LTR) و اردو (RTL) لے آؤٹ۔"
  ]
};

const SAMPLE_INPUTS = {
  safe: "https://www.hec.gov.pk/english/scholarshipsgrants/Pages/default.aspx",
  suspicious: "Urgent scholarship update! Check details here: https://bit.ly/3x-campus-grant",
  cloudphish: "Final Reminder — Review your Cloud Storage plan: https://storage.googleapis.com/inactive-bucket/inactive.html?act=cl&pid=19706_md&uid=2&vid=12169778",
  phishing: "Security Alert: Unusual sign-in detected. Verify your account immediately at http://gmai1-security-alert.xyz/account/verify?user=student"
};

let currentLang = localStorage.getItem("sc_lang") || "en";
let currentTheme = localStorage.getItem("sc_theme") || "light";
let lastScanResult = null;
let sandboxResult = null;
let manualSafeOverride = false;
let currentFilter = "all";
let incidents = loadIncidents();
let lastDeletedBackup = null;
let toastTimer = null;
let pendingConfirmAction = null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Accessible Toast with optional reversible Undo button
function showToast(message, undoCallback = null) {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toast-msg");
  const undoBtn = document.getElementById("toast-undo");

  msgEl.textContent = message;
  toast.hidden = false;

  if (undoCallback) {
    undoBtn.textContent = currentLang === "ur" ? "واپس لیں" : "Undo";
    undoBtn.hidden = false;
    undoBtn.onclick = () => {
      undoCallback();
      toast.hidden = true;
      clearTimeout(toastTimer);
    };
  } else {
    undoBtn.hidden = true;
    undoBtn.onclick = null;
  }

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, undoCallback ? 5000 : 2800);
}

function showInlineError(message) {
  const errBox = document.getElementById("input-error");
  const input = document.getElementById("url-input");
  errBox.textContent = message;
  errBox.hidden = false;
  input.classList.add("input-invalid");
  input.focus();
}

function clearInlineError() {
  const errBox = document.getElementById("input-error");
  const input = document.getElementById("url-input");
  errBox.hidden = true;
  errBox.textContent = "";
  input.classList.remove("input-invalid");
}

// Specific Confirmation Modal (Norman's Constraints & Ch. 5 Confirmation Dialogs)
function openConfirmModal({ title, desc, detailText, okLabel, cancelLabel, onConfirm }) {
  document.getElementById("confirm-title").textContent = title;
  document.getElementById("confirm-desc").textContent = desc;

  const detailEl = document.getElementById("confirm-details");
  if (detailText) {
    detailEl.textContent = detailText;
    detailEl.hidden = false;
  } else {
    detailEl.hidden = true;
  }

  document.getElementById("confirm-ok").textContent = okLabel;
  document.getElementById("confirm-cancel").textContent = cancelLabel;
  pendingConfirmAction = onConfirm;

  document.getElementById("confirm-modal").hidden = false;
  document.getElementById("confirm-cancel").focus();
}

function closeConfirmModal() {
  document.getElementById("confirm-modal").hidden = true;
  pendingConfirmAction = null;
}

// Skippable 1.2s Splash Screen
function initSplashScreen() {
  const splash = document.getElementById("splash-screen");
  if (!splash) return;
  const dismiss = () => {
    if (splash.classList.contains("fade-out")) return;
    splash.classList.add("fade-out");
    setTimeout(() => { splash.hidden = true; }, 280);
  };
  splash.addEventListener("click", dismiss);
  setTimeout(dismiss, 1200);
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("sc_theme", theme);

  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const metaTheme = document.getElementById("meta-theme-color");

  const isDark = theme === "dark";
  btn.setAttribute("aria-pressed", String(isDark));
  icon.textContent = isDark ? "☀️" : "🌙";
  metaTheme.setAttribute("content", isDark ? "#0B1120" : "#0369A1");
}

function populateSourceSelect() {
  const select = document.getElementById("log-source");
  const prev = select.value || "gmail";
  select.innerHTML = SOURCE_APPS.map((app) => {
    const label = currentLang === "ur" ? app.ur : app.en;
    return `<option value="${app.id}">${app.icon} ${escapeHtml(label)}</option>`;
  }).join("");
  select.value = prev;
}

function renderHciAccordion() {
  const list = document.getElementById("hci-accordion-list");
  list.innerHTML = HCI_PRINCIPLES_CONTENT[currentLang]
    .map((item) => `<li>${item}</li>`)
    .join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  const isUrdu = lang === "ur";
  document.documentElement.lang = lang;
  document.documentElement.dir = isUrdu ? "rtl" : "ltr";
  localStorage.setItem("sc_lang", lang);

  document.getElementById("lang-label").textContent = isUrdu ? "EN" : "اردو";

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  populateSourceSelect();
  renderHciAccordion();
  if (lastScanResult) renderVerdict(lastScanResult);
  renderSandbox();
  renderIncidents();
}

function switchTab(targetId) {
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.hidden = panel.id !== targetId;
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    const isActive = btn.dataset.target === targetId;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  document.getElementById("main-content").scrollTop = 0;
}

// =========================================================
// VERDICT CARD RENDERER (TAB 1)
// =========================================================
function renderVerdict(result) {
  const container = document.getElementById("scan-result-area");
  const isUr = currentLang === "ur";

  const verdictMeta = {
    safe: {
      symbol: "✔",
      label: isUr ? "کم خطرہ (محفوظ)" : "Low Risk (Looks Safe)",
      noFindings: isUr
        ? "اس لنک کی ساخت میں کوئی واضح فشنگ یا دھوکہ دہی کی علامت نہیں ملی۔"
        : "No obvious phishing tricks or impersonation signs were detected in this link."
    },
    suspicious: {
      symbol: "⚠",
      label: isUr ? "مشکوک — تصدیق کریں" : "Suspicious — Verify Manually",
      noFindings: ""
    },
    high: {
      symbol: "✖",
      label: isUr ? "زیادہ خطرہ (ممکنہ فشنگ)" : "High Risk (Likely Phishing)",
      noFindings: ""
    }
  };

  const meta = verdictMeta[result.level];
  const topFindings = result.findings.slice(0, 3);

  const reasonsHtml = topFindings.length > 0
    ? topFindings.map((f) => {
        const iconClass = f.severity === "high" ? "icon-danger" : "icon-warn";
        const iconChar = f.severity === "high" ? "✖" : "⚠";
        const text = isUr ? f.ur : f.en;
        return `
          <li class="reason-item">
            <span class="chip-icon ${iconClass}" aria-hidden="true">${iconChar}</span>
            <span>${escapeHtml(text)}</span>
          </li>
        `;
      }).join("")
    : `
      <li class="reason-item">
        <span class="chip-icon icon-safe" aria-hidden="true">✔</span>
        <span>${escapeHtml(meta.noFindings)}</span>
      </li>
    `;

  const overrideHtml = manualSafeOverride
    ? `
      <div class="override-banner">
        <span>✔ ${isUr ? "آپ نے اسے مقامی طور پر محفوظ قرار دیا" : "Marked safe by you (local override)"}</span>
        <button id="btn-undo-override" class="text-link-btn" type="button">
          ${isUr ? "واپس لیں" : "Undo"}
        </button>
      </div>
    `
    : "";

  let extractedNote = isUr
    ? "🔒 یہ لنک غیر کلک حالت میں دکھایا جا رہا ہے"
    : "🔒 Displayed as non-clickable text for safety";
  if (result.extractedFromHtml) {
    extractedNote = isUr
      ? "🔗 کاپی شدہ بٹن/HTML سے اصل لنک خود بخود نکالا گیا"
      : "🔗 Hidden link extracted safely from copied button/HTML";
  } else if (result.extractedFromMessage) {
    extractedNote = isUr
      ? "✂️ پورے پیغام سے لنک خود بخود نکالا گیا (غیر کلک)"
      : "✂️ Auto-extracted safely from pasted message (non-clickable)";
  }

  const overrideBtnHtml = result.level !== "safe" && !manualSafeOverride
    ? `
      <button id="btn-mark-safe" class="btn btn-secondary btn-full" type="button">
        ✔ ${isUr ? "اسے محفوظ قرار دیں (غلط الرٹ)" : "Mark as Safe (False Positive)"}
      </button>
    `
    : "";

  container.innerHTML = `
    <article class="card verdict-card level-${result.level}">
      <div class="verdict-banner">
        <div class="verdict-title-group">
          <span class="verdict-symbol" aria-hidden="true">${meta.symbol}</span>
          <h3 class="verdict-label">${escapeHtml(meta.label)}</h3>
        </div>
        <span class="verdict-score">${isUr ? "خطرہ" : "Risk"}: ${result.score}/100</span>
      </div>

      <div class="risk-meter-track" role="progressbar" aria-valuenow="${result.score}" aria-valuemin="0" aria-valuemax="100" aria-label="Phishing risk score">
        <div class="risk-meter-fill" style="width: ${Math.max(8, result.score)}%"></div>
      </div>

      ${overrideHtml}

      <div>
        <p class="url-meta-note">${escapeHtml(extractedNote)}</p>
        <div class="safe-url-box ltr-preserve" aria-label="Inspected URL in plain non-clickable text">
          ${escapeHtml(result.rawUrl)}
        </div>
      </div>

      <ul class="reasons-list">${reasonsHtml}</ul>

      <details class="tech-details">
        <summary class="tech-summary">
          🔬 ${isUr ? "تکنیکی تفصیل دیکھیں (ڈومین کی ساخت)" : "Technical URL Breakdown"}
        </summary>
        <div class="tech-grid">
          <div class="tech-row">
            <span class="tech-key">${isUr ? "ہوسٹ کی قسم" : "Host Type"}</span>
            <span class="tech-val">${escapeHtml(isUr ? result.hostTypeUr : result.hostTypeEn)}</span>
          </div>
          <div class="tech-row">
            <span class="tech-key">${isUr ? "پروٹوکول" : "Protocol"}</span>
            <span class="tech-val ltr-preserve">${escapeHtml(result.protocol)}</span>
          </div>
          <div class="tech-row">
            <span class="tech-key">${isUr ? "اصل ڈومین" : "Real Root Domain"}</span>
            <span class="tech-val ltr-preserve"><strong>${escapeHtml(result.rootDomain)}</strong></span>
          </div>
          <div class="tech-row">
            <span class="tech-key">${isUr ? "سب ڈومین" : "Subdomain"}</span>
            <span class="tech-val ltr-preserve">${escapeHtml(result.subdomain)}</span>
          </div>
          <div class="tech-row">
            <span class="tech-key">${isUr ? "راستہ (Path)" : "Path & Query"}</span>
            <span class="tech-val ltr-preserve">${escapeHtml(result.pathAndQuery)}</span>
          </div>
          <div class="tech-row">
            <span class="tech-key">${isUr ? "جانچ کے اصول" : "Signals Triggered"}</span>
            <span class="tech-val">${result.findings.length}</span>
          </div>
        </div>
      </details>

      <div class="verdict-actions">
        <button id="btn-log-from-scan" class="btn btn-primary btn-full" type="button">
          📋 ${isUr ? "واقعہ درج کریں اور حفاظتی چیک لسٹ دیکھیں" : "Log Incident & Recovery Checklist"}
        </button>
        <button id="btn-copy-domain" class="btn btn-secondary btn-full" type="button">
          🔗 ${isUr ? "صرف اصل ڈومین کاپی کریں" : "Copy Real Root Domain"}
        </button>
        ${overrideBtnHtml}
        <button id="btn-open-sandbox" class="btn btn-outline-danger btn-full" type="button">
          🧪 ${isUr ? "محفوظ سینڈ باکس میں دیکھیں" : "Inspect in Safe Preview Sandbox"}
        </button>
      </div>
    </article>
  `;

  document.getElementById("btn-log-from-scan").addEventListener("click", () => {
    openLogModal(result);
  });

  document.getElementById("btn-copy-domain").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(result.rootDomain);
      showToast(isUr ? "اصل ڈومین کاپی ہو گیا" : `Copied "${result.rootDomain}" safely.`);
    } catch {
      showToast(`Root domain: ${result.rootDomain}`);
    }
  });

  const markSafeBtn = document.getElementById("btn-mark-safe");
  if (markSafeBtn) {
    markSafeBtn.addEventListener("click", () => {
      manualSafeOverride = true;
      renderVerdict(lastScanResult);
      showToast(isUr ? "مقامی طور پر محفوظ قرار دیا گیا" : "Marked safe locally. You can undo anytime.");
    });
  }

  const undoBtn = document.getElementById("btn-undo-override");
  if (undoBtn) {
    undoBtn.addEventListener("click", () => {
      manualSafeOverride = false;
      renderVerdict(lastScanResult);
      showToast(isUr ? "محفوظ قرار دینے کا فیصلہ واپس لے لیا گیا" : "Safe override undone.");
    });
  }

  // 2-Step Friction before Sandbox for Suspicious / High Risk links
  document.getElementById("btn-open-sandbox").addEventListener("click", () => {
    if (result.level === "safe" || manualSafeOverride) {
      sandboxResult = result;
      renderSandbox();
      switchTab("view-sandbox");
      return;
    }

    const topReason = result.findings[0]
      ? (isUr ? result.findings[0].ur : result.findings[0].en)
      : "";

    openConfirmModal({
      title: isUr ? "⚠️ محفوظ سینڈ باکس میں کھولیں؟" : "⚠️ Enter Safe Preview Sandbox?",
      desc: isUr
        ? "اس لنک میں خطرے کی علامات ہیں۔ SecuriCheck اسے صرف ریڈ-اونلی سینڈ باکس میں دکھائے گا (اسکرپٹس، کوکیز اور اصل ویب پیج بلاک رہیں گے)۔"
        : "This link triggered phishing warnings. SecuriCheck will only inspect its structure in read-only mode — scripts, cookies, and live browsing remain blocked.",
      detailText: `${isUr ? "اہم وجہ:" : "Top warning:"} ${topReason}`,
      okLabel: isUr ? "🧪 ریڈ-اونلی سینڈ باکس کھولیں" : "🧪 Open Read-Only Sandbox",
      cancelLabel: isUr ? "منسوخ کریں (محفوظ رہیں)" : "Cancel (Stay Safe)",
      onConfirm: () => {
        sandboxResult = result;
        renderSandbox();
        switchTab("view-sandbox");
        showToast(isUr ? "لنک محفوظ سینڈ باکس میں لوڈ ہو گیا" : "Loaded in isolated read-only Sandbox.");
      }
    });
  });
}

// =========================================================
// SAFE PREVIEW SANDBOX RENDERER (TAB 2)
// =========================================================
function renderSandbox() {
  const container = document.getElementById("sandbox-content");
  const isUr = currentLang === "ur";

  if (!sandboxResult) {
    container.innerHTML = `
      <div class="card empty-state">
        <div class="empty-icon" aria-hidden="true">🧪</div>
        <h3>${escapeHtml(I18N[currentLang].emptySandboxTitle)}</h3>
        <p class="muted-text">${escapeHtml(I18N[currentLang].emptySandboxDesc)}</p>
      </div>
    `;
    return;
  }

  const r = sandboxResult;
  const paramsHtml = r.queryParams.length > 0
    ? `
      <table class="param-table ltr-preserve">
        <thead>
          <tr>
            <th>${isUr ? "پیرامیٹر (Key)" : "Parameter"}</th>
            <th>${isUr ? "ویلیو (Value)" : "Value"}</th>
          </tr>
        </thead>
        <tbody>
          ${r.queryParams.map((p) => {
            const isTrack = r.trackingKeysHit.includes(p.key);
            return `
              <tr>
                <td class="${isTrack ? "param-badge-track" : ""}">
                  ${escapeHtml(p.key)}${isTrack ? " ⚠" : ""}
                </td>
                <td>${escapeHtml(p.value)}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    `
    : `<p class="muted-text">${isUr ? "اس لنک میں کوئی کوئری یا ٹریکنگ پیرامیٹر نہیں ہے۔" : "No hidden query or tracking parameters found in this URL."}</p>`;

  container.innerHTML = `
    <article class="card">
      <div class="sandbox-shield-bar">
        <span class="shield-tag">🛡️ ${isUr ? "اسکرپٹس بلاک" : "Scripts Blocked"}</span>
        <span class="shield-tag">🍪 ${isUr ? "کوکیز محفوظ" : "Cookies Isolated"}</span>
        <span class="shield-tag">🌐 ${isUr ? "لائیو نیٹ ورک بند" : "No Live Fetch"}</span>
      </div>

      <p class="url-meta-note">${isUr ? "زیرِ معائنہ لنک (ریڈ-اونلی):" : "Guarded Target URL (Read-Only):"}</p>
      <div class="safe-url-box ltr-preserve">${escapeHtml(r.rawUrl)}</div>

      <h3 class="sandbox-section-title">🔬 ${isUr ? "ڈومین اور سیکیورٹی کا تجزیہ" : "Simulated Security & Header Inspection"}</h3>
      <div class="tech-grid" style="margin-top: 0; border-top: none; padding-top: 0;">
        <div class="tech-row">
          <span class="tech-key">${isUr ? "خطرے کا اسکور" : "Risk Verdict"}</span>
          <span class="tech-val"><strong>${r.score}/100</strong></span>
        </div>
        <div class="tech-row">
          <span class="tech-key">${isUr ? "ہوسٹنگ کی نوعیت" : "Host Category"}</span>
          <span class="tech-val">${escapeHtml(isUr ? r.hostTypeUr : r.hostTypeEn)}</span>
        </div>
        <div class="tech-row">
          <span class="tech-key">${isUr ? "انکرپشن (TLS)" : "Transport Security"}</span>
          <span class="tech-val">${r.tlsSecure ? "✔ HTTPS / TLS" : "✖ Plain HTTP (Unencrypted)"}</span>
        </div>
        <div class="tech-row">
          <span class="tech-key">${isUr ? "اصل مالک ڈومین" : "True Root Domain"}</span>
          <span class="tech-val ltr-preserve"><strong>${escapeHtml(r.rootDomain)}</strong></span>
        </div>
        <div class="tech-row">
          <span class="tech-key">${isUr ? "فائل / راستہ" : "Target Path"}</span>
          <span class="tech-val ltr-preserve">${escapeHtml(r.path)}</span>
        </div>
      </div>

      <h3 class="sandbox-section-title">🏷️ ${isUr ? "لنک میں چھپے کوئری اور ٹریکنگ کوڈز" : "Query & Tracking Parameters"}</h3>
      ${paramsHtml}

      <div class="verdict-actions" style="margin-top: 16px;">
        <button id="btn-sandbox-log" class="btn btn-primary btn-full" type="button">
          📋 ${isUr ? "اس لنک کو واقعے میں درج کریں" : "Log Incident & Start Recovery"}
        </button>
        <button id="btn-sandbox-exit" class="btn btn-secondary btn-full" type="button">
          🚪 ${isUr ? "محفوظ خروج (سینڈ باکس صاف کریں)" : "Safe Exit & Clear Sandbox"}
        </button>
      </div>
    </article>
  `;

  document.getElementById("btn-sandbox-log").addEventListener("click", () => {
    openLogModal(r);
  });

  document.getElementById("btn-sandbox-exit").addEventListener("click", () => {
    sandboxResult = null;
    renderSandbox();
    switchTab("view-scan");
    showToast(isUr ? "آپ محفوظ طریقے سے سینڈ باکس سے نکل گئے" : "Safe exit complete. Sandbox cleared.");
  });
}

// =========================================================
// INCIDENT LOG & ADAPTIVE RECOVERY CHECKLIST (TAB 3)
// =========================================================
function isIncidentSecured(inc) {
  return inc.steps.length > 0 && inc.steps.every((s) => s.done);
}

function renderIncidents() {
  const container = document.getElementById("incidents-list");
  const isUr = currentLang === "ur";

  const filtered = incidents.filter((inc) => {
    const secured = isIncidentSecured(inc);
    if (currentFilter === "active") return !secured;
    if (currentFilter === "secured") return secured;
    return true;
  });

  if (filtered.length === 0) {
    const title = incidents.length === 0
      ? I18N[currentLang].emptyIncidentsTitle
      : (isUr ? "اس فلٹر میں کوئی واقعہ نہیں" : "No Incidents Match This Filter");
    const desc = incidents.length === 0
      ? I18N[currentLang].emptyIncidentsDesc
      : (isUr ? "دوسرے واقعات دیکھنے کے لیے 'تمام' منتخب کریں۔" : "Switch back to 'All' to view your other logged incidents.");

    container.innerHTML = `
      <div class="card empty-state">
        <div class="empty-icon" aria-hidden="true">📋</div>
        <h3>${escapeHtml(title)}</h3>
        <p class="muted-text">${escapeHtml(desc)}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((inc) => {
    const sourceObj = SOURCE_APPS.find((s) => s.id === inc.sourceId) || SOURCE_APPS[SOURCE_APPS.length - 1];
    const sourceLabel = `${sourceObj.icon} ${isUr ? sourceObj.ur : sourceObj.en}`;
    const doneCount = inc.steps.filter((s) => s.done).length;
    const totalCount = inc.steps.length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    const secured = isIncidentSecured(inc);

    const statusBadge = secured
      ? `<span class="mini-badge badge-secured">✔ ${isUr ? "محفوظ ہو گیا" : "Secured"}</span>`
      : `<span class="mini-badge ${inc.riskLevel === "high" ? "badge-high" : "badge-suspicious"}">
           ${inc.riskLevel === "high" ? "✖" : "⚠"} ${isUr ? "کارروائی درکار" : "Action Needed"}
         </span>`;

    const impactLabels = {
      received: isUr ? "صرف موصول ہوا" : "Received only",
      clicked: isUr ? "لنک پر کلک ہوا" : "Link clicked",
      credentials: isUr ? "پاس ورڈ/معلومات درج ہوئیں" : "Password/OTP entered"
    };

    const stepsHtml = inc.steps.map((step) => `
      <label class="check-row ${step.done ? "checked" : ""}">
        <input type="checkbox" data-inc-id="${inc.id}" data-step-id="${step.id}" ${step.done ? "checked" : ""} />
        <span>
          <span class="check-title">${escapeHtml(isUr ? step.urTitle : step.enTitle)}</span>
          <span class="check-hint">${escapeHtml(isUr ? step.urHint : step.enHint)}</span>
        </span>
      </label>
    `).join("");

    const closureHtml = secured
      ? `<div class="closure-banner">✔ ${isUr ? "تمام حفاظتی اقدامات مکمل ہو گئے — اکاؤنٹ محفوظ ہے" : "All recovery steps completed — Incident Secured!"}</div>`
      : "";

    return `
      <article class="card incident-card ${secured ? "is-secured" : ""}">
        <div class="incident-header">
          <div class="incident-badges">
            <span class="mini-badge">${escapeHtml(sourceLabel)}</span>
            <span class="mini-badge">${escapeHtml(impactLabels[inc.impact] || impactLabels.received)}</span>
            ${statusBadge}
          </div>
          <button class="text-link-btn text-link-danger" type="button" data-delete-inc="${inc.id}">
            ${isUr ? "حذف" : "Delete"}
          </button>
        </div>

        <div>
          <div class="safe-url-box ltr-preserve">${escapeHtml(inc.url)}</div>
          <p class="helper-text" style="margin-top: 6px;">
            ${escapeHtml(inc.createdAt)}${inc.note ? " · " + escapeHtml(inc.note) : ""}
          </p>
        </div>

        <div>
          <div class="progress-header">
            <span>${isUr ? "بحالی کی پیشرفت" : "Recovery Checklist"}</span>
            <span>${doneCount} / ${totalCount} (${pct}%)</span>
          </div>
          <div class="risk-meter-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
            <div class="checklist-progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>

        <div class="checklist-items">${stepsHtml}</div>
        ${closureHtml}
      </article>
    `;
  }).join("");
}

function openLogModal(scanResult = null) {
  populateSourceSelect();
  const urlField = document.getElementById("log-url-input");
  const noteField = document.getElementById("log-note");

  urlField.value = scanResult ? scanResult.rawUrl : "";
  noteField.value = "";
  document.querySelector('input[name="log-impact"][value="received"]').checked = true;

  document.getElementById("log-modal").dataset.riskLevel = scanResult ? scanResult.level : "suspicious";
  document.getElementById("log-modal").dataset.riskScore = scanResult ? String(scanResult.score) : "";
  document.getElementById("log-modal").dataset.rootDomain = scanResult ? scanResult.rootDomain : "";

  document.getElementById("log-modal").hidden = false;
  urlField.focus();
}

function closeLogModal() {
  document.getElementById("log-modal").hidden = true;
}

function promptWipeAllData() {
  const isUr = currentLang === "ur";
  const count = incidents.length;

  openConfirmModal({
    title: isUr ? "🗑️ تمام مقامی ڈیٹا مٹائیں؟" : "🗑️ Wipe All Local Data?",
    desc: isUr
      ? `اس سے آپ کے ڈیوائس پر محفوظ تمام ${count} واقعات اور موجودہ جانچ کا نتیجہ مستقل طور پر حذف ہو جائے گا۔`
      : `This will permanently erase all ${count} logged incident(s) and clear the active scan & sandbox from this device.`,
    detailText: isUr
      ? "یہ عمل واپس نہیں لیا جا سکتا۔ آپ کا کوئی ڈیٹا کبھی سرور پر اپ لوڈ نہیں ہوا۔"
      : "This action cannot be undone. No data was ever uploaded to any server.",
    okLabel: isUr ? "ہاں، تمام ڈیٹا مٹائیں" : "Erase All Local Data",
    cancelLabel: isUr ? "منسوخ کریں" : "Cancel",
    onConfirm: () => {
      clearAllIncidents();
      incidents = [];
      lastScanResult = null;
      sandboxResult = null;
      document.getElementById("url-input").value = "";
      document.getElementById("scan-result-area").innerHTML = `
        <div class="card empty-state">
          <div class="empty-icon" aria-hidden="true">🛡️</div>
          <h3>${escapeHtml(I18N[currentLang].emptyScanTitle)}</h3>
          <p class="muted-text">${escapeHtml(I18N[currentLang].emptyScanDesc)}</p>
        </div>
      `;
      renderSandbox();
      renderIncidents();
      showToast(isUr ? "تمام مقامی ڈیٹا محفوظ طریقے سے مٹا دیا گیا" : "All local data wiped cleanly.");
    }
  });
}

// =========================================================
// CORE INSPECTION + AUTO-SCROLL + SHARE TARGET
// =========================================================
function runInspection(options = {}) {
  clearInlineError();
  const raw = document.getElementById("url-input").value.trim();

  if (!raw) {
    showInlineError(I18N[currentLang].errEmpty);
    return;
  }

  const result = analyzeInput(raw, options);
  if (!result.valid) {
    showInlineError(
      result.looksLikeButtonText ? I18N[currentLang].errButtonCopy : I18N[currentLang].errNoUrl
    );
    return;
  }

  lastScanResult = result;
  manualSafeOverride = false;
  renderVerdict(result);
  showToast(currentLang === "ur" ? "جانچ مکمل ہو گئی" : "Inspection complete (< 0.1s).");

  // Smooth auto-scroll to Verdict Card (respects reduced motion)
  const resultArea = document.getElementById("scan-result-area");
  resultArea.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start"
  });
}

function checkSharedIncomingLink() {
  const params = new URLSearchParams(window.location.search);
  const shared = [params.get("shared_url"), params.get("shared_text"), params.get("shared_title")]
    .filter(Boolean)
    .join(" ");

  if (shared.trim()) {
    document.getElementById("url-input").value = shared.trim();
    runInspection();
  }
}

// =========================================================
// INITIALIZE EVENT LISTENERS
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  initSplashScreen();
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  checkSharedIncomingLink();

  // Bottom tabs
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.target));
  });

  // Theme & Language toggles
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = currentTheme === "light" ? "dark" : "light";
    applyTheme(next);
    showToast(next === "dark" ? "Cyber-Dark mode enabled" : "Light mode enabled");
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    const next = currentLang === "en" ? "ur" : "en";
    applyLanguage(next);
    showToast(next === "ur" ? "اردو لے آؤٹ فعال ہو گیا" : "English layout enabled");
  });

  // Clear input
  document.getElementById("btn-clear").addEventListener("click", () => {
    document.getElementById("url-input").value = "";
    clearInlineError();
    document.getElementById("url-input").focus();
  });

  const urlInput = document.getElementById("url-input");
  urlInput.addEventListener("input", clearInlineError);

  // Rich HTML Paste Extractor (catches copied Gmail buttons / hyperlinked text!)
  urlInput.addEventListener("paste", (e) => {
    if (!e.clipboardData) return;
    const html = e.clipboardData.getData("text/html");
    const plain = e.clipboardData.getData("text/plain") || "";
    const hiddenHref = extractUrlFromHtml(html);

    if (hiddenHref && !plain.includes(hiddenHref)) {
      e.preventDefault();
      urlInput.value = plain.trim() ? `${plain.trim()}\n${hiddenHref}` : hiddenHref;
      clearInlineError();
      showToast(
        currentLang === "ur"
          ? "کاپی شدہ بٹن سے اصل لنک خود بخود نکال لیا گیا"
          : "Hidden URL extracted safely from copied button!"
      );
      runInspection({ extractedFromHtml: true });
    }
  });

  // Quick sample chips
  document.querySelectorAll("[data-sample]").forEach((chip) => {
    chip.addEventListener("click", () => {
      urlInput.value = SAMPLE_INPUTS[chip.dataset.sample];
      runInspection();
    });
  });

  // Paste button (supports both HTML button clipboard & plain text fallback)
  document.getElementById("btn-paste").addEventListener("click", async () => {
    try {
      if (navigator.clipboard.read) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          if (item.types.includes("text/html")) {
            const htmlBlob = await item.getType("text/html");
            const htmlText = await htmlBlob.text();
            const hiddenHref = extractUrlFromHtml(htmlText);
            if (hiddenHref) {
              urlInput.value = hiddenHref;
              clearInlineError();
              showToast(
                currentLang === "ur"
                  ? "کاپی شدہ بٹن سے اصل لنک نکال لیا گیا"
                  : "Hidden URL extracted safely from clipboard!"
              );
              runInspection({ extractedFromHtml: true });
              return;
            }
          }
        }
      }
      const text = await navigator.clipboard.readText();
      if (text) {
        urlInput.value = text;
        clearInlineError();
        showToast(currentLang === "ur" ? "کلپ بورڈ سے پیسٹ ہو گیا" : "Pasted safely from clipboard.");
      } else {
        showToast(currentLang === "ur" ? "کلپ بورڈ خالی ہے" : "Clipboard is empty.");
      }
    } catch {
      showToast(
        currentLang === "ur"
          ? "باکس میں ٹیپ کر کے Ctrl+V یا Paste دبائیں"
          : "Tap inside the box and press Ctrl+V / Long-press Paste."
      );
      urlInput.focus();
    }
  });

  document.getElementById("btn-scan").addEventListener("click", () => runInspection());

  // Incident filter chips
  document.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === btn));
      renderIncidents();
    });
  });

  // Manual Incident Log & Wipe All controls
  document.getElementById("btn-manual-log").addEventListener("click", () => openLogModal(null));
  document.getElementById("btn-wipe-all").addEventListener("click", promptWipeAllData);
  document.getElementById("btn-guide-wipe").addEventListener("click", promptWipeAllData);

  // Incident checklist toggle & reversible single-item delete (event delegation)
  document.getElementById("incidents-list").addEventListener("change", (e) => {
    const checkbox = e.target.closest('input[type="checkbox"][data-inc-id]');
    if (!checkbox) return;
    const inc = incidents.find((item) => item.id === checkbox.dataset.incId);
    if (!inc) return;
    const step = inc.steps.find((s) => s.id === checkbox.dataset.stepId);
    if (!step) return;

    step.done = checkbox.checked;
    saveIncidents(incidents);
    renderIncidents();

    if (isIncidentSecured(inc)) {
      showToast(currentLang === "ur" ? "🎉 تمام حفاظتی اقدامات مکمل ہو گئے!" : "🎉 All steps done — Incident Secured!");
    }
  });

  document.getElementById("incidents-list").addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-delete-inc]");
    if (!delBtn) return;
    const id = delBtn.dataset.deleteInc;
    const idx = incidents.findIndex((item) => item.id === id);
    if (idx === -1) return;

    const removed = incidents[idx];
    lastDeletedBackup = { item: removed, index: idx };
    incidents.splice(idx, 1);
    saveIncidents(incidents);
    renderIncidents();

    showToast(
      currentLang === "ur" ? "واقعہ حذف کر دیا گیا" : "Incident removed.",
      () => {
        if (!lastDeletedBackup) return;
        incidents.splice(lastDeletedBackup.index, 0, lastDeletedBackup.item);
        saveIncidents(incidents);
        renderIncidents();
        lastDeletedBackup = null;
      }
    );
  });

  // Incident Modal form submission
  document.getElementById("log-cancel").addEventListener("click", closeLogModal);
  document.getElementById("log-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const modal = document.getElementById("log-modal");
    const url = document.getElementById("log-url-input").value.trim();
    const sourceId = document.getElementById("log-source").value;
    const impact = document.querySelector('input[name="log-impact"]:checked').value;
    const note = document.getElementById("log-note").value;

    const newInc = createIncidentRecord({
      url: url || "(Manual Entry)",
      rootDomain: modal.dataset.rootDomain || "Manual",
      riskLevel: modal.dataset.riskLevel || "suspicious",
      riskScore: modal.dataset.riskScore ? Number(modal.dataset.riskScore) : null,
      sourceId,
      impact,
      note
    });

    incidents.unshift(newInc);
    saveIncidents(incidents);
    closeLogModal();
    currentFilter = "all";
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));
    renderIncidents();
    switchTab("view-incidents");
    showToast(currentLang === "ur" ? "واقعہ محفوظ ہو گیا اور چیک لسٹ تیار ہے" : "Incident logged! Recovery checklist ready.");
  });

  // Confirmation Modal actions
  document.getElementById("confirm-cancel").addEventListener("click", closeConfirmModal);
  document.getElementById("confirm-ok").addEventListener("click", () => {
    const action = pendingConfirmAction;
    closeConfirmModal();
    if (action) action();
  });

  // Keyboard Escape closes any open modal (WCAG Operable)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("confirm-modal").hidden) closeConfirmModal();
      if (!document.getElementById("log-modal").hidden) closeLogModal();
    }
  });

  // Offline Service Worker
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});