# Phishing & Scam Detection System

An AI-powered, accessible web application designed to detect phishing attempts, social engineering, and malicious links across SMS, emails, and messaging platforms[cite: 1]. Built with a client-server architecture and Progressive Web App (PWA) standards, it minimizes user friction while delivering clear, actionable security verdicts[cite: 1].

---

## ✨ Key Features

* **Multi-Modal Input Acquisition:**
  * **Visual Ingestion:** One-tap file picker supporting JPEG, PNG, and HEIC screenshots with automatic client-side compression to minimize latency[cite: 1].
  * **Textual Ingestion:** High-contrast input field for pasting suspicious text strings or URLs directly[cite: 1].
* **Dual-Stage AI Analysis:** Combines Optical Character Recognition (OCR) and semantic threat evaluation in a single pass to detect urgency cues, domain mismatches, and grammatical anomalies[cite: 1].
* **"Traffic Light" Accessibility UI:** Abstracts complex threat metrics into an intuitive, three-tier visual feedback system tailored for high cognitive accessibility[cite: 1].
* **Progressive Web App (PWA):** Installable directly onto mobile devices without an app store and optimized for low-bandwidth environments[cite: 1].

---

## 🏗️ System Architecture & Workflow

The application processes suspicious content through four operational phases[cite: 1]:

1. **Input Acquisition & Preprocessing:** Users submit screenshots or raw text[cite: 1]. The client validates data integrity and compresses images before transmission[cite: 1].
2. **API Gateway:** A Python FastAPI backend securely receives the payload and asynchronously routes it to the intelligence layer[cite: 1].
3. **AI Inference & Risk Scoring:** A multimodal LLM extracts text via OCR, evaluates social engineering indicators, and assigns a numerical risk score from `1` to `10`[cite: 1].
4. **Output Mapping:** The risk score is translated into a color-coded status tier and rendered on the frontend[cite: 1]:

| Risk Score | Status Tier | Visual Indicator | Meaning & Action |
| :--- | :--- | :--- | :--- |
| **1 – 3** | **Verified Safe** | 🟢 Green / Shield Icon | No malicious indicators detected; context appears familiar and safe[cite: 1]. |
| **4 – 6** | **Cautionary Warning** | 🟡 Yellow / Stop Icon | Ambiguous content, marketing spam, or unverifiable sender; proceed with caution[cite: 1]. |
| **7 – 10** | **Critical Threat** | 🔴 Red / Hazard Icon | Confirmed phishing, malware link, or financial fraud; delete immediately[cite: 1]. |

---

## 🛠️ Tech Stack

* **Frontend:** React.js, Tailwind CSS (High-contrast styling), PWA Service Workers[cite: 1]
* **Backend:** Python, FastAPI, Uvicorn[cite: 1]
* **AI / Intelligence Layer:** Multimodal Vision LLM API (e.g., Gemini 1.5 Pro / GPT-4o)[cite: 1]

---

## 🚀 Getting Started

### Prerequisites
* Node.js (v18
