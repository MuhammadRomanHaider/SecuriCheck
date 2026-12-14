# 🛡️ SecuriCheck — On-Device Phishing Inspector, Safe Preview Sandbox & Incident Recovery PWA

## 📌 Project Overview

**SecuriCheck** is a 100% client-side, privacy-first Progressive Web App (PWA) developed for **Human-Computer Interaction & Computer Graphics (HCI & CG)**. It enables smartphone and desktop users to safely inspect suspicious links from Gmail, WhatsApp, Instagram, Facebook, and LinkedIn, examine hidden tracking parameters inside a read-only sandbox, and complete adaptive incident recovery checklists without risking personal accounts or exposing private data.

> [!IMPORTANT]
> **Zero-Upload Privacy Architecture:** All URL heuristics, HTML button-link extraction, and incident logs run strictly inside the user's local browser (`localStorage`). Zero data is sent to any server, database, or third party, and no invasive phone permissions are requested.

## 📁 Repository Deliverables

- 🌐 **Live Mobile & Web App:** [Launch SecuriCheck Live (GitHub Pages)](https://muhammadromanhaider.github.io/SecuriCheck/)
- 📊 **Project Presentation:** [Download HCI & CG Presentation (PPTX)](./docs/SecuriCheck_HCI_Presentation.pptx)

## ✨ Core Security & HCI Features

- **Hidden Email Button Link Extraction:** Automatically extracts `<a href="...">` URLs when pasting copied Gmail buttons (e.g., *"REVIEW OPTIONS"*), with constructive inline instructions if only plain button text is pasted.
- **On-Device Phishing Heuristics (`analyzer.js`):** Detects **Living-off-Trusted-Sites (LOTS)** public cloud storage phishing (e.g., `storage.googleapis.com` standalone HTML traps), brand typosquatting/lookalikes, Punycode, raw IP links, `@` redirects, URL shorteners, high-risk TLDs, and campaign tracking IDs (`act`, `pid`, `uid`, `vid`, `cid`).
- **2-Step Safe Preview Sandbox:** Requires specific risk confirmation before inspecting flagged links, then displays URL anatomy and query/tracking parameters in read-only mode with scripts, cookies, and live fetches blocked.
- **Adaptive Incident Recovery Checklists (`incidents.js`):** Generates tailored recovery steps based on source app and impact (*Received Only*, *Clicked Link*, or *Entered Password/OTP*), complete with app-navigation hints, progress closure (*Incident Secured!*), reversible 5-second **Undo** delete, and a 1-tap **Wipe All Local Data** button.
- **WCAG 2.2 AA Accessibility & Urdu RTL:** Hybrid Light-first and Cyber-Dark themes (≥ 4.5:1 contrast), non-color-only risk cues (`✔ / ⚠ / ✖`), 48×48px thumb-zone touch targets, offline PWA caching, and 1-tap **English (LTR) ↔ Urdu (RTL)** mirroring.

## 📸 Interface & Real-World Case Study

| Risk Verdict (85/100) | Safe Preview Sandbox | Tracking Parameter Audit |
| :---: | :---: | :---: |
| ![Risk Verdict](./screenshots/01_verdict_high_risk.png) | ![Sandbox Isolation](./screenshots/02_sandbox_isolation.png) | ![Tracking Audit](./screenshots/03_sandbox_tracking.png) |

| Adaptive Recovery Checklist | Cyber-Dark Mode | Real Gmail Phishing Case |
| :---: | :---: | :---: |
| ![Incident Secured](./screenshots/04_incident_secured.png) | ![Urdu-Mode](./screenshots/07_Urdu_mode.png) ![Dark Mode](./screenshots/05_dark_mode.png) | ![Gmail Phishing Case](./screenshots/06_gmail_phish_case.png) |

## 🎓 HCI Principles Applied

- **ISO 13407 User-Centered Design:** Iterative refinement driven by real-world Gmail phishing evaluation (HTML button extraction, LOTS cloud detection, auto-scroll verdict feedback).
- **Norman's Design Principles:** Non-clickable URL display (Constraints), 48px raised controls (Affordance & Visibility), instant `< 0.1s` feedback.
- **Nielsen's Heuristics & Shneiderman's Golden Rules:** Plain-English warning reasons, false-positive manual override (*Mark as Safe*), Undo toast for reversible deletes vs. specific confirmation dialogs for irreversible actions, and clear dialog closure.
- **Cognitive Psychology & Special Devices:** Working-memory chunking (top 3 warning reasons), progressive disclosure (*Technical URL Breakdown*), Fitts's Law & Hick-Hyman Law thumb-zone navigation.

## 🗂️ Project Architecture

| File / Folder | Responsibility |
| :--- | :--- |
| `index.html` | Semantic HTML5 structure, ARIA accessibility roles, and 2-step modals |
| `styles.css` | WCAG AA Light & Cyber-Dark design system, 48px touch targets, and RTL rules |
| `analyzer.js` | Client-side URL parser, HTML button link extractor, and phishing heuristics |
| `incidents.js` | `localStorage` persistence and source-aware adaptive recovery checklists |
| `app.js` | UI controller, sandbox renderer, Undo toasts, and English/Urdu localization |
| `manifest.json` | Installable PWA manifest and Android Web Share Target configuration |
| `sw.js` | Offline Service Worker cache for low-bandwidth/offline operation |
| `icon.svg` | Scalable vector cyber-shield app icon |
| `docs/` | HCI & CG presentation slides (and upcoming usability/SUS evaluation report) |
| `screenshots/` | Application screens and real-world Gmail phishing case visuals |

## 📱 Install on Mobile (PWA)

1. Open [https://muhammadromanhaider.github.io/SecuriCheck/](https://muhammadromanhaider.github.io/SecuriCheck/) in **Chrome (Android)** or **Safari (iOS)**.
2. Tap **Install app** or **Add to Home Screen**.
3. Launch full-screen from your home screen — works offline and integrates with Android's **Share → SecuriCheck** menu.

## 👤 Author

**Muhammad Roman Haider** — BSCS (5th Semester · Roll No. 42420 · Section A)  
Course: Human-Computer Interaction & Computer Graphics (HCI & CG)  
Submitted To: **Sir Sajjad Hussain**
