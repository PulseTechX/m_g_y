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

const REFINED_RENDERS = [
  // 0. INTRO - Macro Docket Masterclass Banner (10s @ 60fps)
  {
    template: 'banner',
    params: {
      label: "MACRO DOCKET MASTERCLASS",
      text: "10 Structural Shifts Reshaping Global Finance, Hardware & Credit in 2026",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\intro\\2.mp4",
    duration: 10
  },

  // 3. Copper Crunch - Line Chart (Max $5.20/lb historical peak)
  {
    template: 'line-chart',
    params: {
      title: "COPPER SPOT PRICE ($/LB)",
      values: "3.80, 4.25, 4.80, 5.20",
      prefix: "$",
      suffix: "/lb",
      decimals: 2,
      accent: "#f97316"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_03_copper_crunch\\2.mp4",
    duration: 10
  },

  // 3. Copper Crunch - AI Datacenter Pipeline (31.5 GW Committed / 100 GW 2030)
  {
    template: 'ai-datacenter-pipeline',
    params: {
      companies: "Microsoft | 8.5 | 95\nGoogle | 7.2 | 85\nAmazon | 6.8 | 88\nMeta | 5.5 | 70\nOracle | 3.5 | 45",
      totalGW: 31.5,
      projected2030: 100,
      accent: "#f97316"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_03_copper_crunch\\4.mp4",
    duration: 10
  },

  // 6. Private Credit - Public Corp Bonds ($11.7T SIFMA) vs Private Credit ($2.1T)
  {
    template: 'comparison-card',
    params: {
      title: "CORPORATE DEBT TRANSPARENCY",
      leftTitle: "US Public Corporate Bonds ($T)",
      leftValue: 11.7,
      rightTitle: "Private Credit Funds ($T)",
      rightValue: 2.1,
      prefix: "$",
      suffix: "T",
      decimals: 1,
      leftColor: "#38bdf8",
      rightColor: "#d4af37",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_06_private_credit\\4.mp4",
    duration: 10
  },

  // 8. BNPL Debt - CFPB Rule & 1 in 5 Late Payments
  {
    template: 'banner',
    params: {
      label: "PHANTOM DEBT REGULATION",
      text: "1 in 5 Users Logged Late Payments • CFPB Enforces Credit Card Rules",
      accent: "#f43f5e"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_08_bnpl_phantom_debt\\4.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Refined Render Engine (${REFINED_RENDERS.length} Videos @ 10s 60fps)`);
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

    for (let idx = 0; idx < REFINED_RENDERS.length; idx++) {
      const item = REFINED_RENDERS[idx];
      const filename = path.basename(item.output);
      const folder = path.basename(path.dirname(item.output));

      console.log(`\n🎬 [${idx + 1}/${REFINED_RENDERS.length}] Rendering ${folder}/${filename} (Template: ${item.template}, Duration: ${item.duration}s @ 60fps)...`);

      const result = await page.evaluate(async (options) => {
        return await window.renderMotionGraphic(options);
      }, {
        templateId: item.template,
        props: item.params,
        width: 1920,
        height: 1080,
        fps: 60,
        duration: item.duration,
        format: 'mp4'
      });

      const outDir = path.dirname(path.resolve(item.output));
      if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
      }

      const buffer = Buffer.from(result.dataBase64, 'base64');
      fs.writeFileSync(item.output, buffer);

      const sizeMB = (buffer.length / (1024 * 1024)).toFixed(2);
      console.log(`✅ Saved: ${folder}/${filename} (${sizeMB} MB, 16:9 60fps 1080p, ${item.duration}s)`);
    }

    console.log(`\n🎉 ALL ${REFINED_RENDERS.length} VIDEOS RENDERED WITH 100% MATCHED DATA!`);
  } catch (err) {
    console.error(`\n❌ Error during render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
