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
  // 01. Broadcast Title Card
  {
    template: 'daily-edition',
    params: {
      showName: "MACRO DOCKET",
      edition: "EPISODE 03",
      date: "August 20, 2026",
      tagline: "The Physical & Liquidity Boundaries of Global Markets",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\intro\\01.mp4",
    duration: 10
  },
  // 02. Single-Word Impact Slam
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "BOUNDARIES",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\intro\\02.mp4",
    duration: 10
  },
  // 03. 10-Shift Master Agenda Rundown
  {
    template: 'agenda-rundown',
    params: {
      items: "01. Fed Reverse Repo Terminal Velocity\n02. Primary Dealer Treasury Auction Tails\n03. 84 MTPA Qatari LNG Stranded in Hormuz\n04. The Great Cocoa Collapse & Demand Destruction\n05. Hyperscalers Pivot $200B+ to Glass Substrates\n06. HBM4 Custom Logic Foundry Transition\n07. Subprime Card Delinquencies Hit 15-Yr Highs\n08. Private Debt Absorbing the $875B CRE Cliff\n09. Sovereign AI Demands National Power Grids\n10. Indian Retail Credit NPAs Rise 28.4%",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\intro\\03.mp4",
    duration: 10
  },
  // 04. Core Macro Thesis Slam
  {
    template: 'kinetic-statement-slam',
    params: {
      words: "THE ERA OF\nUNCONSTRAINED LIQUIDITY\nHAS OFFICIALLY ENDED",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\intro\\04.mp4",
    duration: 10
  },
  // 05. Strategic Intelligence Banner
  {
    template: 'banner',
    params: {
      label: "MACRO DOCKET BRIEF",
      text: "10 Critical Structural Shifts in Liquidity, Energy Logistics, Chip Packaging & Consumer Debt",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\intro\\05.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Intro Motion Graphics Render (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} INTRO MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
