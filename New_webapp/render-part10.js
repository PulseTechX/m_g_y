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
  // 01. Capital Scalability vs Geological Limits Truth
  {
    template: 'the-counter-intuitive-truth',
    params: {
      myth: "Capital & Software Can Scale Infinitely",
      truth: "Copper Geology is the Ultimate Rate-Limiter",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\01.mp4",
    duration: 10
  },
  // 02. Global Copper Concentration Globe
  {
    template: 'mineral-globe',
    params: {
      minerals: "Copper Ore | Chile | 24\nRefined Smelting | China | 48\nCopper Ore | DRC | 11\nCopper Ore | Peru | 10",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Shock Slam (DEPLETION)
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "DEPLETION",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\03.mp4",
    duration: 10
  },
  // 04. Ore Grade Degradation (1.20% in 2000 -> 0.58% Cu Today)
  {
    template: 'comparison-card',
    params: {
      title: "GLOBAL COPPER HEAD ORE GRADES",
      leftTitle: "Year 2000 Baseline",
      leftValue: 1.2,
      rightTitle: "Current Average Grade",
      rightValue: 0.58,
      prefix: "",
      suffix: "% Cu",
      decimals: 2,
      leftColor: "#38bdf8",
      rightColor: "#ef4444",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\04.mp4",
    duration: 10
  },
  // 05. 18-Year Lead Time & 6.0M MT Deficit Dual KPI
  {
    template: 'dual-kpi',
    params: {
      title: "COPPER DEFICIT & MINE LEAD TIME",
      label1: "Tier-1 Mine Lead Time",
      value1: 18.0,
      prefix1: "",
      suffix1: " Years",
      delta1: "Discovery to Production",
      label2: "2030 Supply Deficit",
      value2: 6.0,
      prefix2: "",
      suffix2: "M MT",
      delta2: "Annual Refined Shortfall",
      decimals: 1,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\05.mp4",
    duration: 10
  },
  // 06. Annual Refined Copper Supply Deficit Curve
  {
    template: 'line-chart',
    params: {
      title: "ANNUAL REFINED COPPER SUPPLY DEFICIT (MILLION MT)",
      values: "0.2, 0.8, 1.9, 3.4, 4.8, 6.0",
      prefix: "-",
      suffix: "M MT",
      decimals: 1,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\06.mp4",
    duration: 10
  },
  // 07. Upstream Extraction Chokepoint
  {
    template: 'supply-chain-single-point-failure',
    params: {
      chokepoint: "Chile & Peru Mining / Extraction",
      products: "AI DATACENTERS | EV MOTORS | GRID TRANSFORMERS | WIND TURBINES",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\07.mp4",
    duration: 10
  },
  // 08. Global Copper Monopoly Node Radar
  {
    template: 'monopoly-radar',
    params: {
      nodes: "China Smelting | Refined Copper | 48\nEscondida Mine | Single Deposit | 5\nChile Basins | Desalination Water | 35\nDRC Belt | Central Africa Logistics | 12",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\08.mp4",
    duration: 10
  },
  // 09. Critical Conductor Stockpile Card
  {
    template: 'critical-mineral-defense-stockpile',
    params: {
      minerals: "Copper Conductor|18\nTransformer Steel|24\nLithium Hydroxide|32\nCobalt Cathode|45",
      accent: "#f59e0b"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\09.mp4",
    duration: 10
  },
  // 10. Geological Rate-Limiter Feedback Loop
  {
    template: 'vicious-feedback-loop',
    params: {
      nodes: "Exponential AI & Grid Demand\n18-Year Mine Lead Times\nOre Grade Degradation (<0.58%)\n6.0M MT Annual Refined Deficit\nPhysical Rate-Limiter on Global Electrification",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\10.mp4",
    duration: 10
  },
  // 11. 3 Pillars of the Structural Copper Deficit
  {
    template: 'thesis-breakdown-card',
    params: {
      headline: "THE 3 PILLARS OF THE COPPER DEFICIT",
      pillars: "01. 18-Year Discovery-to-Production Mine Cycle\n02. Ore Grade Degradation Below 0.58% Cu\n03. 6.0M Metric Ton Structural Deficit by 2030",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\11.mp4",
    duration: 10
  },
  // 12. -6.0M MT Deficit Editorial Stat Card
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "-6.0M MT",
      unit: "ANNUAL COPPER DEFICIT BY 2030",
      bullets: "18-year lead time to bring new Tier-1 mines online\nAverage head ore grades collapsed from 1.2% to 0.58%\nPhysical rate-limiter on AI datacenters & grid transition",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_copper_deficit\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 10 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 10 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
