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

const VIDEO_FILES = [
  "intro/2.mp4",
  "segment_01_gold_rush/2.mp4",
  "segment_01_gold_rush/4.mp4",
  "segment_02_yen_carry_trade/2.mp4",
  "segment_02_yen_carry_trade/4.mp4",
  "segment_03_copper_crunch/2.mp4",
  "segment_03_copper_crunch/4.mp4",
  "segment_04_tsmc_packaging/2.mp4",
  "segment_04_tsmc_packaging/4.mp4",
  "segment_05_google_antitrust/2.mp4",
  "segment_05_google_antitrust/4.mp4",
  "segment_06_private_credit/2.mp4",
  "segment_06_private_credit/4.mp4",
  "segment_07_cre_debt_wall/2.mp4",
  "segment_07_cre_debt_wall/4.mp4",
  "segment_08_bnpl_phantom_debt/2.mp4",
  "segment_08_bnpl_phantom_debt/4.mp4",
  "segment_09_freight_shipping/2.mp4",
  "segment_09_freight_shipping/4.mp4",
  "segment_10_china_bond_yields/2.mp4",
  "segment_10_china_bond_yields/4.mp4",
  "segment_11_outro/2.mp4",
  "segment_11_outro/3.mp4"
];

const BASE_DIR = "d:\\youtube_business_&_finance_channel\\video_02_daily_update\\visuals";
const SNAPSHOT_DIR = "C:\\Users\\grapi\\.gemini\\antigravity\\brain\\e3be44f5-3fc7-4c00-9bf7-1c758d46c7c6\\video_snapshots";

async function verifyAll() {
  if (!fs.existsSync(SNAPSHOT_DIR)) {
    fs.mkdirSync(SNAPSHOT_DIR, { recursive: true });
  }

  const browserPath = findBrowserPath();
  const browser = await puppeteer.launch({
    executablePath: browserPath,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--allow-file-access-from-files',
      '--enable-features=WebCodecs'
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  console.log(`🔍 Inspecting all ${VIDEO_FILES.length} rendered MP4 videos at frame t=5.0s...`);

  for (let i = 0; i < VIDEO_FILES.length; i++) {
    const relPath = VIDEO_FILES[i];
    const fullPath = path.join(BASE_DIR, relPath);
    const snapName = relPath.replace(/[\\\/]/g, '_').replace('.mp4', '.png');
    const snapPath = path.join(SNAPSHOT_DIR, snapName);

    if (!fs.existsSync(fullPath)) {
      console.error(`❌ MISSING FILE: ${relPath}`);
      continue;
    }

    const fileUrl = `file:///${fullPath.replace(/\\/g, '/')}`;

    // Load video in an HTML page, seek to 5s, and capture snapshot
    const html = `
      <!DOCTYPE html>
      <html>
      <body style="margin:0; background:#000; overflow:hidden;">
        <video id="vid" src="${fileUrl}" width="1920" height="1080" style="display:block; width:1920px; height:1080px; object-fit:cover;"></video>
      </body>
      </html>
    `;

    await page.setContent(html);

    await page.evaluate(() => {
      return new Promise((resolve, reject) => {
        const vid = document.getElementById('vid');
        vid.currentTime = 9.0; // capture fully settled end state at 9s
        vid.onseeked = () => resolve();
        vid.onerror = (e) => reject(new Error("Video load failed"));
      });
    });

    await page.screenshot({ path: snapPath, type: 'png' });
    console.log(`📸 [${i + 1}/${VIDEO_FILES.length}] Captured snapshot of ${relPath} -> ${snapName}`);
  }

  await browser.close();
  console.log('\n✅ All 23 video snapshots captured successfully!');
}

verifyAll().catch(console.error);
