# Aarohan Academy — Portfolio Demonstration Website

A complete, lightweight educational coaching institute demonstration website built by **Zerry Digital Studio** inside `PORTFOLIO/aarohan-academy/`.

> **Demonstration Disclaimer:** Aarohan Academy is a fictional Indian coaching institute created purely as a portfolio demonstration. Faculty profiles are fictional samples, outcome metrics are illustrative placeholders, and no real student testimonials, accreditations, or commercial partnerships are claimed.

---

## 1. Project Structure

```text
PORTFOLIO/aarohan-academy/
├── index.html               # 11-section semantic HTML5 page
├── css/
│   └── style.css            # Deep Navy, Warm Ivory & Muted Gold stylesheet
├── js/
│   ├── config.js            # Central WhatsApp & email placeholders
│   └── script.js            # Mobile nav, programme filters, FAQ accordion, enquiry state
├── assets/
│   ├── aarohan-logo.svg     # Deep Navy & Muted Gold academy crest + wordmark
│   ├── aarohan-logo-light.svg
│   ├── hero-academic.svg    # Custom academic archway & book vector illustration
│   ├── faculty-rk.svg       # Fictional sample monogram
│   ├── faculty-mi.svg       # Fictional sample monogram
│   └── faculty-ad.svg       # Fictional sample monogram
└── README.md                # Local preview and configuration guide
```

---

## 2. How to Run Locally

Open PowerShell inside `PORTFOLIO/aarohan-academy/` and start Python's built-in static server:

```powershell
python -m http.server 8010
```

Then open **http://localhost:8010** in your browser.

---

## 3. Contact Configuration

WhatsApp and email details are stored centrally in `js/config.js`. Both enquiry buttons intentionally remain disabled (`aria-disabled="true"`) until real contact values are entered in `window.AAROHAN_CONFIG`:

- `whatsappNumber` — Country code + digits only (for example, `"919876543210"`).
- `contactEmail` — Valid email address.

---

## 4. Typography & Assets

- **Typography:** `Lora` (serif headings) and `Source Sans 3` (body copy) loaded from Google Fonts (SIL Open Font License 1.1) with system serif and sans-serif fallbacks.
- **Visual Assets:** 100% custom local SVG files—zero external stock images or unpermitted portraits.
