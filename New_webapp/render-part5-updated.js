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
  // 01. TGV Acronym Expander
  {
    template: 'acronym-expander',
    params: {
      acronym: "T.G.V.",
      expanded: "Through-Glass Via Interconnects",
      significance: "Laser-drilled sub-micron conduits enabling 10x density in AI chip packages",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\01.mp4",
    duration: 10
  },
  // 02. Hyperscaler $715B+ CapEx Tracker (AWS $200B, Google $190B, MSFT $190B, Meta $135B)
  {
    template: 'big-tech-capex',
    params: {
      companies: "Amazon AWS | $200B | +38%\nAlphabet Google | $190B | +42%\nMicrosoft Azure | $190B | +35%\nMeta AI Infra | $135B | +40%",
      year: "HYPERSCALER AI INFRA CAPEX ($715B+ COMBINED)",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Shock Slam (WARPAGE)
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "WARPAGE",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\03.mp4",
    duration: 10
  },
  // 04. Organic vs Glass Core Comparison
  {
    template: 'comparison-card',
    params: {
      title: "PACKAGING MATERIAL CORE COMPARISON",
      leftTitle: "Organic FC-BGA",
      leftValue: 1.0,
      rightTitle: "Glass Core Substrate",
      rightValue: 10.0,
      prefix: "",
      suffix: "x Density",
      decimals: 0,
      leftColor: "#ef4444",
      rightColor: "#38bdf8",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\04.mp4",
    duration: 10
  },
  // 05. 10x Density & Near-Zero Warpage Reduction Dual KPI
  {
    template: 'dual-kpi',
    params: {
      title: "GLASS SUBSTRATE PHYSICAL SPECS",
      label1: "Interconnect Density",
      value1: 10,
      prefix1: "",
      suffix1: "x",
      delta1: "Sub-Micron TGV Pitch",
      label2: "Thermal Warpage",
      value2: 80,
      prefix2: "-",
      suffix2: "%",
      delta2: "Flatness Deviation Reduction",
      decimals: 0,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\05.mp4",
    duration: 10
  },
  // 06. Silicon Interposer & Sub-Micron Bridge
  {
    template: 'silicon-interposer-micro-bridge',
    params: {
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\06.mp4",
    duration: 10
  },
  // 07. 3D Exploded Glass Chiplet Stack
  {
    template: 'chiplet-exploded',
    params: {
      layers: "Compute Logic Die | 3nm Custom AI Core\nHBM4 Memory Cubes | 16-High DRAM Stacks\nSilicon Interposer | Micro-Bumps Fabric\nGlass Substrate Core | TGV Laser Interconnects\nPower Delivery Layer | Multi-kW Power Routing",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\07.mp4",
    duration: 10
  },
  // 08. Glass Substrate & CoWoS Supply Chain (TSMC CoWoS / ASE / Amkor)
  {
    template: 'semi-supply-chain',
    params: {
      node1: "Raw Glass & Laser Tools\nCorning, SCHOTT, LPKF",
      node2: "Glass Core Foundries\nAbsolics, Intel, SEMCO",
      node3: "Advanced Packaging / CoWoS\nTSMC, ASE Group, Amkor",
      node4: "AI Compute Accelerators\nNvidia, Custom Hyperscaler ASICs",
      leadTime: 18,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\08.mp4",
    duration: 10
  },
  // 09. Transistor Nanometer Physical Limit
  {
    template: 'transistor-nanometer-shrink',
    params: {
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\09.mp4",
    duration: 10
  },
  // 10. CapEx vs Depreciation Reallocation Gap
  {
    template: 'capex-vs-depreciation-gap',
    params: {
      capexGrowth: 42,
      deprBase: 18,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\10.mp4",
    duration: 10
  },
  // 11. 3 Pillars of the Glass Hardware Shift ($500B+ CapEx)
  {
    template: 'thesis-breakdown-card',
    params: {
      headline: "WHY GLASS SOLVES THE AI HARDWARE WALL",
      pillars: "01. 10x Interconnect Density Eliminates Latency\n02. Near-Zero Warpage Under Multi-kW Loads\n03. Hyperscalers Reallocate $500B+ CapEx to Infrastructure",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\11.mp4",
    duration: 10
  },
  // 12. 10x Density Gain Editorial Stat Card (Near-Zero Warpage)
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "10x",
      unit: "INTERCONNECT DENSITY GAIN",
      bullets: "Near-zero warpage under multi-kW loads\nAbsolics, Intel, SEMCO establish panel lines\nFoundational material shift for next-gen AI",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 5 Re-Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

      console.log(`\n🎬 [${idx + 1}/${RENDERS.length}] Re-Rendering ${folder}/${filename} (Template: ${item.template}, Duration: 10s @ 60fps)...`);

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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 5 VIDEOS SUCCESSFULLY RE-RENDERED WITH UPDATED SPECS!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
