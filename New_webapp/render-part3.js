import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BROWSER_PATHS = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
].filter(Boolean);

function findBrowserPath() {
  for (const p of BROWSER_PATHS) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No Chrome or Edge found');
}

const RENDERS = [
  // 01. Persian Gulf LNG Transit Map
  {
    template: 'trade-route-divert-map',
    params: {
      route1: "Persian Gulf LNG Corridor",
      route2: "Cape Route (No Pipeline Bypass)",
      extraDays: 16,
      extraCost: 2.8,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\01.mp4",
    duration: 10
  },
  // 02. Strait of Hormuz Chokepoint Engine
  {
    template: 'maritime-chokepoint',
    params: {
      chokepointName: "STRAIT OF HORMUZ",
      dailyFlow: 21.0,
      globalOilPct: 20.0,
      insuranceSpike: 450,
      transitDelay: 16,
      region: "PERSIAN GULF CORRIDOR",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\02.mp4",
    duration: 10
  },
  // 03. Zero Pipeline Bypass Kinetic Slam
  {
    template: 'kinetic-statement-slam',
    params: {
      words: "ZERO OVERLAND PIPELINES\nALL 84 MTPA QATARI LNG\nIS TRAPPED IN THE GULF",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\03.mp4",
    duration: 10
  },
  // 04. Live Commodities Dashboard (€64.45 TTF / $94.30 Brent)
  {
    template: 'commodities-board',
    params: {
      commodities: "Dutch TTF Gas | €64.45 | +3.1%\nBrent Crude | $94.30 | +4.2%\nHenry Hub US Gas | $2.76 | +1.1%\nGold Spot | $2,650 | +1.4%",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\04.mp4",
    duration: 10
  },
  // 05. 84 MTPA Baseline & €64.45 TTF Shock
  {
    template: 'dual-kpi',
    params: {
      title: "GLOBAL LNG SHOCK METRICS",
      label1: "Qatari Baseline Volume",
      value1: 84.0,
      prefix1: "",
      suffix1: " MTPA",
      delta1: "20% Global Supply",
      label2: "European TTF Benchmark",
      value2: 64.45,
      prefix2: "€",
      suffix2: "/MWh",
      delta2: "+31% Price Shock",
      decimals: 2,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\05.mp4",
    duration: 10
  },
  // 06. War Risk Insurance Premium Surge (+450%)
  {
    template: 'chokepoint-insurance-war-risk',
    params: {
      increase: 450,
      chokepoint: "Strait of Hormuz",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\06.mp4",
    duration: 10
  },
  // 07. European Gas Re-routing Pipeline
  {
    template: 'energy-pipeline',
    params: {
      source: "QATAR LNG",
      consumer: "EU & ASIA",
      before: 20,
      after: 2,
      lng: 18,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\07.mp4",
    duration: 10
  },
  // 08. $94.30 Brent Crude Cost Stack
  {
    template: 'crude-oil-barrel',
    params: {
      benchmark: "BRENT CRUDE DRIFT",
      crudePrice: 94.30,
      refining: 12.0,
      distribution: 8.5,
      taxes: 16.0,
      drillingMargin: 24.5,
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\08.mp4",
    duration: 10
  },
  // 09. Downstream Chemical Inflation Domino
  {
    template: 'causality-domino-chain',
    params: {
      title: "NATURAL GAS DOWNSTREAM INFLATION CASCADE",
      steps: "Hormuz Strait Transit Disrupted\n84 MTPA Qatari LNG Stranded\nDutch TTF Spikes to €64.45/MWh\nFertilizer & Chemical Plants Curtail Output\nFood Inflation & Electricity Utility Spikes",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\09.mp4",
    duration: 10
  },
  // 10. European Gas Storage 88-Day Buffer
  {
    template: 'reserve-crosshair',
    params: {
      name: "EU GAS STORAGE BUFFER",
      stock: 88,
      daily: 1.4,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\10.mp4",
    duration: 10
  },
  // 11. Counter-Intuitive Chokepoint Truth
  {
    template: 'the-counter-intuitive-truth',
    params: {
      myth: "Hormuz is Only an Oil Chokepoint",
      truth: "LNG Has Zero Pipeline Bypass — 20% Global Gas Stranded",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\11.mp4",
    duration: 10
  },
  // 12. Global LNG Monopoly Nodes Radar
  {
    template: 'monopoly-radar',
    params: {
      nodes: "Ras Laffan Complex | Global LNG Export Hub | 20%\nStrait of Hormuz | Maritime Chokepoint | 20%\nUS Gulf Coast | Alternative Spot Terminal | 22%\nStrait of Malacca | Asian Transit Chokepoint | 40%",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_hormuz_lng_freeze\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 3 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
  console.log(`🌐 Connecting to studio runner at ${url}...`);

  const browser = await puppeteer.launch({
    executablePath: browserPath,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--enable-features=WebCodecs',
      '--use-gl=angle',
      '--enable-webgl',
      '--window-size=1920,1080'
    ]
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForFunction('window.__MOTIONFORGE_READY__ === true', { timeout: 10000 });

    for (let idx = 0; idx < RENDERS.length; idx++) {
      const item = RENDERS[idx];
      const filename = path.basename(item.output);
      const folder = path.basename(path.dirname(item.output));

      console.log(`\n🎬 [${idx + 1}/${RENDERS.length}] Rendering ${folder}/${filename} (Template: ${item.template}, Duration: 10s @ 60fps)...`);

      const result = await page.evaluate(async (options) => {
        return await window.renderMotionGraphic(options);
      }, {
        templateId: item.template,
        props: item.params,
        width: 1920,
        height: 1080,
        fps: 60,
        duration: 10,
        format: 'mp4'
      });

      const outDir = path.dirname(path.resolve(item.output));
      if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
      }

      const buffer = Buffer.from(result.dataBase64, 'base64');
      fs.writeFileSync(item.output, buffer);

      const sizeMB = (buffer.length / (1024 * 1024)).toFixed(2);
      console.log(`✅ Saved: ${folder}/${filename} (${sizeMB} MB, 16:9 60fps 1080p, 10s)`);
    }

    console.log(`\n🎉 ALL ${RENDERS.length} PART 3 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
