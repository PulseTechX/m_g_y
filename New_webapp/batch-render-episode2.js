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
  // 1. Gold Rush - Central Bank Gold Reserves (Updated 2026 Mid-Year Sovereign Totals)
  {
    template: 'gold-reserves',
    params: {
      countries: "China | 225 | 2366 | 5.2\nPoland | 130 | 632 | 14.8\nIndia | 85 | 880 | 9.8\nTurkey | 75 | 614 | 52.0\nCzech Rep | 30 | 72 | 12.8",
      totalTonnes: 1000,
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_01_gold_rush\\2.mp4",
    duration: 10
  },
  // 1. Gold Rush - Gold vs Dollar Safe Haven Balance ($4,350 Gold & DXY 99.4)
  {
    template: 'gold-dollar-scale',
    params: {
      goldPrice: 4350,
      dxy: 99.4,
      goldMove: 2.4,
      dxyMove: -0.6,
      realYield: 2.2,
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_01_gold_rush\\4.mp4",
    duration: 10
  },

  // 2. Yen Carry Trade - FX Strength Radar (DXY 99.4 Benchmark)
  {
    template: 'dxy-radar',
    params: {
      dxy: 99.4,
      eurusd: 1.092,
      usdjpy: 154.2,
      usdinr: 84.1,
      gbpusd: 1.285,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_02_yen_carry_trade\\2.mp4",
    duration: 10
  },
  // 2. Yen Carry Trade - Balance Sheet Liquidity Drain (Latest H.4.1: $6.76T Assets, $2.94T Reserves, $25B RRP)
  {
    template: 'liquidity-tank',
    params: {
      totalAssets: 6.76,
      peakAssets: 8.97,
      runoffRate: 60,
      reverseRepo: 25,
      bankReserves: 2.94,
      status: "QT",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_02_yen_carry_trade\\4.mp4",
    duration: 10
  },

  // 3. Copper Crunch - Copper Spot Price ($/LB) Record Run
  {
    template: 'line-chart',
    params: {
      title: "COPPER SPOT PRICE ($/LB)",
      values: "3.80, 4.45, 5.20, 6.70",
      prefix: "$",
      suffix: "/lb",
      decimals: 2,
      accent: "#f97316"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_03_copper_crunch\\2.mp4",
    duration: 10
  },
  // 3. Copper Crunch - AI Datacenter Power Pipeline (31.5 GW Pipeline / 58 GW 2030)
  {
    template: 'ai-datacenter-pipeline',
    params: {
      companies: "Microsoft | 8.5 | 95\nGoogle | 7.2 | 85\nAmazon | 6.8 | 88\nMeta | 5.5 | 70\nOracle | 3.5 | 45",
      totalGW: 31.5,
      projected2030: 58,
      accent: "#f97316"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_03_copper_crunch\\4.mp4",
    duration: 10
  },

  // 4. TSMC Packaging - Semiconductor Supply Chain Node (ASML EUV Monopoly -> TSMC 73% Packaging -> NVDA 60%)
  {
    template: 'semi-supply-chain',
    params: {
      node1: "ASML\nEUV Monopoly\n100% Core Lines\nNetherlands",
      node2: "TSMC\nCoWoS Foundry\n73% Packaging\nTaiwan",
      node3: "Nvidia\nB200 / Ultra\n60% Allocation\nUSA",
      node4: "Hyperscalers\nAI Data Centers\n10x Power Grid\nGlobal",
      leadTime: 18,
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_04_tsmc_packaging\\2.mp4",
    duration: 10
  },
  // 4. TSMC Packaging - CapEx & 2nm Roadmap ($64B CapEx, 2nm Booked 2028)
  {
    template: 'dual-kpi',
    params: {
      title: "TSMC ADVANCED SILICON ROADMAP",
      label1: "2026 CapEx Budget",
      value1: 64,
      prefix1: "$",
      suffix1: "B",
      delta1: "+35% YoY Expansion",
      label2: "2nm Foundry Capacity",
      value2: 2028,
      prefix2: "Booked ",
      suffix2: "",
      delta2: "Apple & Nvidia Priority",
      decimals: 0,
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_04_tsmc_packaging\\4.mp4",
    duration: 10
  },

  // 5. Google Antitrust - Default Moat Economics ($20B Payment / 100% Profit Injection)
  {
    template: 'comparison-card',
    params: {
      title: "DEFAULT SEARCH DISTRIBUTION MOAT",
      leftTitle: "Google Revenue Share ($B)",
      leftValue: 20,
      rightTitle: "Apple Profit Margin (%)",
      rightValue: 100,
      prefix: "",
      suffix: "",
      decimals: 0,
      leftColor: "#ef4444",
      rightColor: "#22c55e",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_05_google_antitrust\\2.mp4",
    duration: 10
  },
  // 5. Google Antitrust - Court Remedies Banner (Search Index Sharing & Open App Stores)
  {
    template: 'banner',
    params: {
      label: "ANTITRUST REMEDIES",
      text: "Mandatory Search Index Sharing & Open Play Store Alternative Distribution",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_05_google_antitrust\\4.mp4",
    duration: 10
  },

  // 6. Private Credit - AUM Growth Chart ($2.10T Global AUM)
  {
    template: 'area-chart',
    params: {
      title: "GLOBAL PRIVATE CREDIT AUM",
      values: "0.85, 1.20, 1.50, 2.10",
      prefix: "$",
      suffix: "T",
      decimals: 2,
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_06_private_credit\\2.mp4",
    duration: 10
  },
  // 6. Private Credit - Public Corp Bonds ($10.5T) vs Private Credit ($2.1T / PIK Notes)
  {
    template: 'comparison-card',
    params: {
      title: "CORPORATE DEBT TRANSPARENCY",
      leftTitle: "US Public Corporate Bonds ($T)",
      leftValue: 10.5,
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

  // 7. CRE Maturity Wall - Debt Maturity Wall Bar Chart (2025 Peak $957B -> 2026 $875B Shock)
  {
    template: 'debt-maturity-wall',
    params: {
      maturities: "2024 | 550 | 3.0 | 7.0\n2025 | 957 | 3.2 | 7.2\n2026 | 875 | 3.0 | 7.5\n2027 | 652 | 3.5 | 7.4\n2028 | 520 | 3.8 | 7.0",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_07_cre_debt_wall\\2.mp4",
    duration: 10
  },
  // 7. CRE Maturity Wall - Refinancing Gap (7.5% Rate vs -35% Office Valuations)
  {
    template: 'dual-kpi',
    params: {
      title: "COMMERCIAL REAL ESTATE REFINANCING",
      label1: "Refinancing Interest Rate",
      value1: 7.5,
      prefix1: "",
      suffix1: "%",
      delta1: "From 3.0% (ZIRP Era)",
      label2: "Commercial Office Valuations",
      value2: 35,
      prefix2: "-",
      suffix2: "%",
      delta2: "Structural Office Vacancy",
      decimals: 1,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_07_cre_debt_wall\\4.mp4",
    duration: 10
  },

  // 8. BNPL Phantom Debt - Consumer Credit Delinquency Cliff (12.8% Serious CC Delinquency, $1.25T Total Debt)
  {
    template: 'delinquency-cliff',
    params: {
      ccDelinquency: 12.8,
      autoDelinquency: 2.97,
      totalCardDebt: 1.25,
      level2008: 2.7,
      level2019: 2.1,
      accent: "#f43f5e"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_08_bnpl_phantom_debt\\2.mp4",
    duration: 10
  },
  // 8. BNPL Phantom Debt - Phantom Debt Alert Banner (41% Late Payments / Zero Bureau Visibility)
  {
    template: 'banner',
    params: {
      label: "PHANTOM DEBT ALERT",
      text: "41% of BNPL Users Logged Late Payments • Zero Credit Bureau Visibility",
      accent: "#f43f5e"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_08_bnpl_phantom_debt\\4.mp4",
    duration: 10
  },

  // 9. Freight Shipping - Maritime Chokepoint Red Sea Detour (3.2 Mbpd / +450% War Risk / +14 Days)
  {
    template: 'maritime-chokepoint',
    params: {
      chokepointName: "Red Sea & Bab el-Mandeb",
      dailyFlow: 3.2,
      globalOilPct: 12,
      insuranceSpike: 450,
      transitDelay: 14,
      region: "Red Sea / Cape Route",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_09_freight_shipping\\2.mp4",
    duration: 10
  },
  // 9. Freight Shipping - Drewry World Container Index Ticker ($4,339 WCI / $5,080 Genoa / $6,244 LA)
  {
    template: 'stock-ticker',
    params: {
      symbol: "WCI",
      company: "Drewry World Container Index",
      price: 4339,
      change: "+1.0% ($/40ft)",
      decimals: 0,
      tickerText: "SHANGHAI-ROTTERDAM $5,420 • SHANGHAI-GENOA $5,080 • SHANGHAI-LA $6,244 • CAPE DETOUR +14 DAYS",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_09_freight_shipping\\4.mp4",
    duration: 10
  },

  // 10. China Bond Yields - Sovereign 10Y Yield Collapse (1.67% Historic Record Low)
  {
    template: 'line-chart',
    params: {
      title: "CHINA 10Y SOVEREIGN BOND YIELD",
      values: "2.70, 2.32, 1.95, 1.67",
      prefix: "",
      suffix: "%",
      decimals: 2,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_10_china_bond_yields\\2.mp4",
    duration: 10
  },
  // 10. China Bond Yields - East vs West Sovereign Divergence (US 10Y 4.72% vs China 10Y 1.67% / -305 bps spread)
  {
    template: 'comparison-card',
    params: {
      title: "10Y SOVEREIGN BOND YIELD DIVERGENCE",
      leftTitle: "US 10-Year Treasury Yield",
      leftValue: 4.72,
      rightTitle: "China 10-Year Sovereign Yield",
      rightValue: 1.67,
      prefix: "",
      suffix: "%",
      decimals: 2,
      leftColor: "#38bdf8",
      rightColor: "#ef4444",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_10_china_bond_yields\\4.mp4",
    duration: 10
  },

  // 11. Outro - Endscreen CTA
  {
    template: 'subscribe-endscreen',
    params: {
      channelHandle: "@MacroDocket",
      milestone: "DAILY MACRO MASTERCLASS",
      ctaText: "SUBSCRIBE FOR DAILY FINANCIAL INTELLIGENCE",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_11_outro\\2.mp4",
    duration: 10
  },
  // 11. Outro - Subscribe Bell
  {
    template: 'subscribe-bell',
    params: {
      channel: "Macro Docket",
      tagline: "Daily Global Macro & Financial Intelligence",
      button: "SUBSCRIBE & BELL",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_11_outro\\3.mp4",
    duration: 10
  }
];

async function runBatch() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Starting MotionForge Batch Render Engine (${RENDERS.length} Videos @ 10s 60fps)`);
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

    console.log(`\n🎉 ALL ${RENDERS.length} MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED WITH UPDATED 2026 DATA!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
