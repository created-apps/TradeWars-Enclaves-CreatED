# TradeWars — Tariff Simulator

An interactive global trade war simulator with a live canvas globe, real-time tariff controls, and May 2026 economic data. Built with Next.js 14, TypeScript, and Tailwind CSS. Zero heavy dependencies — the globe is pure HTML5 Canvas.

![TradeWars Screenshot](https://via.placeholder.com/1200x630/050d1a/00b4d8?text=TradeWars+%E2%80%94+Tariff+Simulator)

## Features

- **Interactive Globe** — Canvas-based orthographic globe with animated trade route arcs and travel dots
- **Tariff Sliders** — Adjust bilateral tariff rates between 6 major economies in real time
- **6 Scenarios** — Baseline 2020, May 2026 Current, US–China Peak 2025, Brexit, OPEC Oil Crisis, India Surge
- **Compare View** — Side-by-side scenario comparison with tariff bar charts
- **Timeline View** — Chronological history of trade war events (2018–May 2026)
- **Data View** — Country-level trade stats, commodity intelligence, and sourced data
- **Shareable URLs** — Click "Share ↗" to copy a URL encoding your current scenario
- **May 2026 Data** — Real tariff rates sourced from WTO, EU Council, IMF, Tax Foundation

## Data Sources

All static data reflects information available as of May 2026:

| Source | Used For |
|--------|----------|
| [WTO Global Trade Outlook March 2026](https://www.wto.org/english/res_e/booksp_e/gtos0326_e.pdf) | Trade volume forecasts, growth rates |
| [Tax Foundation Tariff Tracker 2026](https://taxfoundation.org/research/all/federal/trump-tariffs-trade-war/) | US tariff rates by country |
| [EU Council — 20th Sanctions Package](https://www.skadden.com/insights/publications/2026/05/eu-20th-sanctions-package) | Russia–EU trade sanctions |
| [McKinsey Geopolitics & Trade 2026](https://www.mckinsey.com/mgi/our-research/geopolitics-and-the-geometry-of-global-trade-2026-update) | Supply chain rerouting analysis |
| [UNCTAD Global Trade Update Jan 2026](https://unctad.org/publication/global-trade-update-january-2026-top-trends-redefining-global-trade-2026) | Country-level trade trends |

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + custom CSS variables
- **State**: React Context + useReducer
- **Globe**: HTML5 Canvas (no WebGL, no external lib)
- **Fonts**: Space Grotesk + JetBrains Mono (Google Fonts)
- **Deploy**: Vercel

---

## Local Development

### Prerequisites

- Node.js 18.17+ or 20+
- npm 9+ (or yarn / pnpm)

### Setup

```bash
# 1. Clone or enter the directory
cd tradewars-enclaves

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimised production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## Deploying to Vercel

### Option 1 — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally (once)
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts:
# - Link to a project or create a new one
# - Accept detected Next.js settings (no changes needed)
# - Get your preview URL immediately

# Deploy to production
vercel --prod
```

### Option 2 — Vercel Dashboard (Git-based)

1. Push the project to a GitHub / GitLab / Bitbucket repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your app is live at `https://your-project.vercel.app`

### Option 3 — GitHub Actions → Vercel

Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

### Environment Variables

No environment variables are required — all data is static. If you add analytics or an API later, add variables in:

- **Vercel Dashboard** → Project → Settings → Environment Variables
- **Local**: create `.env.local` (already in `.gitignore`)

---

## Viewing in Production

Once deployed, your app is available at your Vercel URL (e.g. `https://tradewars.vercel.app`).

**Sharing a specific scenario:**
1. Open the app and select a scenario / adjust sliders
2. Click the **Share ↗** button — this copies a URL with your configuration encoded as query parameters
3. Paste the URL anywhere — recipients open the exact same state

**URL format:**
```
https://your-app.vercel.app?scenario=may2026&usCN=30&cnUS=10&euUS=15&inCN=35&ruEU=95&brUS=18
```

---

## Project Structure

```
src/
├── app/
│   ├── globals.css        # All custom CSS + Tailwind imports
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page — mounts TradeProvider + routing
├── components/
│   ├── Globe.tsx          # Canvas globe with animated arcs & nodes
│   ├── GlobeTooltip.tsx   # EU tooltip card on globe
│   ├── StatsRow.tsx       # 4-stat summary row
│   ├── NewsTicker.tsx     # Context-driven news headline
│   ├── Scenarios.tsx      # Scenario chip selector
│   ├── TariffPanel.tsx    # Tariff slider controls
│   ├── TradeRoutes.tsx    # Active routes list
│   ├── Commodities.tsx    # Commodity focus chips
│   ├── ActionButtons.tsx  # Reset / Random / Run Simulation
│   ├── Nav.tsx            # Top nav with tab switching & share
│   ├── PanelSide.tsx      # Right panel wrapper
│   └── views/
│       ├── GlobeView.tsx  # Globe + overlays + stats + ticker
│       ├── CompareView.tsx # Side-by-side scenario comparison
│       ├── TimelineView.tsx # Trade war event timeline
│       └── DataView.tsx   # Country & commodity data tables
├── context/
│   └── TradeContext.tsx   # Global state — useReducer + Context
└── lib/
    ├── tradeData.ts       # Static May 2026 data (scenarios, routes, timeline)
    └── compute.ts         # Derived stats: GDP, volume, route statuses
```

---

## Customising Data

All data lives in `src/lib/tradeData.ts`. To update:

- **Tariff rates** — edit `SCENARIOS`
- **Timeline events** — add/edit `TIMELINE_EVENTS`
- **Country stats** — edit `COUNTRY_DATA`
- **News headlines** — edit `headline` in each scenario and `selectHeadline` in `compute.ts`

---

## License

MIT — free to use, modify, and deploy.
