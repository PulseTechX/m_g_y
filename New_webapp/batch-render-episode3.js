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
  // 00. Intro (2)
  {
    template: 'daily-edition',
    params: {
      showName: "MACRO DOCKET",
      edition: "EPISODE 03",
      date: "August 20, 2026",
      tagline: "The Physical & Liquidity Boundaries of Global Markets",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\intro\\2.mp4",
    duration: 10
  },
  {
    template: 'banner',
    params: {
      label: "MACRO DOCKET BRIEF",
      text: "10 Critical Structural Shifts in Liquidity, Energy Logistics, Chip Packaging & Consumer Credit",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\intro\\3.mp4",
    duration: 10
  },

  // 01. Fed Reverse Repo (3)
  {
    template: 'liquidity-tank',
    params: {
      totalAssets: 6.76,
      peakAssets: 8.97,
      runoffRate: 25,
      reverseRepo: 0.317,
      bankReserves: 3.00,
      status: "QT RUNOFF ($25B/MO)",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\2.mp4",
    duration: 10
  },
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
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\4.mp4",
    duration: 10
  },
  {
    template: 'rate-path',
    params: {
      path: "FOMC Policy Rate | 5.25\nSOFR Repo Spread | +15 bps Drift\nStanding Repo Facility | Backstop Active",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_01_fed_reverse_repo\\6.mp4",
    duration: 10
  },

  // 02. Treasury Auction Tails (3)
  {
    template: 'annotated-chart',
    params: {
      ticker: "10Y NOTE",
      values: "4.15, 4.22, 4.38, 4.55, 4.68",
      events: "4.68 | Auction Tail: +2.8 bps Concession",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\2.mp4",
    duration: 10
  },
  {
    template: 'comparison-card',
    params: {
      title: "TREASURY AUCTION ALLOCATION",
      leftTitle: "Foreign Indirect Bidders",
      leftValue: 55,
      rightTitle: "Primary Dealer Absorption",
      rightValue: 24.5,
      suffix: "%",
      decimals: 1,
      leftColor: "#38bdf8",
      rightColor: "#ef4444",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\4.mp4",
    duration: 10
  },
  {
    template: 'us-debt-clock',
    params: {
      totalDebt: 35.8,
      debtToGdp: 124,
      interestExpense: 1.15,
      perCitizen: 106000,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_02_treasury_auction_tails\\6.mp4",
    duration: 10
  },

  // 03. Qatari LNG Chokepoint (3)
  {
    template: 'maritime-chokepoint',
    params: {
      chokepointName: "Strait of Hormuz",
      dailyFlow: 84,
      globalOilPct: 20,
      insuranceSpike: 450,
      transitDelay: 14,
      region: "Persian Gulf (Qatar LNG)",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_qatar_lng_chokepoint\\2.mp4",
    duration: 10
  },
  {
    template: 'commodities-board',
    params: {
      commodities: "Dutch TTF Gas | 62.5 | 28.4 | €/MWh\nBrent Crude Oil | 88.5 | 3.2 | $/bbl\nGold Spot | 2650 | 1.1 | $/oz\nHenry Hub Gas | 2.95 | -0.5 | $/MMBtu",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_qatar_lng_chokepoint\\4.mp4",
    duration: 10
  },
  {
    template: 'dual-kpi',
    params: {
      title: "EUROPEAN ENERGY SHOCK",
      label1: "Dutch TTF Gas",
      value1: 62,
      prefix1: "€",
      suffix1: "/MWh",
      delta1: "+30% Spike",
      label2: "Qatari Flow Offline",
      value2: 84,
      prefix2: "",
      suffix2: " MTPA",
      delta2: "Force Majeure Imposed",
      decimals: 0,
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_03_qatar_lng_chokepoint\\6.mp4",
    duration: 10
  },

  // 04. Cocoa Market Crash (3)
  {
    template: 'line-chart',
    params: {
      title: "COCOA FUTURES ($/METRIC TON)",
      values: "3000, 5800, 9200, 12260, 6000",
      prefix: "$",
      suffix: "/MT",
      decimals: 0,
      accent: "#f97316"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\2.mp4",
    duration: 10
  },
  {
    template: 'donut-chart',
    params: {
      title: "WEST AFRICAN CROP SHARE",
      labels: "Ivory Coast & Ghana, Rest of World",
      values: "62, 38",
      prefix: "",
      suffix: "%",
      decimals: 0,
      accent: "#f97316"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\4.mp4",
    duration: 10
  },
  {
    template: 'comparison-card',
    params: {
      title: "COMMODITY VS RETAIL ASYMMETRY",
      leftTitle: "Raw Cocoa Futures",
      leftValue: 6000,
      rightTitle: "Retail Chocolate Prices",
      rightValue: 100,
      prefix: "$",
      suffix: "/MT",
      decimals: 0,
      leftColor: "#ef4444",
      rightColor: "#d4af37",
      accent: "#f97316"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_04_cocoa_market_crash\\6.mp4",
    duration: 10
  },

  // 05. Glass Substrates (3)
  {
    template: 'big-tech-capex',
    params: {
      companies: "Microsoft | 65 | 35\nAmazon | 58 | 28\nAlphabet | 52 | 32\nMeta | 40 | 45",
      year: "2026 Run-Rate ($215B Combined)",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\2.mp4",
    duration: 10
  },
  {
    template: 'comparison-card',
    params: {
      title: "SUBSTRATE ARCHITECTURE",
      leftTitle: "Organic FC-BGA Substrate",
      leftValue: 1,
      rightTitle: "Glass-Core Substrate",
      rightValue: 10,
      prefix: "",
      suffix: "x Density Gain",
      decimals: 0,
      leftColor: "#ef4444",
      rightColor: "#00e5ff",
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\4.mp4",
    duration: 10
  },
  {
    template: 'semi-supply-chain',
    params: {
      node1: "Glass Core Substrate\nAbsolics / Corning\nZero Warpage",
      node2: "TGV Lithography\nASML / Applied Materials\nHigh Density",
      node3: "Advanced Packaging\nTSMC / Intel\nPanel Level",
      node4: "Next-Gen AI Systems\nNvidia Vera Rubin\n$200B+ CapEx",
      leadTime: 12,
      accent: "#00e5ff"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_05_glass_substrates\\6.mp4",
    duration: 10
  },

  // 06. HBM4 Memory Shift (3)
  {
    template: 'comparison-card',
    params: {
      title: "HIGH-BANDWIDTH MEMORY ARCHITECTURE",
      leftTitle: "Legacy HBM3e",
      leftValue: 1024,
      rightTitle: "Next-Gen HBM4",
      rightValue: 2048,
      prefix: "",
      suffix: "-Bit Bus",
      decimals: 0,
      leftColor: "#94a3b8",
      rightColor: "#38bdf8",
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_memory_shift\\2.mp4",
    duration: 10
  },
  {
    template: 'dual-kpi',
    params: {
      title: "HBM4 PERFORMANCE LEAP",
      label1: "System Power Reduction",
      value1: 35,
      prefix1: "",
      suffix1: "%",
      delta1: "Higher Energy Efficiency",
      label2: "Total Memory Bus Width",
      value2: 2048,
      prefix2: "",
      suffix2: " Bits",
      delta2: "2x Throughput Scaling",
      decimals: 0,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_memory_shift\\4.mp4",
    duration: 10
  },
  {
    template: 'semi-supply-chain',
    params: {
      node1: "DRAM Layers\nSK Hynix / Micron\n1c-nm Process",
      node2: "Custom Logic Base\nTSMC Foundry\n3nm / 4nm Process",
      node3: "3D Hybrid Bonding\nTSMC CoWoS / SoIC\nDirect Cu-Cu",
      node4: "AI Accelerators\nNvidia Vera Rubin\nIntegrated Stack",
      leadTime: 14,
      accent: "#38bdf8"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_06_hbm4_memory_shift\\6.mp4",
    duration: 10
  },

  // 07. Subprime Delinquency (3)
  {
    template: 'delinquency-cliff',
    params: {
      ccDelinquency: 12.8,
      autoDelinquency: 3.2,
      totalCardDebt: 1.25,
      level2008: 10.5,
      level2019: 8.2,
      accent: "#f43f5e"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquency\\2.mp4",
    duration: 10
  },
  {
    template: 'dual-kpi',
    params: {
      title: "REVOLVING CONSUMER STRESS",
      label1: "Commercial Card APR",
      value1: 22.1,
      prefix1: "",
      suffix1: "%",
      delta1: "Historical All-Time High",
      label2: "90+ Day Delinquency Roll",
      value2: 12.8,
      prefix2: "",
      suffix2: "%",
      delta2: "15-Year Record High",
      decimals: 1,
      accent: "#f43f5e"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquency\\4.mp4",
    duration: 10
  },
  {
    template: 'comparison-card',
    params: {
      title: "K-SHAPED CONSUMER DIVERGENCE",
      leftTitle: "Top 20% Income Cohort",
      leftValue: 100,
      rightTitle: "Vulnerable Subprime Cohort",
      rightValue: 12.8,
      prefix: "",
      suffix: "% Defaults",
      decimals: 1,
      leftColor: "#00e676",
      rightColor: "#f43f5e",
      accent: "#f43f5e"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_07_subprime_delinquency\\6.mp4",
    duration: 10
  },

  // 08. Shadow CRE Refinance (3)
  {
    template: 'debt-maturity-wall',
    params: {
      maturities: "2024 | 550\n2025 | 957\n2026 (Cliff) | 875\n2027 | 650\n2028 | 510",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_shadow_cre_refinance\\2.mp4",
    duration: 10
  },
  {
    template: 'comparison-card',
    params: {
      title: "COMMERCIAL REAL ESTATE RESET",
      leftTitle: "Original 2014-2016 Debt",
      leftValue: 3.8,
      rightTitle: "2026 Refinancing Rates",
      rightValue: 7.8,
      prefix: "",
      suffix: "% Interest",
      decimals: 1,
      leftColor: "#38bdf8",
      rightColor: "#ef4444",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_shadow_cre_refinance\\4.mp4",
    duration: 10
  },
  {
    template: 'area-chart',
    params: {
      title: "GLOBAL PRIVATE DEBT AUM ($T)",
      values: "0.85, 1.20, 1.55, 2.10",
      prefix: "$",
      suffix: "T",
      decimals: 2,
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_08_shadow_cre_refinance\\6.mp4",
    duration: 10
  },

  // 09. Sovereign AI Grid (3)
  {
    template: 'gdp-leaderboard',
    params: {
      rows: "European Union | 22.0 | $22B Sovereign Compute\nMiddle East (UAE / KSA) | 15.0 | $15B National AI\nAsia-Pacific (Japan / SG) | 8.0 | $8B Subsidies",
      accent: "#00e676"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\2.mp4",
    duration: 10
  },
  {
    template: 'dual-kpi',
    params: {
      title: "NATIONAL COMPUTE SOVEREIGNTY",
      label1: "Data Residency Mandates",
      value1: 30,
      prefix1: "",
      suffix1: "+ Nations",
      delta1: "Strict Model Localization",
      label2: "Dedicated Grid Capacity",
      value2: 1.2,
      prefix2: "",
      suffix2: " GW",
      delta2: "Protected Domestic Power",
      decimals: 1,
      accent: "#00e676"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\4.mp4",
    duration: 10
  },
  {
    template: 'semi-supply-chain',
    params: {
      node1: "State Power Grid\n1.2 GW Dedicated\nNational Priority",
      node2: "Domestic Datacenter\nState Telecom / Cloud\nAir-Gapped",
      node3: "Sovereign Silicon\nNvidia / Custom ASIC\nExport Compliant",
      node4: "National AI Model\nDomestic Language\nCompute Sovereignty",
      leadTime: 6,
      accent: "#00e676"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_09_sovereign_ai_grid\\6.mp4",
    duration: 10
  },

  // 10. Indian Retail Credit NPAs (3)
  {
    template: 'comparison-card',
    params: {
      title: "RETAIL BANKING NPA DIVERGENCE",
      leftTitle: "Unsecured Credit Cards",
      leftValue: 28.4,
      rightTitle: "Secured Mortgages / Auto",
      rightValue: 1.1,
      prefix: "",
      suffix: "% GNPA",
      decimals: 1,
      leftColor: "#ef4444",
      rightColor: "#00e676",
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_india_credit_npas\\2.mp4",
    duration: 10
  },
  {
    template: 'dual-kpi',
    params: {
      title: "MACROPRUDENTIAL TIGHTENING",
      label1: "Unsecured NPA Growth",
      value1: 28.4,
      prefix1: "+",
      suffix1: "% YoY",
      delta1: "₹6,742 Cr Default Pool",
      label2: "RBI Risk-Weight Hike",
      value2: 25,
      prefix2: "+",
      suffix2: " % pts",
      delta2: "Raised from 100% to 125%",
      decimals: 1,
      accent: "#ef4444"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_india_credit_npas\\4.mp4",
    duration: 10
  },
  {
    template: 'banner',
    params: {
      label: "RETAIL CREDIT CONSOLIDATION",
      text: "Banks Tighten Digital Lending Standards & Shift Capital Back to Secured Corporate Financing",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_10_india_credit_npas\\6.mp4",
    duration: 10
  },

  // 11. Outro (3)
  {
    template: 'key-takeaways',
    params: {
      bullets: "Fed RRP drained; QT directly strains commercial bank reserves\nStrait of Hormuz freeze strands 84 MTPA Qatari LNG exports\nSemiconductors pivot to glass substrates and HBM4 custom logic\nUS subprime card defaults and Indian unsecured NPAs hit debt limits",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_11_outro\\2.mp4",
    duration: 10
  },
  {
    template: 'subscribe-endscreen',
    params: {
      channelHandle: "@MacroDocket",
      milestone: "DAILY GLOBAL MACRO BRIEF",
      ctaText: "SUBSCRIBE FOR DAILY INTELLIGENCE",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_11_outro\\3.mp4",
    duration: 10
  },
  {
    template: 'subscribe-bell',
    params: {
      channel: "Macro Docket",
      tagline: "Daily Global Macro & Financial Intelligence",
      button: "SUBSCRIBE",
      accent: "#d4af37"
    },
    output: "d:\\youtube_business_&_finance_channel\\video_03_daily_update\\visuals\\segment_11_outro\\4.mp4",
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

    console.log(`\n🎉 ALL ${RENDERS.length} MOTION GRAPHIC VIDEOS SUCCESSFULLY RENDERED FOR EPISODE 03!`);
  } catch (err) {
    console.error(`\n❌ Error during batch render:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBatch();
