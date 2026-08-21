# MotionForge Studio

A template-based motion graphics web app for **business & finance YouTube videos**.
Pick a template → fill in the data → preview live → export to silent MP4 (no audio track).

> Built with vanilla JS, Canvas 2D, WebCodecs + `mp4-muxer`. No heavy frameworks.

---

## ✨ Features

- **82+ ready-to-use templates** grouped by category (Finance, Charts, Typography, Macro Policy, Labor Market, Energy & Commodities, Big Tech & AI, Wall Street, Corporate Finance, Global Trade, Consumer & Housing, Storytelling, Marketing…)
- **Live preview** on a `<canvas>` with scrub & play/pause controls
- **MP4 export** (H.264) via WebCodecs + `mp4-muxer` — no FFmpeg server required
- **PNG snapshot** export for thumbnail/preview use
- **Logo watermark** overlay (top-right)
- **Multiple aspect ratios**: 16:9, 9:16, 1:1, 4:3
- **UI sound feedback** (Web Audio API) — click, render start, render done
- **Responsive** layout (3-column desktop, stacked on mobile)
- **No audio** in exported video — perfect for voiceover layering in NLEs

---

## 🚀 Getting started

```bash
# 1. Install deps (only mp4-muxer)
npm install

# 2a. Run with Vite (recommended)
npm run dev

# 2b. Or any static server (ES modules need http://)
npm run serve
# then open http://localhost:5173
```

> ⚠️ Do **not** open `index.html` directly via `file://` — ES module imports will fail.

---

## 📂 Project structure

