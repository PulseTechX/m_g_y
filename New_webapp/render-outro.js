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
  // 01. Global Macro Bottleneck Synthesis
  {
    template: 'the-bottom-line-summary',
    params: {
      summary: "From vanishing central bank liquidity to physical bottlenecks in energy, silicon, and copper, unconstrained growth has met hard physical boundaries.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\outro\\01.mp4",
    duration: 10
  },
  // 02. Institutional Week Ahead Watchlist
  {
    template: 'week-ahead',
    params: {
      days: "MON | US Treasury QRA & Bond Auctions\nTUE | FOMC Rate Decision & Fed Balance Sheet\nWED | Strait of Hormuz Tanker Transit Data\nTHU | Global Copper & Critical Mineral Inventories\nFRI | Flash Manufacturing PMIs & Employment",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\outro\\02.mp4",
    duration: 10
  },
  // 03. Primary Institutional Source Ledger
  {
    template: 'sources-strip',
    params: {
      sources: "Federal Reserve H.4.1 & G.19 Releases\nUS Department of the Treasury (QRA)\nMortgage Bankers Association (MBA)\nS&P Global Market Intelligence & IEA\nJEDEC Solid State Technology Association",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\outro\\03.mp4",
    duration: 10
  },
  // 04. Macro Docket Kinetic Subscribe & Bell CTA
  {
    template: 'subscribe-bell',
    params: {
      channel: "MACRO DOCKET",
      tagline: "Institutional Macro & Geopolitical Intelligence Daily.",
      button: "SUBSCRIBE & NOTIFY",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\outro\\04.mp4",
    duration: 10
  },
  // 05. YouTube Endscreen Dual Recommendation Slate
  {
    template: 'endscreen-dual',
    params: {
      video1: "Why The Fed Is Trapped: The $40T Debt Math",
      video2: "The Silicon Glass War: TSMC vs Intel vs Absolics",
      channelName: "Macro Docket",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\outro\\05.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Outro Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} OUTRO MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
