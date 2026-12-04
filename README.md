# Chashi Bondhu (চাষী বন্ধু) — Static Frontend UI

An interactive, static frontend UI for Chashi Bondhu. Every dashboard view, the English/Bangla language toggle, the SVG district and flood map, the scenario simulator, the crop ranking tool, the BARC fertilizer preview and the microcredit calculator run entirely in the browser using built-in sample data.

---

## 1. Project Overview
The UI presents the full 19-tab Chashi Bondhu farmer and agricultural planning interface for Tangail District (all 12 Upazilas):
- **Bilingual Support (`English` / `বাংলা`):** A header toggle switches navigation tabs, labels and data-quality notices between languages.
- **Interactive SVG Map:** Flood exposure layer, DAM market coverage layer (`3/12` active Upazilas), river corridors, schematic FFWC gauge markers and gridded soil sample points.
- **Interactive Planning Tools:** Farm budget break-even calculator, Low/Base/High stress scenario simulator, MCDA crop ranker, multi-crop comparison, historical statistics view, microcredit readiness check and BARC FRG-2024 fertilizer advisor.

---

## 2. Folder Structure

```text
ChashiBondhu-StaticUI/
├── README.md
├── index.html                 # HTML entry shell
├── package.json               # Dependencies (React 19, Vite 6, TypeScript 5.7)
├── package-lock.json
├── tsconfig.json              # Strict TypeScript config
├── vite.config.ts             # Vite config (relative base "./")
├── dist/                      # Prebuilt static HTML/CSS/JS bundle for zero-install preview
└── src/
    ├── App.tsx                # Top-level 19-screen layout & language switcher
    ├── main.tsx               # React DOM mount
    ├── styles.css             # Responsive UI theme & component styling
    ├── i18n/translations.ts   # English & Bangla UI text
    ├── data/
    │   ├── sampleData.ts      # Built-in sample datasets & in-browser calculations
    │   ├── downloads.ts       # Saves summaries and data copies as files in the browser
    │   └── tangailGeo.json    # Tangail District GeoJSON (118 unions, rivers, gauges)
    └── components/
        ├── OverviewScreens.tsx    # Dashboard, map, suitability, soil, climate, flood, market
        ├── PlanningScreens.tsx    # Budget, scenarios, crop ranking, recommendations, history, about
        ├── DecisionScreens.tsx    # Crop comparison, historical stats, profit comparison, microcredit
        ├── FertilizerScreens.tsx  # Fertilizer advisor
        └── TangailMap.tsx         # SVG district map
```

---

## 3. How to View / Run Locally

### Option A — Zero-Install Preview (Prebuilt `dist/`)
Serve the prebuilt `dist/` folder with any static file server. Browsers block `<script type="module">` when a page is opened straight from `file://`, so open it over `http://localhost` instead:

```powershell
# Using Python's built-in static file server (no Node install needed)
cd "ChashiBondhu-StaticUI\dist"
python -m http.server 4173
# Open http://127.0.0.1:4173 in your browser
```

Or with Node.js installed:
```bash
cd ChashiBondhu-StaticUI
npm install
npm run preview
```

### Option B — Editable Vite Development Server
```bash
cd ChashiBondhu-StaticUI
npm install
npm run dev
# Opens a hot-reload dev server at http://localhost:5173
```

To rebuild the static bundle after editing TSX/CSS:
```bash
npm run build
```

---

## 4. AI Tools Used
Portions of this UI, its frontend code and documentation were created with the help of AI-powered developer tools:
- **Google Antigravity (Agentic AI IDE & Coding Assistant):** Used for inspecting component dependencies, writing the built-in sample data and calculations (`src/data/sampleData.ts`), build verification and drafting documentation.
- **LLM-assisted UI/Copy Drafting:** Used during initial component layout, responsive CSS styling and English/Bangla translation drafting (`src/i18n/translations.ts`).

---

## 5. Disclaimer
- **Illustrative UI Only:** All crop statistics, soil grid indicators, rainfall/climate charts, flood indices, DAM price tables, fertilizer calculations and financial cash-flow scenarios shown here are **built-in sample values** created for visual UI/UX demonstration. They do **not** reflect live weather data, Flood Forecasting & Warning Centre (FFWC) warnings or Department of Agricultural Marketing (DAM) prices.
- **No Agronomic, Disaster or Financial Liability:** Nothing shown in this UI is operational farming guidance, a flood-safety advisory, a fertilizer prescription or a credit decision. Real-world use would require validated official data (BMD, FFWC, DAE, BARC, BBS, DAM) and human expert review.
