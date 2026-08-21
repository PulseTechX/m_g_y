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
  // 01. Top-Line Resilience vs Subprime Fracture Truth
  {
    template: 'the-counter-intuitive-truth',
    params: {
      myth: "The Consumer is Resilient Across All Cohorts",
      truth: "Subprime Delinquencies Cross 10.8% (2008 GFC Highs)",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\01.mp4",
    duration: 10
  },
  // 02. Credit Card & Auto Delinquency Cliff
  {
    template: 'delinquency-cliff',
    params: {
      ccDelinquency: 10.8,
      autoDelinquency: 5.5,
      totalCardDebt: 1.26,
      level2008: 10.4,
      level2019: 7.2,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Shock Slam (FRACTURE)
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "FRACTURE",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\03.mp4",
    duration: 10
  },
  // 04. Prime vs Subprime Delinquency Split
  {
    template: 'comparison-card',
    params: {
      title: "CREDIT COHORT 90+ DAY DELINQUENCY",
      leftTitle: "Prime Tier (FICO > 720)",
      leftValue: 1.4,
      rightTitle: "Subprime (FICO < 620)",
      rightValue: 10.8,
      prefix: "",
      suffix: "%",
      decimals: 1,
      leftColor: "#38bdf8",
      rightColor: "#ef4444",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\04.mp4",
    duration: 10
  },
  // 05. $1.26T Debt & 22.15% Record APR Dual KPI
  {
    template: 'dual-kpi',
    params: {
      title: "US CONSUMER CREDIT STRESS",
      label1: "Total Revolving Debt",
      value1: 1.26,
      prefix1: "$",
      suffix1: " Trillion",
      delta1: "All-Time Record High",
      label2: "Average Credit Card APR",
      value2: 22.15,
      prefix2: "",
      suffix2: "%",
      delta2: "Historical High Rate",
      decimals: 1,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\05.mp4",
    duration: 10
  },
  // 06. Subprime Delinquency Ascent Line Chart
  {
    template: 'line-chart',
    params: {
      title: "SUBPRIME 90+ DAY DELINQUENCY RATE (%)",
      values: "7.2, 8.1, 9.4, 10.1, 10.5, 10.8",
      prefix: "",
      suffix: "%",
      decimals: 1,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\06.mp4",
    duration: 10
  },
  // 07. Minimum Payment Trap Calculator
  {
    template: 'credit-card-minimum-payment-trap',
    params: {
      balance: 6500,
      apr: 22.15,
      years: 22,
      interest: 9800,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\07.mp4",
    duration: 10
  },
  // 08. Compounding Debt Feedback Loop
  {
    template: 'vicious-feedback-loop',
    params: {
      nodes: "22.15% Record High Card APR\nCompounding Interest Balances\nSubprime 90+ Delinquencies Hit 10.8%\nBanks Slash Credit Limits & Tighten\nMarginal Consumer Spending Stalls",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\08.mp4",
    duration: 10
  },
  // 09. Bank Loan-Loss Provision Surge (+42% YoY)
  {
    template: 'bar-chart',
    params: {
      title: "BANK LOAN-LOSS PROVISION SURGE (YOY %)",
      labels: "Regional Banks, Consumer Specialists, Money Center",
      values: "42, 38, 24",
      prefix: "+",
      suffix: "%",
      decimals: 0,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\09.mp4",
    duration: 10
  },
  // 10. Subprime Lender Balance Sheet T-Account
  {
    template: 't-account',
    params: {
      title: "SUBPRIME LENDER BALANCE SHEET ($B)",
      assets: "Gross Card Loans | 148.5\nProvision Allowance | -12.4\nCash & Reserves | 24.2",
      liabs: "Retail Deposits | 98.4\nSenior Notes | 42.0\nEquity Buffer | 19.9",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\10.mp4",
    duration: 10
  },
  // 11. Core Consumer Macro Bottom Line
  {
    template: 'the-bottom-line-summary',
    params: {
      summary: "Subprime credit card delinquencies have crossed 10.8%, matching 2008 GFC crisis highs.\nAt 22.15% record APRs, credit is shifting from a growth engine to a mathematical debt trap.",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\11.mp4",
    duration: 10
  },
  // 12. 10.8% Subprime Delinquency Stat Card
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "10.8%",
      unit: "SUBPRIME CARD DELINQUENCY",
      bullets: "Surpasses 2008 Financial Crisis highs\nAverage credit card APR sits at record 22.15%\nLenders building +42% YoY loss provisions",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquencies\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 7 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 7 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
