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
  // 01. Jargon Translator
  {
    template: 'plain-english-translator',
    params: {
      jargon: "Overnight Reverse Repo Facility (ON RRP)",
      plain: "The Federal Reserve's multi-trillion cash parking lot for excess bank liquidity",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\01.mp4",
    duration: 10
  },
  // 02. Fed Balance Sheet Drain Tank
  {
    template: 'liquidity-tank',
    params: {
      totalAssets: 6.76,
      peakAssets: 8.97,
      runoffRate: 25,
      reverseRepo: 0.317,
      bankReserves: 3.00,
      status: "QT BALANCE SHEET DRAIN",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Word Strike
  {
    template: 'word-strike-replacement',
    params: {
      myth: "Abundant Central Bank Liquidity",
      truth: "Direct Reserve Scarcity",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\03.mp4",
    duration: 10
  },
  // 04. Liquidity Sponge Saturation
  {
    template: 'sponge-saturation',
    params: {
      label: "RRP FACILITY LIQUIDITY SPONGE",
      absorbed: 2.55,
      capacity: 2.60,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\04.mp4",
    duration: 10
  },
  // 05. Bank Reserves & LCLR Floor
  {
    template: 'dual-kpi',
    params: {
      title: "BANK RESERVES & LCLR THRESHOLD",
      label1: "LCLR Reserve Target",
      value1: 3.0,
      prefix1: "$",
      suffix1: "T",
      delta1: "10-12% Banking Assets",
      label2: "Treasury QT Runoff Cap",
      value2: 25,
      prefix2: "$",
      suffix2: "B/mo",
      delta2: "Tapered From $60B",
      decimals: 1,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\05.mp4",
    duration: 10
  },
  // 06. FOMC Directive Redline Diff
  {
    template: 'fed-statement-diff',
    params: {
      title: "FOMC POLICY DIRECTIVE REDLINE",
      lines: "MONTHLY TREASURY REDEMPTION CAP\n- Cap set at $60 billion per month\n+ Cap reduced to $25 billion per month\nAGENCY MBS RUNOFF MAINTAINED AT $35B",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\06.mp4",
    duration: 10
  },
  // 07. Liquidity Conduit Plumbing
  {
    template: 'liquidity-pipes',
    params: {
      nodes: "Fed Assets ($6.76T) | Draining QT\nRRP Cushion ($317M) | Exhausted Tank\nBank Reserves ($3.00T) | Testing LCLR Floor\nInterbank Funding | Friction Points",
      valve: 25,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\07.mp4",
    duration: 10
  },
  // 08. Tri-Party Repo Settlement
  {
    template: 'tri-party-repo-clearing',
    params: {
      volume: 2.85,
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\08.mp4",
    duration: 10
  },
  // 09. SOFR vs Fed Funds Rate Path
  {
    template: 'rate-path',
    params: {
      path: "Effective Fed Funds Rate | 5.33\nSOFR Overnight Repo Rate | 5.48\nStress Spread Differential | +15 bps Drift",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\09.mp4",
    duration: 10
  },
  // 10. Standing Repo Backstop Lines
  {
    template: 'central-bank-liquidity-swap-lines',
    params: {
      amount: 2.65,
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\10.mp4",
    duration: 10
  },
  // 11. Core Macro Bottom Line
  {
    template: 'the-bottom-line-summary',
    params: {
      summary: "The Federal Reserve's $2.55 Trillion reverse repo buffer is officially exhausted.\nQuantitative tightening is now draining commercial bank reserves directly at $25B per month.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\11.mp4",
    duration: 10
  },
  // 12. Editorial Context Stat Card
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "$317M",
      unit: "RRP BALANCE",
      bullets: "Drained from $2.55 Trillion peak\nBank reserves test $3.0T LCLR target\nSOFR repo pressures emerge on tax dates",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 1 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 1 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