```
├── index.html                  # Studio UI & main entry point
├── package.json                # Dev scripts and metadata
├── README.md                   # Documentation & guide
├── css/
│   ├── main.css                # Layout, typography, canvas viewport
│   ├── controls.css            # Buttons, sliders, switches, forms
│   └── components.css          # Cards, modals, progress overlay, toast
├── js/
│   ├── app.js                  # Main app controller and event wiring
│   ├── config.js               # Resolutions, palettes, background themes
│   ├── engine/
│   │   ├── renderer.js         # Canvas 2D math, easing, and drawing engine
│   │   ├── timeline.js         # Frame ticker, scrubber, and timecode sync
│   │   ├── exporter.js         # WebCodecs MP4 muxer & PNG snapshot pipeline
│   │   └── audio-fx.js         # Procedural Web Audio API sound synthesizer
│   └── templates/
│       ├── index.js            # Template registry and categorization
│       ├── daily-staples.js    # Global Markets, Calendar, Movers, Profile, Chart, Cold-Open, Quote, Agenda, Takeaways, Disclaimer
│       ├── market-boards.js    # Futures Strip, Commodities, Crypto, Bond Yields, FX, Treemap, Earnings, IPO, Ex-Div, Rates
│       ├── engagement-deepdive.js # Comment of the Day, Poll Results, Scorecard, Term, Recap, Teaser, Ratings, Target Ladder, Insiders, Holders
│       ├── openers-storytelling.js # Daily Edition, 3-Things, Countdown, Opening Bell, Then vs Now, Stack, Know/Don't Know, How It Works, History, Analogy
│       ├── documentary-batch1.js # Causality Dominoes, Trade-Route Divert, Chiplet Exploded, Iceberg Risk, Fed Redline, Liquidity Pipes, Feedback Loop, Memory Bus, Court Docket, K-Shaped Fork
│       ├── documentary-batch2.js # Sponge Saturation, T-Account, Seniority Stack, Margin Call, Settlement Chokepoint, Monopoly Radar, Sanctions Curtain, Subsea Cable, Energy Pipeline, Tariff Ladder
│       ├── documentary-batch3.js # Shadow Bank, FX Swap Loop, Credit Multiplier, Run-on-Bank Gauge, Bloc Polarizer, Mineral Globe, Aid Flow, Reserve Crosshair, SEC 10-K Highlighter, Dual Mandate Scale
│       ├── documentary-batch4.js # Executive Order Seal, Antitrust Pie, Hawk-Dove Scale, Lobbying Funnel, Patent Moat, Liquidity Trap, Cantillon Pyramid, Flywheel, Moral Hazard, Shrinkflation
│       ├── documentary-batch5.js # LBO Capital Stack, DSCR Gauge, Revenue Treemap, Insider Dump, FCF Burn, Chokepoint, Unit Economics, Activist Siege, CapEx Gap, Merger Synergies
│       ├── documentary-batch6.js # Historical Parallel, Crisis Phase Stepper, Event Ripple, Market Regime, Yield Curve Reversion, Liquidation Cascade, Policy Lag, Bubble Anatomy
│       ├── documentary-batch7.js # Vicious Loop, Seniority Waterfall, Margin Call Cascade, Trade Route Divert, Sanctions Curtain, Tariff Ladder, 3D Chiplet, Memory Bus, Thermal, Inference Collapse
│       ├── kinetic-typography.js # Statement Slam, Thesis Card, Definition, Quote Spotlight, Cross-Exam, Fine Print, Verdict, Keyword Cloud, Argument Slider, 3-Act Card, Fact vs Myth, Bio
│       ├── markets-investigative.js # Order Book Ladder, Dark Pool Split, Gamma Squeeze, Short Interest, Yield Curve Morpher, Tri-Party Repo, Haircut, VIX Term, Correlation, Vacuum, Leaks
│       ├── macro-kinetic.js    # Debt-to-GDP, QT Clock, Petrodollar, Taylor Rule, CPI Basket, Seigniorage, Gresham's, Real Yield, FX Reserves, Word Slams
│       ├── corporate-logic.js  # LBO Stack, Covenant Tripwire, SaaS Magic Numbers, EBITDA Dissector, Dividend Danger, Goodwill, Cash Cycle, Dilution, Parachute, Logic
│       ├── tech-narrative.js   # Transistor Shrink, EUV, Interposer, Token Energy, PUE, SMR, Memory Wall, Yield Map, Immersion, Frequency, Giga, CapEx, Narrative
│       ├── consumer-jargon.js  # Mortgage Lock-In, Affordability Gap, Rent vs Own, Credit Migration, Student Loans, CC Trap, CRE, Wages, Severance, Jargon
│       ├── geopolitics-editorial.js # SWIFT Bypass, Petrodollar Split, Export Controls, SPR Drain, CB Swap Lines, SWF Allocation, Shadow Tankers, War Risk, Callouts
│       ├── final-twelve.js     # Buyback, Guidance, Rate Path, Global CPI, GDP, Recession, Geo Risk, Policy, Milestone, Week Ahead, Endscreen, Sources
│       ├── finance-kpi.js      # KPI Counter & Target Milestone
│       ├── finance-charts.js   # Bar, Line, Donut, and Candlestick Charts
│       ├── finance-metrics.js  # Stock Ticker, Crypto Sparkline, Waterfall P&L
│       ├── macro-policy.js     # FOMC Gauge, Yield Curve, CPI, Debt Clock, Fed Tank
│       ├── labor-market.js     # Labor Market Dashboard (Unemployment/NFP/Phillips)
│       ├── energy-commodities.js # Oil Barrel, Chokepoint, Uranium, Gold/USD, SPR, Clean Energy
│       ├── big-tech-ai.js      # Nvidia Waterfall, AI Pipeline, Inference Paradox, Miner Pivot, Supply Chain, CapEx
│       ├── wall-street.js      # Fear & Greed, Market Breadth, Nasdaq Liquidity, Sector Heatmap, Short Squeeze, VIX
│       ├── corporate-finance.js # P/E Benchmark, EPS Beat/Miss, FCF Drain, M&A Card, Debt Wall, Dividend Safety
│       ├── global-trade.js     # DXY Radar, Oil Import Squeeze, BRICS vs G7, Gold Reserves, Tariff Ladder, FII Flows
│       ├── consumer-housing.js # Delinquency Cliff, Mortgage Lock-In, Savings Depletion, Cost of Living, Trade-Down, Layoffs
│       ├── storytelling.js     # Headline Ticker, Chapter Countdown, Citation Card, Myth vs Reality, Poll Prompt, Endscreen
│       ├── comparison.js       # Comparison & Benchmarks
│       ├── typography.js       # Big Title, Lower Third, Bullets, Quotes
│       └── marketing.js        # Stats Grid, Breaking News, CTA Outro
└── assets/
    └── sample-logo.svg         # Sample watermark logo asset
```

