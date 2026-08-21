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
  // 01. HBM4 Generational Acronym Expander
  {
    template: 'acronym-expander',
    params: {
      acronym: "H.B.M.4",
      expanded: "High Bandwidth Memory Generation 4",
      significance: "Next-gen 2,048-bit 3D DRAM architecture with custom foundry logic base dies",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\01.mp4",
    duration: 10
  },
  // 02. Memory Bus Highway Doubling (1,024-bit -> 2,048-bit @ >2.8 TB/s)
  {
    template: 'memory-bus-highway',
    params: {
      busA: 1024,
      thrA: "1.2 TB/s (HBM3e Standard)",
      busB: 2048,
      thrB: "2.8 TB/s+ (HBM4 2x Bus Doubling)",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\02.mp4",
    duration: 10
  },
  // 03. Kinetic Shock Slam (CONVERGENCE)
  {
    template: 'single-word-impact-pulse',
    params: {
      word: "CONVERGENCE",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\03.mp4",
    duration: 10
  },
  // 04. 1-Beta DRAM 10nm vs 5nm Custom Logic Node
  {
    template: 'comparison-card',
    params: {
      title: "BASE DIE FOUNDRY MANUFACTURING NODE",
      leftTitle: "HBM3e (1-Beta DRAM)",
      leftValue: 10.0,
      rightTitle: "HBM4 (Custom Logic)",
      rightValue: 5.0,
      prefix: "",
      suffix: "nm Node",
      decimals: 0,
      leftColor: "#ef4444",
      rightColor: "#38bdf8",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\04.mp4",
    duration: 10
  },
  // 05. 2,048-Bit Bus & -35% Power Dual KPI
  {
    template: 'dual-kpi',
    params: {
      title: "HBM4 PERFORMANCE SPECS",
      label1: "Memory Bus Width",
      value1: 2048,
      prefix1: "",
      suffix1: "-bit",
      delta1: "2x Interface Doubling",
      label2: "Energy Efficiency",
      value2: 35,
      prefix2: "-",
      suffix2: "%",
      delta2: "Power Reduction at PHY",
      decimals: 0,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\05.mp4",
    duration: 10
  },
  // 06. GPU Memory Wall Bottleneck
  {
    template: 'gpu-memory-bandwidth-bottleneck',
    params: {
      compute: 95,
      memory: 45,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\06.mp4",
    duration: 10
  },
  // 07. 3D Exploded 16-High HBM4 Stack with TSMC 5nm/12nm Base Die
  {
    template: '3d-chiplet-exploded-view',
    params: {
      layers: "16-High DRAM Core Stacks | 48GB Capacity\nDirect Copper Hybrid Bonding | Sub-Micron Pitch\nTSMC 5nm/12nm Logic Base Die | Custom Built PHY\nMicro-Bumps & TSVs | High-Speed Conduits\nPackage Substrate Fabric | System Interconnect",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\07.mp4",
    duration: 10
  },
  // 08. Memory-Foundry Alliance Supply Chain
  {
    template: 'semi-supply-chain',
    params: {
      node1: "DRAM Core Wafer Fab\nSK Hynix / Micron",
      node2: "5nm Custom Base Die\nTSMC N5 Logic Foundry",
      node3: "Advanced 3D Hybrid Bonding\nCoWoS / Direct Copper",
      node4: "AI Accelerators\nNvidia Vera Rubin / ASICs",
      leadTime: 24,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\08.mp4",
    duration: 10
  },
  // 09. Advanced Packaging Wafer Heat Map
  {
    template: 'wafer-yield-loss-heat-map',
    params: {
      yieldPct: 84.5,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\09.mp4",
    duration: 10
  },
  // 10. Active Logic vs Passive Storage Truth
  {
    template: 'the-counter-intuitive-truth',
    params: {
      myth: "Memory is Just Commodity Storage",
      truth: "HBM4 is an Active Custom Logic Processor",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\10.mp4",
    duration: 10
  },
  // 11. 3 Pillars of the HBM4 Foundry Convergence
  {
    template: 'thesis-breakdown-card',
    params: {
      headline: "THE HBM4 LOGIC CONVERGENCE",
      pillars: "01. 2,048-Bit Bus Expands Bandwidth to >2.8 TB/s\n02. 5nm/12nm Custom Logic Base Die Replaces DRAM PHY\n03. SK Hynix & Micron Structurally Bound to TSMC",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\11.mp4",
    duration: 10
  },
  // 12. 2,048-Bit Bus & >2.8 TB/s Editorial Context Stat Card
  {
    template: 'stat-with-editorial-context',
    params: {
      stat: "2,048-BIT",
      unit: "HBM4 MEMORY BUS",
      bullets: "2x Interface width doubling over HBM3e\n5nm/12nm custom logic base dies fabricated at TSMC\n35% power reduction & >2.8 TB/s stack bandwidth",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_custom_logic\\12.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting Part 6 Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} PART 6 MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
