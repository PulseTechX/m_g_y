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
  // 01. Banking Crash vs Shadow Warehousing Truth
  {
    template: 'the-counter-intuitive-truth',
    params: {
      myth: "CRE Crisis Will Crash Regional Banks",
      truth: "Private Debt is Warehousing $875B in Shadow Leverage",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\01.mp4",
    duration: 10
  },
  // 02. Multi-Year CRE Debt Maturity Wall ($957B 2025 Peak -> $875B 2026)
  {
    template: 'debt-maturity-wall',
    params: {
      maturities: "2024 | 540 | 3.5 | 8.5\n2025 | 957 | 3.8 | 8.8\n2026 | 875 | 3.9 | 9.2\n2027 | 720 | 4.1 | 8.6\n2028 | 490 | 4.2 | 8.2",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Shock Slam (RECKONING)
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "RECKONING",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\03.mp4",
    duration: 10
  },
  // 04. Original 3.8% vs Alternative Mezzanine 9.2% Coupon Shock
  {
    template: 'comparison-card',
    params: {
      title: "ALTERNATIVE CRE REFINANCING COUPON",
      leftTitle: "Original Underwritten Rate",
      leftValue: 3.8,
      rightTitle: "Alternative Mezzanine Coupon",
      rightValue: 9.2,
      prefix: "",
      suffix: "%",
      decimals: 1,
      leftColor: "#38bdf8",
      rightColor: "#ef4444",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\04.mp4",
    duration: 10
  },
  // 05. $875B Maturity Cliff vs $420B Private Credit Dry Powder Dual KPI
  {
    template: 'dual-kpi',
    params: {
      title: "CRE DEBT & SHADOW DRY POWDER",
      label1: "2026 CRE Maturity Cliff",
      value1: 875,
      prefix1: "$",
      suffix1: " Billion",
      delta1: "Commercial Mortgages",
      label2: "Private Credit Deployment",
      value2: 420,
      prefix2: "$",
      suffix2: " Billion",
      delta2: "Shadow Rescue Capital",
      decimals: 0,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\05.mp4",
    duration: 10
  },
  // 06. Regional Bank CRE Exposure Ratio (325% Supervisory Scrutiny Trigger)
  {
    template: 'regional-bank-cre-exposure-ratio',
    params: {
      exposure: 325,
      threshold: 300,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\06.mp4",
    duration: 10
  },
  // 07. Mezzanine & Preferred Equity Capital Stack
  {
    template: 'lbo-debt-engineering-stack',
    params: {
      equity: 20,
      senior: 45,
      highYield: 15,
      mezz: 20,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\07.mp4",
    duration: 10
  },
  // 08. Shadow Bank Intermediary Flow (6.2% Source -> 12.8% CRE)
  {
    template: 'shadow-bank',
    params: {
      source: "INSURANCE & PENSIONS",
      intermediary: "PRIVATE DEBT FUNDS",
      borrower: "DISTRESSED CRE SPONSORS",
      yieldA: 6.2,
      yieldB: 12.8,
      accent: "#a78bfa"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\08.mp4",
    duration: 10
  },
  // 09. Debt Covenant & Leverage Tripwire Breach
  {
    template: 'debt-covenant-tripwire',
    params: {
      current: 4.8,
      covenant: 4.0,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\09.mp4",
    duration: 10
  },
  // 10. Shadow Debt Warehousing Feedback Loop
  {
    template: 'vicious-feedback-loop',
    params: {
      nodes: "$875B CRE Maturity Cliff\nRegional Bank Supervisory Triggers (325%)\nPrivate Debt Injects 12%+ Mezzanine\nSponsors Surrender Equity & Cashflow\nDistressed Assets Trapped in Shadow Debt",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\10.mp4",
    duration: 10
  },
  // 11. Core Real Estate Macro Bottom Line
  {
    template: 'the-bottom-line-summary',
    params: {
      summary: "Private credit prevented a regional banking collapse by absorbing $875B in maturing CRE loans.\nDistressed assets survive, but equity is wiped and trapped in double-digit shadow leverage.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\11.mp4",
    duration: 10
  },
  // 12. $875B Maturity Cliff & Regulated Perimeter Stat Card
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "$875B",
      unit: "CRE MATURITY CLIFF",
      bullets: "Alternative refinancing coupons jump to 9.2%\nPrivate debt deploys $420B+ rescue capital\nRisk warehoused outside regulated banking perimeter",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_cre_private_credit\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 8 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 8 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
