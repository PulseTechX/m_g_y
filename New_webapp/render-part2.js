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
  // 01. Institutional Acronym Expander
  {
    template: 'acronym-expander',
    params: {
      acronym: "T.A.A.P.S.",
      expanded: "Treasury Automated Auction Processing System",
      significance: "The electronic gateway digesting $2.4T+ in annual US sovereign debt sales",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\01.mp4",
    duration: 10
  },
  // 02. 10Y Yield Tail at 4.683%
  {
    template: 'annotated-chart',
    params: {
      ticker: "US10Y AUCTION CONCESSION",
      values: "4.60, 4.62, 4.64, 4.65, 4.66, 4.68",
      events: "4.662% | When-Issued Bid\n4.683% | Clearing Yield (+2.1 bps Tail)",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Shock Slam (INDIGESTION)
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "INDIGESTION",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\03.mp4",
    duration: 10
  },
  // 04. Bidder Allocation Split Card
  {
    template: 'comparison-card',
    params: {
      title: "10Y AUCTION BIDDER ALLOCATION",
      leftTitle: "Foreign Indirect Bidders",
      leftValue: 58.2,
      rightTitle: "Primary Dealer Absorption",
      rightValue: 24.5,
      prefix: "",
      suffix: "%",
      decimals: 1,
      leftColor: "#38bdf8",
      rightColor: "#ef4444",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\04.mp4",
    duration: 10
  },
  // 05. Real-Time $40.05T Debt Clock
  {
    template: 'us-debt-clock',
    params: {
      totalDebt: 40.05,
      debtToGdp: 128,
      interestExpense: 1.22,
      perCitizen: 119500,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\05.mp4",
    duration: 10
  },
  // 06. Primary Dealer Legal Mandate Tag
  {
    template: 'subpoena-evidence-tag',
    params: {
      exhibit: "PRIMARY DEALER STATUTE 31 CFR § 356",
      clause: "Primary dealers are legally obligated to submit continuous bids for their pro-rata share in all US Treasury auctions, functioning as underwriters of last resort.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\06.mp4",
    duration: 10
  },
  // 07. Live Benchmark Yield Dashboard
  {
    template: 'bond-yield-board',
    params: {
      y2: 4.18,
      y10: 4.66,
      y30: 5.20,
      prev2: 4.14,
      prev10: 4.61,
      prev30: 5.12,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\07.mp4",
    duration: 10
  },
  // 08. Duration & Convexity Risk Cliff
  {
    template: 'bond-convexity-cliff',
    params: {
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\08.mp4",
    duration: 10
  },
  // 09. Supply Wave vs Duration Premia Slider
  {
    template: 'two-sided-argument-slider',
    params: {
      bull: "Global Reserve Asset Demand\nSafe-Haven Flight to Quality\nDeepest Liquid Market on Earth",
      bear: "$2.4T+ Annual Supply Glut\nDuration Saturation & Premia\nPrimary Dealer Warehousing Strain",
      weight: 65,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\09.mp4",
    duration: 10
  },
  // 10. Yield Curve Steepener Morpher
  {
    template: 'yield-curve-morpher',
    params: {
      phase: 2,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\10.mp4",
    duration: 10
  },
  // 11. 3 Pillars of Sovereign Indigestion
  {
    template: 'thesis-breakdown-card',
    params: {
      headline: "3 PILLARS OF SOVEREIGN DEBT INDIGESTION",
      pillars: "01. $40.05T National Debt & $2.4T Annual Issuance\n02. 10Y Yields Clear at 4.68% (+2.1 bps Tail)\n03. Primary Dealers Forced to Double Absorption to 24.5%",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\11.mp4",
    duration: 10
  },
  // 12. Treasury Settlement Chokepoint
  {
    template: 'settlement-chokepoint',
    params: {
      node: "DTCC FICC TREASURY CLEARING",
      volIn: "$5.4T Daily Flow",
      backlog: 18.4,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 2 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 2 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
