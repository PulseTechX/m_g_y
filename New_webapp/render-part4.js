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
  // 01. The Commodity Cure Analogy Card
  {
    template: 'analogy-visual-card',
    params: {
      concept: "THE COMMODITY CURE",
      analogy: "The fastest cure for high commodity prices is high prices themselves.\nExtreme costs force recipe reformulation, shrinkflation, and consumer strikes.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\01.mp4",
    duration: 10
  },
  // 02. Parabolic Surge to $12.9K & $5,955 Crash
  {
    template: 'line-chart',
    params: {
      title: "NY COCOA FUTURES ($/METRIC TON)",
      values: "2500, 4200, 7800, 12900, 8900, 5955",
      prefix: "$",
      suffix: "/MT",
      decimals: 0,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Word Strike (Supply Squeeze -> Demand Destruction)
  {
    template: 'word-strike-replacement',
    params: {
      myth: "Permanent Supply Squeeze",
      truth: "Massive Demand Destruction",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\03.mp4",
    duration: 10
  },
  // 04. West Africa 62% Crop Dominance Donut
  {
    template: 'donut-chart',
    params: {
      title: "GLOBAL COCOA SUPPLY SHARE",
      labels: "Ivory Coast, Ghana, Indonesia, Rest of World",
      values: "44, 18, 11, 27",
      prefix: "",
      suffix: "%",
      decimals: 0,
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\04.mp4",
    duration: 10
  },
  // 05. -54% Futures Crash vs +18.5% Retail Stickiness
  {
    template: 'comparison-card',
    params: {
      title: "COMMODITY CRASH VS RETAIL STICKINESS",
      leftTitle: "Spot Cocoa Futures",
      leftValue: -54.0,
      rightTitle: "Supermarket Chocolate",
      rightValue: 18.5,
      prefix: "",
      suffix: "%",
      decimals: 1,
      leftColor: "#ef4444",
      rightColor: "#d4af37",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\05.mp4",
    duration: 10
  },
  // 06. Chocolate Shrinkflation Barcode Scanner
  {
    template: 'shrinkflation-scanner',
    params: {
      product: "PREMIUM CHOCOLATE BAR",
      oldWeight: "100g Bar ($3.49)",
      newWeight: "85g Bar ($3.99)",
      price: "+14.3% Real Inflation",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\06.mp4",
    duration: 10
  },
  // 07. Chocolate Manufacturing Unit Cost Stack
  {
    template: 'unit-margin-cost-stack',
    params: {
      components: "Cocoa Butter & Liquor | 38%\nSugar & Dairy Ingredients | 16%\nPackaging & Logistics | 18%\nCorporate Operating Margin | 28%",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\07.mp4",
    duration: 10
  },
  // 08. 5-Stage Commodity Bubble Curve ($12.9K -> $5.9K)
  {
    template: 'bubble-anatomy-curve',
    params: {
      stages: "Stealth Accumulation, Parabolic Blowoff ($12.9K), Demand Collapse, Capitulation, Mean Reversion ($5.9K)",
      currentStage: 4,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\08.mp4",
    duration: 10
  },
  // 09. Structural Deficit vs Demand Destruction
  {
    template: 'two-sided-argument-slider',
    params: {
      bull: "West African Deficit Cycle\nEU Deforestation Rules (EUDR)\nDecades of Farm Underinvestment",
      bear: "Consumer Demand Destruction\nCorporate Recipe Reformulation\nLong-Term Corporate Hedges Unwind",
      weight: 70,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\09.mp4",
    duration: 10
  },
  // 10. Vicious Demand Destruction Feedback Loop
  {
    template: 'vicious-feedback-loop',
    params: {
      nodes: "$12.9K Parabolic Price Spike\nManufacturer Recipe Reformulation\nRetail Consumer Boycotts & Trade-Downs\nCommercial Buyers Cancel Orders\nFutures Crash -54% to $5.9K",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\10.mp4",
    duration: 10
  },
  // 11. Core Macro Bottom Line
  {
    template: 'the-bottom-line-summary',
    params: {
      summary: "Physical commodity prices crash in days; retail supermarket relief takes years.\n12-18 month corporate hedges keep chocolate prices sticky despite a 54% spot plunge.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\11.mp4",
    duration: 10
  },
  // 12. -54% Deep Crash Editorial Context Stat Card
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "-54%",
      unit: "COCOA SPOT CRASH",
      bullets: "Peak $12,900/MT collapsed to $5,955/MT\nConfectioners reformulated cocoa butter\nRetail prices remain sticky via 18M hedges",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 4 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 4 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
