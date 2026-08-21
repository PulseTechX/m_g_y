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
  // 01. Jargon Translator (RRP Drained 87% to ~$319B Baseline)
  {
    template: 'plain-english-translator',
    params: {
      jargon: "Overnight Reverse Repo Facility (ON RRP)",
      plain: "The Fed's former $2.55T cash cushion — drained 87% to ~$319 Billion",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\01.mp4",
    duration: 10
  },
  // 02. Fed Balance Sheet Tank ($6.76T Assets, $2.94T Reserves, $319B RRP)
  {
    template: 'liquidity-tank',
    params: {
      totalAssets: 6.76,
      peakAssets: 8.97,
      runoffRate: 0,
      reverseRepo: 0.319,
      bankReserves: 2.94,
      status: "RESERVE MANAGEMENT MODE ($6.76T)",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Word Strike (Drained to $319B Baseline)
  {
    template: 'word-strike-replacement',
    params: {
      myth: "Unlimited Liquidity Cushion",
      truth: "RRP Drained 87% to ~$319B Baseline",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\03.mp4",
    duration: 10
  },
  // 07. Liquidity Conduit Plumbing ($319B RRP Node)
  {
    template: 'liquidity-pipes',
    params: {
      nodes: "Fed Assets ($6.76T) | Stabilized\nRRP Cushion ($319B) | Drained 87%\nBank Reserves ($2.94T) | Ample Floor\nMonetary Plumbing | Reserve Management",
      valve: 0,
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\07.mp4",
    duration: 10
  },
  // 11. Core Macro Bottom Line ($319B RRP)
  {
    template: 'the-bottom-line-summary',
    params: {
      summary: "The Federal Reserve's $2.55 Trillion RRP buffer has drained 87% down to ~$319 Billion.\nQuantitative tightening has concluded, shifting policy to active reserve management.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\11.mp4",
    duration: 10
  },
  // 12. Editorial Context Stat Card ($319B Live RRP)
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "$319B",
      unit: "CURRENT RRP BALANCE",
      bullets: "Drained 87% from $2.55 Trillion peak\nStabilized baseline held by MMFs\nBank reserves ample at $2.94 Trillion",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Re-render of Part 1 with $319B Live RRP Baseline (${RENDERS.length} Videos @ 10s 60fps)`);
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

      console.log(`\n🎬 [${idx + 1}/${RENDERS.length}] Re-rendering ${folder}/${filename} (Template: ${item.template}, Duration: 10s @ 60fps)...`);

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

    console.log(`\n🎉 ALL 6 TARGET PART 1 VIDEOS SUCCESSFULLY RE-RENDERED WITH $319B RRP BASELINE!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
