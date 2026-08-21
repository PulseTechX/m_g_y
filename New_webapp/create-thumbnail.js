import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function renderThumbnail() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--window-size=1920,1080"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });

  const leftImgPath = "d:/youtube_business_&_finance_channel/video_01_daily_update/visuals/segment_01_oil/1.png";
  const rightImgPath = "d:/youtube_business_&_finance_channel/video_01_daily_update/visuals/segment_04_fed_bonds/1.png";

  const leftBase64 = "data:image/png;base64," + fs.readFileSync(leftImgPath).toString("base64");
  const rightBase64 = "data:image/png;base64," + fs.readFileSync(rightImgPath).toString("base64");

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,800;0,900;1,900&family=Inter:wght@800;900&display=swap');
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1920px;
      height: 1080px;
      overflow: hidden;
      background: #000;
      font-family: 'Montserrat', sans-serif;
      position: relative;
    }

    /* SPLIT CONTAINER */
    .split-wrapper {
      position: absolute;
      inset: 0;
      display: flex;
    }

    .half {
      width: 50%;
      height: 100%;
      position: relative;
      overflow: hidden;
    }

    /* LEFT HALF BACKGROUND */
    .half-left {
      background: url('${leftBase64}') center center / cover no-repeat;
    }
    .half-left::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 30% 50%, rgba(0,0,0,0.1) 0%, rgba(5,10,15,0.7) 100%),
                  linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 40%, rgba(0,0,0,0.85) 100%);
    }

    /* RIGHT HALF BACKGROUND */
    .half-right {
      background: url('${rightBase64}') center center / cover no-repeat;
    }
    .half-right::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 70% 40%, rgba(20,0,5,0.25) 0%, rgba(10,5,10,0.78) 100%),
                  linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 40%, rgba(0,0,0,0.88) 100%);
    }

    /* LIGHTNING EFFECT ON RIGHT */
    .lightning {
      position: absolute;
      top: 0;
      right: 0;
      width: 960px;
      height: 550px;
      pointer-events: none;
      z-index: 3;
    }

    /* TORN PAPER DIVIDER */
    .torn-divider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(50% - 24px);
      width: 48px;
      z-index: 10;
      pointer-events: none;
      filter: drop-shadow(-10px 0 20px rgba(0,0,0,0.95)) drop-shadow(10px 0 20px rgba(0,0,0,0.95));
    }

    /* TOP BANNER */
    .top-banner {
      position: absolute;
      top: 28px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 25;
      background: linear-gradient(180deg, #1e293b 0%, #0a0f16 100%);
      border: 4px solid #d4af37;
      border-radius: 20px;
      padding: 12px 52px;
      box-shadow: 0 16px 40px rgba(0,0,0,0.95), 0 0 30px rgba(212, 175, 55, 0.5), inset 0 2px 2px rgba(255,255,255,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .top-banner span {
      font-size: 64px;
      font-weight: 900;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: #FFFFFF;
      text-shadow: 0 4px 16px rgba(0,0,0,0.9), 0 0 20px rgba(255,255,255,0.4);
    }
    .top-banner .gold-text {
      color: #FFDE59;
      text-shadow: 0 0 24px rgba(255, 222, 89, 0.6);
      margin-left: 12px;
    }

    /* LEFT OVERLAYS */
    .left-stat-box {
      position: absolute;
      top: 210px;
      left: 70px;
      z-index: 15;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .left-stat {
      font-size: 165px;
      font-weight: 900;
      line-height: 0.92;
      color: #00e676;
      text-shadow: 0 8px 30px rgba(0,0,0,0.95), 0 0 50px rgba(0,230,118,0.8), -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000;
      letter-spacing: -3px;
    }
    .left-pill {
      margin-top: 14px;
      background: rgba(0, 35, 12, 0.9);
      border: 3.5px solid #00e676;
      border-radius: 14px;
      padding: 8px 32px;
      font-size: 34px;
      font-weight: 900;
      color: #00e676;
      letter-spacing: 4px;
      text-transform: uppercase;
      box-shadow: 0 8px 24px rgba(0,0,0,0.9), 0 0 24px rgba(0,230,118,0.6);
    }

    .left-bottom-hook {
      position: absolute;
      bottom: 42px;
      left: 55px;
      z-index: 15;
      line-height: 1.05;
    }
    .hook-gold {
      font-size: 68px;
      font-weight: 900;
      color: #FFDE59;
      text-transform: uppercase;
      letter-spacing: -0.5px;
      text-shadow: 0 6px 18px rgba(0,0,0,0.98), -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000;
      display: block;
    }
    .hook-white {
      font-size: 68px;
      font-weight: 900;
      color: #FFFFFF;
      text-transform: uppercase;
      letter-spacing: -0.5px;
      text-shadow: 0 6px 18px rgba(0,0,0,0.98), -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000;
      display: block;
    }

    /* RIGHT OVERLAYS */
    .right-pills {
      position: absolute;
      inset: 0;
      z-index: 15;
      pointer-events: none;
    }
    .red-pill {
      position: absolute;
      background: linear-gradient(180deg, #e11d48 0%, #881337 100%);
      border: 3.5px solid #ff4d6d;
      border-radius: 14px;
      padding: 10px 26px;
      font-size: 32px;
      font-weight: 900;
      color: #FFF;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      box-shadow: 0 10px 24px rgba(0,0,0,0.95), 0 0 24px rgba(225,29,72,0.7);
      text-shadow: 0 2px 6px rgba(0,0,0,0.9);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .pill-1 { top: 220px; left: 1050px; }
    .pill-2 { top: 380px; left: 1470px; }
    .pill-3 { top: 520px; left: 1650px; }

    .right-bottom-hook {
      position: absolute;
      bottom: 42px;
      left: 1000px;
      z-index: 15;
      line-height: 1.05;
    }

    /* SVG CHARTS */
    .svg-layer {
      position: absolute;
      inset: 0;
      z-index: 8;
      pointer-events: none;
    }
  </style>
</head>
<body>

  <div class="split-wrapper">
    <div class="half half-left"></div>
    <div class="half half-right"></div>
  </div>

  <!-- SVG CHARTS LAYER -->
  <svg class="svg-layer" width="1920" height="1080" viewBox="0 0 1920 1080">
    <defs>
      <!-- Green Chart Glow -->
      <filter id="green-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="14" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <!-- Red Chart Glow -->
      <filter id="red-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="14" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <!-- Green Arrow Marker -->
      <marker id="arrow-green" viewBox="0 0 16 16" refX="8" refY="8" markerWidth="14" markerHeight="14" orient="auto-start-reverse">
        <path d="M 0 0 L 16 8 L 0 16 z" fill="#00e676" />
      </marker>

      <!-- Red Arrow Marker -->
      <marker id="arrow-red" viewBox="0 0 16 16" refX="8" refY="8" markerWidth="14" markerHeight="14" orient="auto-start-reverse">
        <path d="M 0 0 L 16 8 L 0 16 z" fill="#ff3d57" />
      </marker>
    </defs>

    <!-- GREEN UPWARD CHART (LEFT) -->
    <line x1="0" y1="420" x2="880" y2="420" stroke="rgba(0,230,118,0.15)" stroke-width="2" stroke-dasharray="10 10" />
    <line x1="0" y1="580" x2="880" y2="580" stroke="rgba(0,230,118,0.15)" stroke-width="2" stroke-dasharray="10 10" />
    <line x1="0" y1="740" x2="880" y2="740" stroke="rgba(0,230,118,0.15)" stroke-width="2" stroke-dasharray="10 10" />

    <!-- Green Path -->
    <path d="M -20 800 L 120 680 L 220 740 L 360 600 L 480 660 L 640 450 L 730 510 L 860 260"
          fill="none"
          stroke="#00e676"
          stroke-width="14"
          stroke-linecap="round"
          stroke-linejoin="round"
          filter="url(#green-glow)"
          marker-end="url(#arrow-green)" />

    <!-- RED DOWNWARD CRASHING CHART (RIGHT) -->
    <line x1="1020" y1="400" x2="1920" y2="400" stroke="rgba(255,61,87,0.15)" stroke-width="2" stroke-dasharray="10 10" />
    <line x1="1020" y1="560" x2="1920" y2="560" stroke="rgba(255,61,87,0.15)" stroke-width="2" stroke-dasharray="10 10" />
    <line x1="1020" y1="720" x2="1920" y2="720" stroke="rgba(255,61,87,0.15)" stroke-width="2" stroke-dasharray="10 10" />

    <!-- Red Connecting Indicator Stems -->
    <line x1="1045" y1="280" x2="1045" y2="340" stroke="#ff4d6d" stroke-width="3" stroke-dasharray="4 4" />
    <line x1="1500" y1="450" x2="1500" y2="540" stroke="#ff4d6d" stroke-width="3" stroke-dasharray="4 4" />
    <line x1="1680" y1="590" x2="1680" y2="660" stroke="#ff4d6d" stroke-width="3" stroke-dasharray="4 4" />

    <!-- Red Path -->
    <path d="M 980 270 L 1070 330 L 1170 250 L 1270 430 L 1370 350 L 1470 570 L 1570 450 L 1670 670 L 1750 550 L 1860 760"
          fill="none"
          stroke="#ff3d57"
          stroke-width="14"
          stroke-linecap="round"
          stroke-linejoin="round"
          filter="url(#red-glow)"
          marker-end="url(#arrow-red)" />
  </svg>

  <!-- TORN PAPER DIVIDER SVG -->
  <svg class="torn-divider" viewBox="0 0 48 1080" preserveAspectRatio="none">
    <path d="M 24 0
             L 28 40 L 18 80 L 30 130 L 20 180 L 28 230 L 16 280 L 32 340 L 22 400 L 28 460 L 14 520 L 30 580 L 18 640 L 32 700 L 20 760 L 28 820 L 14 880 L 32 940 L 20 1000 L 28 1050 L 24 1080
             L 36 1080 L 40 1050 L 32 1000 L 44 940 L 26 880 L 40 820 L 32 760 L 44 700 L 30 640 L 42 580 L 26 520 L 40 460 L 34 400 L 44 340 L 28 280 L 40 230 L 32 180 L 42 130 L 30 80 L 40 40 L 36 0 Z"
          fill="#FFFFFF" />
  </svg>

  <!-- LIGHTNING OVERLAY ON RIGHT -->
  <svg class="lightning" viewBox="0 0 800 600">
    <path d="M 540 0 L 470 120 L 510 130 L 420 260 L 460 270 L 370 420 L 410 425 L 330 560"
          stroke="#93c5fd" stroke-width="5" fill="none" opacity="0.9" filter="drop-shadow(0 0 16px #60a5fa)" />
    <path d="M 470 120 L 410 180 L 430 190 L 380 270"
          stroke="#dbeafe" stroke-width="3" fill="none" opacity="0.8" />
    <path d="M 670 30 L 610 130 L 640 140 L 580 270"
          stroke="#93c5fd" stroke-width="3.5" fill="none" opacity="0.7" filter="drop-shadow(0 0 12px #60a5fa)" />
  </svg>

  <!-- TOP BANNER -->
  <div class="top-banner">
    <span>10 MACRO</span><span class="gold-text">BOMBS</span>
  </div>

  <!-- LEFT OVERLAYS -->
  <div class="left-stat-box">
    <div class="left-stat">$94+</div>
    <div class="left-pill">RECORD</div>
  </div>

  <div class="left-bottom-hook">
    <span class="hook-gold">HORMUZ FREEZE:</span>
    <span class="hook-white">ENERGY SHOCK?</span>
  </div>

  <!-- RIGHT OVERLAYS -->
  <div class="right-pills">
    <div class="red-pill pill-1">$40T DEBT</div>
    <div class="red-pill pill-2">$319B RRP</div>
    <div class="red-pill pill-3">10.8% DEFAULT</div>
  </div>

  <div class="right-bottom-hook">
    <span class="hook-white">THE $40T WALL:</span>
    <span class="hook-gold">SHADOW CRASH?</span>
  </div>

</body>
</html>
  `;

  await page.setContent(html, { waitUntil: "networkidle0" });

  const outputPathJpg = "d:/youtube_business_&_finance_channel/video_03_daily_update/thumbnail_ready.jpg";
  const outputPathPng = "d:/youtube_business_&_finance_channel/video_03_daily_update/thumbnail.png";

  await page.screenshot({ path: outputPathJpg, type: "jpeg", quality: 96 });
  await page.screenshot({ path: outputPathPng, type: "png" });

  await browser.close();
  console.log("✅ High-CTR Split-Screen Thumbnail Successfully Re-Rendered!");
}

renderThumbnail().catch(console.error);
