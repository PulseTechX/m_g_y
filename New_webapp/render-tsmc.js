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

async function render() {
  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:5173/runner.html`;

  console.log(`🚀 Rendering TSMC Roadmap Dual KPI (100% Allocation / Booked Through 2028)...`);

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

    const outputPath = "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals\\segment_04_tsmc_packaging\\4.mp4";

    const result = await page.evaluate(async (options) => {
      return await window.renderMotionGraphic(options);
    }, {
      templateId: 'dual-kpi',
      props: {
        title: "TSMC ADVANCED SILICON ROADMAP",
        label1: "2026 CapEx Budget",
        value1: 64,
        prefix1: "$",
        suffix1: "B",
        delta1: "+35% YoY Expansion",
        label2: "2nm Foundry Allocation",
        value2: 100,
        prefix2: "",
        suffix2: "%",
        delta2: "Booked Through 2028",
        decimals: 0,
        accent: "#00e5ff"
      },
      width: 1920,
      height: 1080,
      fps: 60,
      duration: 10,
      format: 'mp4'
    });

    const buffer = Buffer.from(result.dataBase64, 'base64');
    fs.writeFileSync(outputPath, buffer);
    const sizeMB = (buffer.length / (1024 * 1024)).toFixed(2);
    console.log(`✅ Saved: segment_04_tsmc_packaging/4.mp4 (${sizeMB} MB, 16:9 60fps 1080p, 10s)`);
  } catch (err) {
    console.error(`❌ Render error:`, err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

render();
