#!/usr/bin/env node
/* ============================================
   render-cli.js
   MotionForge Studio Headless Render Engine
   Renders 16:9 1080p MP4 videos & PNG snapshots
   directly from the command line for Antigravity & AI.
   ============================================ */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Standard Chrome/Edge executable search paths on Windows & others
const BROWSER_PATHS = [
  process.env.CHROME_PATH,
  process.env.CHROME_BIN,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

function findBrowserPath() {
  for (const p of BROWSER_PATHS) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error(
    'No Chrome or Edge browser executable found on system. Set CHROME_PATH environment variable.'
  );
}

function parseArgs(args) {
  const result = {
    template: 'global-markets-grid',
    params: {},
    output: null,
    format: 'mp4',
    width: 1920,   // Standard 16:9
    height: 1080,  // Standard 16:9
    fps: 60,
    duration: null,
    port: 5173,
    list: false,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--list' || arg === '-l') {
      result.list = true;
    } else if (arg === '--help' || arg === '-h') {
      result.help = true;
    } else if (arg === '--template' || arg === '-t') {
      result.template = args[++i];
    } else if (arg === '--params' || arg === '-p') {
      const raw = args[++i];
      try {
        if (raw.startsWith('{')) {
          result.params = JSON.parse(raw);
        } else if (fs.existsSync(raw)) {
          result.params = JSON.parse(fs.readFileSync(raw, 'utf8'));
        }
      } catch (err) {
        console.error('Warning: Failed to parse --params as JSON:', err.message);
      }
    } else if (arg === '--output' || arg === '-o') {
      result.output = args[++i];
    } else if (arg === '--format' || arg === '-f') {
      result.format = args[++i].toLowerCase();
    } else if (arg === '--fps') {
      result.fps = parseInt(args[++i], 10) || 60;
    } else if (arg === '--duration' || arg === '-d') {
      result.duration = parseFloat(args[++i]) || null;
    } else if (arg === '--width' || arg === '-w') {
      result.width = parseInt(args[++i], 10) || 1920;
    } else if (arg === '--height' || arg === '-h') {
      result.height = parseInt(args[++i], 10) || 1080;
    } else if (arg === '--port') {
      result.port = parseInt(args[++i], 10) || 5173;
    }
  }

  // Ensure default output name
  if (!result.output) {
    const ext = result.format === 'png' ? 'png' : 'mp4';
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    result.output = path.join(__dirname, 'exports', `${result.template}_${timestamp}.${ext}`);
  }

  return result;
}

function printHelp() {
  console.log(`
🎬 MotionForge Headless Render CLI (16:9 Focused)
==================================================
Usage:
  node render-cli.js [options]

Options:
  -t, --template <id>     Template ID (e.g. global-markets-grid, fed-rate-gauge)
  -p, --params <json>     JSON string or path to JSON file with template props
  -o, --output <path>     Target output path (e.g. exports/my-graphic.mp4)
  -f, --format <mp4|png>  Render format (default: mp4)
  -d, --duration <sec>    Override animation duration (default: template duration)
  --fps <number>          Video framerate (default: 60)
  -w, --width <pixels>    Resolution width (default: 1920 for 16:9)
  -h, --height <pixels>   Resolution height (default: 1080 for 16:9)
  -l, --list              List all registered templates & their fields
  --help                  Show this help text

Examples:
  # Render a 1080p 16:9 MP4 video for YouTube
  node render-cli.js -t fed-rate-gauge -p '{"currentRate":5.5,"accent":"#ef4444"}' -o exports/fed.mp4

  # Render a 1080p 16:9 PNG snapshot
  node render-cli.js -t top-movers -f png -o exports/movers.png
`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  const browserPath = findBrowserPath();
  const url = `http://127.0.0.1:${opts.port}/runner.html`;

  console.log(`🚀 Launching MotionForge Render Engine (Browser: ${path.basename(browserPath)})`);
  console.log(`📐 Aspect Ratio: 16:9 (${opts.width}x${opts.height} @ ${opts.fps}fps)`);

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
      `--window-size=${opts.width},${opts.height}`
    ]
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: opts.width, height: opts.height });

    // Expose console logs
    page.on('console', msg => {
      const txt = msg.text();
      if (!txt.includes('[vite]') && !txt.includes('downloadable font')) {
        // console.log(`[Browser] ${txt}`);
      }
    });

    // Expose progress handler
    await page.exposeFunction('__onProgress', (text, pct) => {
      process.stdout.write(`\r⏳ Rendering: ${Math.round(pct)}% — ${text}         `);
    });

    console.log(`🌐 Connecting to studio runner at ${url}...`);
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

    await page.waitForFunction('window.__MOTIONFORGE_READY__ === true', { timeout: 10000 });

    if (opts.list) {
      const list = await page.evaluate(() => window.__TEMPLATES_LIST__);
      console.log(`\n📋 Registered Templates (${list.length} total):\n`);
      list.forEach((t, i) => {
        console.log(`${String(i + 1).padStart(2, ' ')}. [${t.category}] ${t.name} (id: "${t.id}") — ${t.duration}s`);
      });
      await browser.close();
      return;
    }

    console.log(`🎨 Rendering template "${opts.template}" to ${opts.format.toUpperCase()}...`);

    const result = await page.evaluate(async (options) => {
      return await window.renderMotionGraphic(options);
    }, {
      templateId: opts.template,
      props: opts.params,
      width: opts.width,
      height: opts.height,
      fps: opts.fps,
      duration: opts.duration,
      format: opts.format
    });

    // Ensure output directory exists
    const outDir = path.dirname(path.resolve(opts.output));
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    // Write file to disk
    const buffer = Buffer.from(result.dataBase64, 'base64');
    fs.writeFileSync(opts.output, buffer);

    const sizeMB = (buffer.length / (1024 * 1024)).toFixed(2);
    console.log(`\n✅ Render complete! Saved to: ${opts.output} (${sizeMB} MB, 16:9 ${opts.width}x${opts.height})`);

  } catch (err) {
    console.error('\n❌ Render error:', err.message);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main();