---

## 🎬 Template categories

| Category      | Templates                                                                                       |
|---------------|-------------------------------------------------------------------------------------------------|
| **Documentary B1** | Domino Chain, Trade Route Divert, Chiplet Exploded, Iceberg Risk, Fed Redline, Liquidity Pipes, Feedback Loop, Memory Bus, Court Docket, K-Shaped Fork |
| **Documentary B2** | Sponge Saturation, T-Account, Seniority Stack, Margin-Call Cascade, Settlement Chokepoint, Monopoly Radar, Sanctions Curtain, Subsea Cable, Energy Pipeline, Tariff Ladder |
| **Documentary B3** | Shadow Bank, FX Swap Loop, Credit Multiplier, Run-on-Bank Gauge, Bloc Polarizer, Mineral Globe, Aid Flow, Reserve Crosshair, SEC 10-K Highlighter, Dual Mandate Scale |
| **Documentary B4** | Executive Order Seal, Antitrust Market Share Pie, Hawk-Dove Scale, Lobbying Funnel, Patent Moat Shield, Liquidity Trap Drain, Cantillon Pyramid, Flywheel Accelerator, Moral Hazard Net, Shrinkflation Scanner |
| **Documentary B5** | LBO Capital Stack, DSCR Gauge, Revenue Treemap, Insider Dump Alert, FCF Burn Clock, Single Point Failure, Unit Economics Waterfall, Activist Siege, CapEx Gap, Merger Synergy Matrix |
| **Documentary B6** | Historical Parallel, Crisis Phase Stepper, Event Ripple Chronometer, Market Regime Matrix, Yield Curve Reversion, Liquidation Cascade, Policy Lag Ruler, Bubble Anatomy, Causality Domino Chain, Iceberg Shadow Risk |
| **Documentary B7** | Vicious Feedback Loop, Seniority Waterfall, Margin Call Cascade, Trade Route Divert, Sanctions Iron Curtain, Tariff Ladder, 3D Chiplet Exploded, Memory Bus Highway, Datacenter Thermal, Inference Cost Collapse |
| **Suite E1** | Kinetic Statement Slam, Thesis Breakdown, Editorial Definition, Quote Spotlight, Cross Examination, Fine Print Reveal, Verdict Stamp, Keyword Cloud, Rhetorical Question, Argument Slider, Three-Act Card, Number Headline, Audit Checklist, Headline Cascade, Whistleblower Excerpt, Takeaway Banner, Fact vs Myth, Stat Counter, Executive Bio, Chapter Title Card |
| **Suite E2** | Order Book Ladder, Dark Pool Split, Gamma Squeeze, Short Interest Tank, Yield Curve Morpher, Tri-Party Repo, Repo Haircut, VIX Term Structure, Correlation Matrix, Liquidity Vacuum, Put/Call Dial, Convexity Cliff, ETF Creation, Settlement Fails, Currency Peg, Leaked Email, Redacted Declassification, Subpoena Evidence, Boardroom Minutes, Whistleblower Deposition |
| **Suite E3** | Debt-to-GDP Compounder, QT Clock, Petrodollar Loop, Taylor Rule, Inflation Basket, Seigniorage, Gresham's Law, Sovereign Haircut, Real Yield, FX Reserve Pie, Money Multiplier, Wage-Price Spiral, Interest Takeover, Gold Repatriation, Fiscal Dominance, Single Word Pulse, Kinetic Staircase, Word Strike, Speed Reader RSVP, Split Screen Clash |
| **Suite E4** | LBO Stack, Covenant Tripwire, SaaS Magic Numbers, EBITDA Dissector, Dividend Danger, Goodwill Write-Down, Cash Conversion Cycle, Share Dilution, Golden Parachute, Spin-Off Tree, Bond Spread, Unit Margin, Burn Rate, Activist Campaign, EV Bridge, Premises Logic, IF-THEN Card, Three Rules, Four Pillars, Cause & Effect |
| **Suite E5** | Transistor Shrink, EUV Lithography, Interposer Bridge, AI Token Energy, PUE Efficiency, Nuclear SMR, GPU Memory Wall, Wafer Yield, Immersion Cooling, Grid Frequency, Battery Giga, CapEx Cliff, Rare Earth, Quantum Coherence, Subsea Cable, Question Prompt, Counter-Intuitive, Bottom Line, Myth Stamp, Silent Risk |
| **Suite E6** | Mortgage Lock-In, Affordability Gap, Rent vs Own, Credit Migration, Student Loan, CC Min Payment, CRE Exposure, Real Wage, Severance Runway, Dual Jobs, Auto Repo, Sentiment vs Data, Lease Cliff, HTM Losses, BNPL Stack, Plain English, Acronym Expander, Etymology, Analogy Card, Lexicon Glossary |
| **Suite E7** | SWIFT Bypass, Petrodollar Split, Export Controls, SPR Drain, CB Swap Lines, SWF Allocation, Shadow Tankers, War Risk Insurance, Mineral Stockpile, Trade Corridor, Executive Memo, Stat Context, Timeline Bullets, Manifesto Reveal, Pull Quote |
| **Daily Staples** | Global Markets Grid, Econ Calendar, Top Movers, Company Profile, Annotated Chart, Cold-Open Stat, Person Quote, Agenda Rundown, Key Takeaways, Disclaimer |
| **Market Boards** | Futures Strip, Commodities, Crypto, Bond Yields, FX Dashboard, Sector Treemap, Earnings Week, IPO Radar, Ex-Dividend, Central Bank Rates |
| **Openers & Hooks**  | Daily Edition Card, 3-Things Teaser, Event Countdown (flip-clock), Opening Bell |
| **Engagement**        | Comment of the Day, Poll Results, Prediction Scorecard, Term of the Day, Midway Recap, Next Video Teaser |
| **Company Deep-Dive** | Analyst Ratings, Price Target Ladder, Insider Activity, Institutional Holders |
| **Finance KPI**   | KPI Counter, Dual KPI Cards, Target Milestone                                                   |
| **Charts**        | Bar Chart, Horizontal Bar, Line Chart, Area Chart, Donut, **Candlestick (OHLC)**                |
| **Finance Metrics** | Stock Ticker Card, **Crypto Sparkline**, **Waterfall P&L**                                    |
| **Macro Policy**  | FOMC Rate Gauge, Yield Curve 2Y/10Y, CPI Breakdown, US Debt Clock, Fed Liquidity Tank           |
| **Labor Market**  | Unemployment / NFP / Wage Phillips Curve Dashboard                                             |
| **Energy & Commodities** | Oil Barrel Breakdown, Maritime Chokepoint, Uranium Squeeze, Gold vs Dollar Scale, SPR Gauge, Clean Energy Density |
| **Big Tech & AI** | Nvidia Revenue Waterfall, AI Power Pipeline, Inference Cost Paradox, Miner AI Pivot, Chip Supply Chain, Mag 7 CapEx |
| **Wall Street**   | Fear & Greed Gauge, S&P 500 Breadth, Nasdaq 24hr Liquidity, Sector Heatmap, Short Squeeze Radar, VIX Panic Meter |
| **Corporate Finance** | P/E Benchmark, EPS Beat/Miss, FCF Drain, M&A Deal Card, Debt Maturity Wall, Dividend Safety |
| **Global Trade**  | DXY Radar, Oil Import Squeeze, BRICS vs G7, Gold Reserves, Tariff Ladder, FII Flows            |
| **Consumer & Housing** | Delinquency Cliff, Mortgage Lock-In, Savings Depletion, Cost of Living, Trade-Down Index, Layoff Tracker |
| **Storytelling**     | Then vs Now, Headline Stack, Know/Don't Know, How It Works, History Timeline, Analogy Card, Headline Ticker, Chapter Countdown, Citation Card, Myth vs Reality, Poll Prompt, Subscribe Endscreen |
| **Comparison**    | Comparison Card, Myth vs Fact, Pros & Cons, Risk / Reward                                       |
| **Typography**    | Big Title, Section Header, Lower Third, Bullet List, Numbered List, Quote Card, Tweet Card, Banner |
| **Marketing**     | Stats Grid, Timeline, Data Table, **Breaking News**, CTA Outro, Subscribe Bell, Social Follow   |
| **Closers**       | Week Ahead Watchlist, Endscreen (2 Videos), Sources & Credits Strip, Milestone Celebration      |

