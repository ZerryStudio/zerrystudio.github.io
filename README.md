# Official Website — Zerry Digital Studio

Lightweight, zero-dependency static website for **Zerry Digital Studio**, built with HTML5, CSS3, and vanilla JavaScript and prepared for free **GitHub Pages** deployment from a repository root.

---

## 1. Folder Structure

```text
WEBSITE/
├── .nojekyll                    # Tells GitHub Pages to serve files directly without Jekyll
├── index.html                   # Main semantic landing page
├── css/
│   └── style.css                # Responsive Creative Studio stylesheet
├── js/
│   ├── config.js                # Central contact & Google Form configuration
│   └── script.js                # Mobile navigation, contact hydration, copy helper
├── assets/
│   ├── og-preview.png           # 1200x630 social sharing preview graphic
│   ├── logo/                    # Unmodified copies of approved BRAND/LOGO/ SVGs
│   └── work/                    # Lightweight local SVG concept illustrations
├── demos/
│   └── aarohan-academy/         # Deployable copy of the Aarohan Academy fictional demo
└── README.md                    # Setup, local preview, and GitHub Pages guide
```

---

## 2. Manual Contact Setup Before Launch

Open **`WEBSITE/js/config.js`** in your local editor and enter:

1. `whatsappNumber` — Your WhatsApp Business number (country code + digits only, e.g. `"919876543210"`).
2. `contactEmail` — Your existing Zerry Digital Studio **Yahoo** email address.

Save the file and test locally. While empty, both buttons safely stay disabled (`aria-disabled="true"`) rather than linking to fake contact details.

---

## 3. How to Run Locally

Open PowerShell inside `WEBSITE/` and run:

```powershell
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

---

## 4. Free GitHub Pages Deployment (No Command-Line Git Required)

Because `WEBSITE/` uses only relative paths (`css/`, `js/`, `assets/`, `demos/`) and includes `.nojekyll`, you can publish it directly from a GitHub repository root using your web browser:

1. Sign in to **github.com** and create a new **Public** repository (for example, `zerry-digital-studio` or `<your-username>.github.io`).
2. Click **Add file → Upload files**.
3. Open your local `WEBSITE/` folder, select **all files and folders inside `WEBSITE/`** (including `.nojekyll`, `index.html`, `css/`, `js/`, `assets/`, and `demos/`), and drag them into the GitHub upload area so `index.html` sits at the **repository root (`/`)**.
4. Commit the upload to `main`.
5. Go to **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder `/ (root)` → click **Save**.
6. Once GitHub Pages gives you your live `https://...` URL, optionally update `index.html` with `<link rel="canonical">`, `<meta property="og:url">`, and the full `https://.../assets/og-preview.png` URL for social sharing previews.

---

## 5. Portfolio & Asset Notes

- **Approved Logos:** `WEBSITE/assets/logo/` holds exact unmodified copies of `BRAND/LOGO/zerry-*.svg` while keeping `BRAND/LOGO/` untouched.
- **Portfolio Concept Demonstrations:** The Work section showcases concept demonstrations and a working link to the fictional **Aarohan Academy** demo at `demos/aarohan-academy/index.html` (copied from `PORTFOLIO/aarohan-academy/`).
- **Typography:** Uses **Bricolage Grotesque** and **Plus Jakarta Sans** via Google Fonts (SIL Open Font License 1.1) with system font fallbacks.
