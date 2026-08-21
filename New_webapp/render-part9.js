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
  // 01. Borderless Cloud vs Sovereign Localized Compute Truth
  {
    template: 'the-counter-intuitive-truth',
    params: {
      myth: "AI Compute is Borderless & Cloud-Centric",
      truth: "AI Infrastructure is Geopolitically Localized & Grid-Bound",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\01.mp4",
    duration: 10
  },
  // 02. Global Sovereign AI Datacenter Pipeline (40.9 GW Combined)
  {
    template: 'ai-datacenter-pipeline',
    params: {
      companies: "US Hyperscalers | 18.5 | 320\nMiddle East Sovereign | 8.4 | 120\nAsia-Pacific Sovereign | 7.8 | 110\nEuropean Sovereign | 6.2 | 95",
      totalGW: 40.9,
      projected2030: 85.0,
      accent: "#06b6d4"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Shock Slam (SOVEREIGNTY)
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "SOVEREIGNTY",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\03.mp4",
    duration: 10
  },
  // 04. Grid Headroom (2.5 GW) vs Sovereign Demand (12.0 GW) Split Card
  {
    template: 'comparison-card',
    params: {
      title: "AI POWER INFRASTRUCTURE CONSTRAINTS",
      leftTitle: "Legacy Grid Headroom",
      leftValue: 2.5,
      rightTitle: "Sovereign AI Demand",
      rightValue: 12.0,
      prefix: "",
      suffix: " GW",
      decimals: 1,
      leftColor: "#ef4444",
      rightColor: "#38bdf8",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\04.mp4",
    duration: 10
  },
  // 05. $350B State Capital & 1.2 GW Campus Power Dual KPI
  {
    template: 'dual-kpi',
    params: {
      title: "SOVEREIGN AI CAPITAL & POWER",
      label1: "State-Backed AI CapEx",
      value1: 350,
      prefix1: "$",
      suffix1: " Billion",
      delta1: "Global Sovereign Commitments",
      label2: "Datacenter Power Draw",
      value2: 1.2,
      prefix2: "",
      suffix2: " GW",
      delta2: "Per Gigawatt Campus",
      decimals: 1,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\05.mp4",
    duration: 10
  },
  // 06. Nuclear SMR Dedicated Power Flow (650 MW)
  {
    template: 'nuclear-smr-datacenter-power',
    params: {
      output: 650,
      accent: "#22c55e"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\06.mp4",
    duration: 10
  },
  // 07. Clean Energy Capacity Factor Benchmark (Nuclear 93.5% Uptime)
  {
    template: 'clean-energy-density',
    params: {
      nuclear: 93.5,
      gas: 58.0,
      wind: 34.0,
      solar: 22.5,
      powerOutput: 1600,
      context: "Dedicated SMR & Base Load Power",
      accent: "#f59e0b"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\07.mp4",
    duration: 10
  },
  // 08. Direct-to-Chip Liquid Cooling System (88°C Thermal Load)
  {
    template: 'datacenter-thermal-cooling',
    params: {
      temp: 88,
      method: "DIRECT-TO-CHIP LIQUID COOLING",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\08.mp4",
    duration: 10
  },
  // 09. Sovereign Data Bloc Polarizer (G7 vs BRICS+ vs Non-Aligned)
  {
    template: 'bloc-polarizer',
    params: {
      g7: 52,
      brics: 33,
      nonAligned: 15,
      shifters: "National Data Sovereignty Laws Enacted",
      accent: "#f59e0b"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\09.mp4",
    duration: 10
  },
  // 10. Sovereign Megawatt Power Grid Feedback Loop
  {
    template: 'vicious-feedback-loop',
    params: {
      nodes: "Sovereign AI Model Mandates\nMulti-Gigawatt Campus Construction\nUtility Transmission Grid Bottlenecks\nDirect PPA Contracting (Nuclear/SMR)\nComputational Supremacy Tied to Megawatts",
      accent: "#06b6d4"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\10.mp4",
    duration: 10
  },
  // 11. 3 Pillars of the Sovereign AI Grid Architecture
  {
    template: 'thesis-breakdown-card',
    params: {
      headline: "THE 3 DRIVERS OF SOVEREIGN AI GRIDS",
      pillars: "01. Data Protectionism Outlaws Foreign Cloud Routing\n02. Gigawatt Campuses Demand Dedicated Nuclear & SMRs\n03. $350B+ State Capital Localizes Compute Infrastructure",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\11.mp4",
    duration: 10
  },
  // 12. $350B+ Sovereign Infrastructure Editorial Stat Card
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "$350B+",
      unit: "SOVEREIGN AI INFRASTRUCTURE",
      bullets: "National datacenters mandated across EU, Gulf, and Asia\nMulti-GW campuses directly contracting dedicated baseload\nCompute power defined by national physical grid sovereignty",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 9 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 9 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