---

## 🛠️ Adding a new template

Templates live in `js/templates/<category>.js`. Each template is a plain object:

```js
// js/templates/finance-kpi.js
import { drawBase, drawHeading } from '../engine/renderer.js';

export const MyNewTemplate = {
  id: 'my-new-template',
  name: 'My New Template',
  icon: '🎯',
  category: 'Finance KPI',
  duration: 4,
  defaults: {
    title: 'Hello',
    value: 42,
    accent: '#38bdf8'
  },
  fields: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'value', label: 'Value', type: 'number' },
    { key: 'accent', label: 'Accent Color', type: 'color' }
  ],
  draw(w, h, t, D, props, settings, logo) {
    const scale = Math.min(w, h) / 1080;
    const accent = props.accent || '#38bdf8';
    drawBase(w, h, accent, t, logo, settings.showLogo);
    drawHeading(w, h, props.title || '', accent, scale, t, D, 'center');
    // ... your animation logic using time `t` and duration `D`
  }
};
```

Then register it in `js/templates/index.js`:

```js
import { MyNewTemplate } from './finance-kpi.js';

export const TEMPLATES = [
  // ...
  MyNewTemplate,
];
```

### Animation primitives

The renderer exposes time-based helpers (see `js/engine/renderer.js`):

- `seg(t, D, start, length, ease)` — returns eased progress `[0..1]` for a segment of the total duration
- `lerp(a, b, p)` — linear interpolation
- `easeOutCubic`, `easeInOutCubic`, `easeOutExpo` — easing curves
- `withAlpha('#ff0000', 0.5)` — color → rgba string
- `roundRect(x, y, w, h, r)` — rounded rectangle path
- `drawPanel(x, y, w, h, r, scale)` — reusable glass-panel
- `drawPill(text, x, y, opts)` — pill / badge
- `drawHeading(...)` — animated title + underline
- `wrapText`, `formatNumber`, `parseLabels`, `parseNumbers`, `parseLines` — parsing helpers

---

## 🎞️ Export pipeline

1. User clicks **Export MP4**
2. `engine/exporter.js` picks the best method:
   - **WebCodecs + `mp4-muxer`** (Chrome/Edge): frame-by-frame rendering with H.264 encoding in-browser
   - **MediaRecorder fallback**: real-time canvas capture to MP4 or WebM
3. No audio track is added → clean silent video ready to layer under voiceover

---

## 🎵 Audio FX (UI only)

`engine/audio-fx.js` exposes a tiny Web Audio synthesizer for UI feedback:

```js
import { AudioFX } from './engine/audio-fx.js';
const fx = new AudioFX();
fx.click();      // UI click
fx.success();    // positive chime
fx.error();      // negative beep
fx.start();      // render-start sweep
```

These sounds are **never** embedded in the exported video.

---

## 🧩 Tech stack

- **Rendering:** HTML5 Canvas 2D
- **Animation:** manual `requestAnimationFrame` loop + time-based easing
- **Encoding:** WebCodecs (`VideoEncoder`) + `mp4-muxer`
- **Fallback:** `MediaRecorder`
- **Audio:** Web Audio API
- **Build (optional):** Vite (for HMR); works on any static server

---

## 📝 License

MIT — use it, modify it, sell videos made with it.
