# ⚡ MotionForge — Motion Graphics Studio for Business & Finance

**MotionForge** is a high-performance, template-based motion graphics studio designed specifically for YouTube creators, finance channels, business analysts, and video editors. Create studio-grade kinetic animations and data visualizations directly in your browser with hardware-accelerated **H.264 WebCodecs MP4 export** and 4K PNG snapshot captures.

---

## 🚀 Key Highlights & Capabilities

- **15+ Specialized Business & Finance Templates**:
  - 📈 **KPI Counter & Growth**: Dynamic metric counter with prefix/suffix, percentage growth pill, and ambient glow.
  - 🎯 **Target Milestone Progress**: Goal progress bar and percentage tracker.
  - 📊 **Bar Chart Reveal**: Staggered animated multi-segment bar chart with automated scaling.
  - 📉 **Line Chart & Trend Reveal**: Smooth cubic spline curve with area gradient fill and tracing marker tooltip.
  - 🍩 **Donut Revenue Mix**: Radial breakdown chart with multi-segment animated arcs and legend.
  - 🕯️ **Candlestick Trading Chart**: Japanese OHLC candlestick chart with bullish/bearish color coding and volume.
  - 💹 **Stock Ticker & Live Strip**: Ticker card with live pulse indicator, price counter, and bottom crawling news strip.
  - 🪙 **Crypto / Forex Sparkline**: Token pair metrics, 24h high/low range, and dynamic sparkline wave.
  - 🌊 **Financial Waterfall (P&L)**: Revenue to Gross Margin to Net Income waterfall step-down chart.
  - ⚖️ **Comparison & Benchmarks**: Side-by-side metric comparison cards with central VS badge.
  - 🎬 **Big Title & Chapter Intro**: Multi-line kinetic typography intro with accent line reveal.
  - 🎙️ **Speaker Lower Third**: Speaker name, credentials, title, and entrance bar animation.
  - ✅ **Bullet Takeaways Reveal**: Sequential list with animated circular checkmarks.
  - 💬 **Executive Quote Card**: Elegant typographic quote layout with author citation.
  - 🧮 **Stats 3-Grid Highlight**: 3-metric financial summary card with synchronized counters.
  - 🚨 **Breaking News Alert Banner**: Pulsing alert badge, headline, and sub-crawl.
  - 📣 **CTA & YouTube End Screen**: Pulsing subscribe button, channel link, and social handles.

- **Multi-Platform Aspect Ratios**:
  - `1920 × 1080` (16:9 Full HD YouTube Landscape)
  - `3840 × 2160` (16:9 4K Ultra HD)
  - `1080 × 1920` (9:16 Shorts / Reels / TikTok)
  - `1080 × 1080` (1:1 Square LinkedIn / Instagram)
  - `1080 × 1350` (4:5 Portrait Social Feed)

- **High-Performance Export Pipeline**:
  - **Deterministic Offline MP4**: Encodes every frame losslessly using browser WebCodecs (`VideoEncoder`) and `mp4-muxer`.
  - **Fallback Video Recorder**: Automatic `MediaRecorder` capture fallback for unsupported browsers.
  - **4K/1080p PNG Snapshot**: Instant one-click frame capture for thumbnails or stills.

- **Procedural Sound FX & Audio Accents**:
  - Built-in Web Audio API synthesizer for clock ticks, card swooshes, chime completions, and pops without external audio files.

- **Brand Customization & Project Management**:
  - Custom logo / watermark upload with positioning (Top-Right, Top-Left, Bottom-Right, Bottom-Left) and opacity slider.
  - Save & Load projects as `.motionforge` (JSON) files.
  - Background themes (Deep Mesh Dark, Bloomberg Cyber Blue, Onyx Black Minimal, Transparent for video overlays).

---

## 🛠️ Quick Start

### Option 1: Open in Any Web Browser
Simply double-click `index.html` in your file explorer or open it in Chrome, Edge, Brave, or Safari.

### Option 2: Run Local Dev Server
```bash
# Using npm
npm start

# Or using Python 3
python -m http.server 3000

# Or using npx serve
npx serve . -p 3000
```
Then visit `http://localhost:3000` in your web browser.

---

## ⌨️ Studio Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Space</kbd> | Play / Pause playback |
| <kbd>←</kbd> | Step 1 frame backward |
| <kbd>→</kbd> | Step 1 frame forward |
| <kbd>Home</kbd> | Jump to start of timeline (0.00s) |
| <kbd>End</kbd> | Jump to end of timeline |
| <kbd>?</kbd> | Toggle Keyboard Shortcuts cheat sheet |

---

## 📂 Project Structure

```
.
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
│       ├── finance-kpi.js      # KPI Counter & Target Milestone
│       ├── finance-charts.js   # Bar, Line, Donut, and Candlestick Charts
│       ├── finance-metrics.js  # Stock Ticker, Crypto Sparkline, Waterfall P&L
│       ├── comparison.js       # Comparison & Benchmarks
│       ├── typography.js       # Big Title, Lower Third, Bullets, Quotes
│       └── marketing.js        # Stats Grid, Breaking News, CTA Outro
└── assets/
    └── sample-logo.svg         # Sample watermark logo asset
```

---

## 📄 License
MIT License. Built for business & finance video creators.
