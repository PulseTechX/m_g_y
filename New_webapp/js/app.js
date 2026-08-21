/* ============================================
   app.js
   Main app controller: wires UI, timeline,
   exporter, audio, and templates together.
   ============================================ */

import { TEMPLATES, getTemplate } from './templates/index.js';
import { Timeline } from './engine/timeline.js';
import { exportMP4, exportRecorder, exportPNG, downloadBlob } from './engine/exporter.js';
import { AudioFX } from './engine/audio-fx.js';
import { APP_CONFIG } from './config.js';

const $ = (id) => document.getElementById(id);

/* ---------------- State ---------------- */

const state = {
  templateId: TEMPLATES[0].id,
  props: {},
  settings: {
    width: 1920,
    height: 1080,
    fps: APP_CONFIG.defaultFps,
    duration: APP_CONFIG.defaultDuration,
    showLogo: false
  },
  logoImage: null,
  logoUrl: null,
  exporting: false,
  audioEnabled: true
};

/* ---------------- Canvas ---------------- */

const canvas = $('preview');
const ctx = canvas.getContext('2d', { alpha: false });

/* ---------------- Audio ---------------- */

const fx = new AudioFX();

/* ---------------- Timeline ---------------- */

const timeline = new Timeline({
  onFrame: (t) => {
    if (!state.exporting) drawFrame(t);
  },
  onTick: (t) => {
    if (!state.scrubbing) updateTimelineUI(t);
  }
});

/* ---------------- Template list ---------------- */

function renderTemplateList(filter = '') {
  const list = $('templateList');
  list.innerHTML = '';
  const q = filter.trim().toLowerCase();

  const items = TEMPLATES.filter(t =>
    !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
  );

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'No templates found.';
    list.appendChild(empty);
    return;
  }

  items.forEach(tpl => {
    const card = document.createElement('button');
    card.className = `template-card ${tpl.id === state.templateId ? 'active' : ''}`;
    card.innerHTML = `
      <div class="template-icon">${tpl.icon}</div>
      <div class="template-meta">
        <div class="template-name">${tpl.name}</div>
        <div class="template-category">${tpl.category}</div>
      </div>
    `;
    card.addEventListener('mouseenter', () => fx.hover());
    card.addEventListener('click', () => {
      fx.click();
      selectTemplate(tpl.id);
    });
    list.appendChild(card);
  });
}

/* ---------------- Props form ---------------- */

function buildPropsForm() {
  const tpl = getTemplate(state.templateId);
  const form = $('propsForm');
  form.innerHTML = '';

  tpl.fields.forEach(field => {
    const wrap = document.createElement('div');
    wrap.className = 'field';

    const label = document.createElement('label');
    label.textContent = field.label;
    wrap.appendChild(label);

    let input;
    if (field.type === 'textarea') input = document.createElement('textarea');
    else {
      input = document.createElement('input');
      input.type = field.type;
    }

    if (field.type === 'number') input.step = 'any';
    input.value = state.props[field.key] ?? tpl.defaults[field.key] ?? '';

    input.addEventListener('input', () => {
      if (field.type === 'number') {
        state.props[field.key] = input.value === '' ? '' : Number(input.value);
      } else {
        state.props[field.key] = input.value;
      }
      drawCurrent();
    });

    wrap.appendChild(input);
    form.appendChild(wrap);
  });
}

/* ---------------- Template selection ---------------- */

function selectTemplate(id) {
  const tpl = getTemplate(id);
  state.templateId = tpl.id;
  state.props = { ...tpl.defaults };
  state.settings.duration = tpl.duration;
  timeline.setDuration(tpl.duration);
  timeline.currentTime = 0;
  $('durationInput').value = tpl.duration;
  $('stageTag').textContent = tpl.name;
  renderTemplateList($('templateSearch').value);
  buildPropsForm();
  updateTimelineUI(0);
  drawCurrent();
}

/* ---------------- Draw ---------------- */

function drawFrame(t) {
  const tpl = getTemplate(state.templateId);
  const { width: w, height: h } = state.settings;

  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;

  ctx.clearRect(0, 0, w, h);

  try {
    tpl.draw(ctx, w, h, t, state.settings.duration, state.props, state.settings, state.logoImage);
  } catch (err) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.font = '600 40px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Template render error', w / 2, h / 2);
    console.error(err);
  }
}

function drawCurrent() { drawFrame(timeline.currentTime); }

function updateTimelineUI(t = timeline.currentTime) {
  const duration = state.settings.duration || 1;
  $('timeline').value = String(Math.round((t / duration) * 1000));
  $('timeLabel').textContent = `${t.toFixed(2)} / ${duration.toFixed(2)}s`;
}

/* ---------------- Toast / export UI ---------------- */

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 3400);
}

function setExportUI(visible, text = '', progress = 0, title = 'Rendering video') {
  $('exportOverlay').classList.toggle('show', visible);
  if (text)  $('exportText').textContent  = text;
  if (title) $('exportTitle').textContent = title;
  const p = Math.max(0, Math.min(100, progress));
  $('progressBar').style.width = `${p}%`;
}

/* ---------------- Export ---------------- */

async function exportVideo() {
  if (state.exporting) return;

  const wasPlaying = timeline.playing;
  state.exporting = true;
  timeline.pause();
  $('playBtn').textContent = 'Play';
  fx.start();
  setExportUI(true, 'Preparing export...', 2);

  const { width, height, fps, duration } = state.settings;

  try {
    await document.fonts.ready;
    const blob = await exportMP4({
      canvas,
      drawFrame,
      width, height, fps, duration,
      onProgress: (text, pct) => setExportUI(true, text, pct)
    });
    downloadBlob(blob, `${state.templateId}-${Date.now()}.mp4`);
    fx.done();
    showToast('MP4 exported successfully. No audio track included.');
  } catch (err) {
    console.warn('Offline MP4 export failed, trying fallback...', err);
    try {
      setExportUI(true, 'Switching to browser recorder fallback...', 8);
      const result = await exportRecorder({
        canvas, drawFrame, width, height, fps, duration,
        onProgress: (text, pct) => setExportUI(true, text, pct)
      });
      downloadBlob(result.blob, `${state.templateId}-${Date.now()}.${result.ext}`);
      fx.done();
      showToast('Video exported using fallback format. No audio track included.');
    } catch (fallbackErr) {
      console.error(fallbackErr);
      fx.error();
      showToast('Export failed in this browser. Try Chrome or Edge for best MP4 support.');
    }
  } finally {
    state.exporting = false;
    if (wasPlaying) timeline.play();
    timeline.currentTime = 0;
    $('playBtn').textContent = timeline.playing ? 'Pause' : 'Play';
    setExportUI(false);
    updateTimelineUI();
    drawCurrent();
  }
}

async function snapshotPNG() {
  fx.click();
  try {
    await exportPNG(canvas, `${state.templateId}-${Date.now()}.png`);
    fx.success();
    showToast('PNG snapshot downloaded.');
  } catch (e) {
    fx.error();
    showToast('Could not export snapshot.');
  }
}

/* ---------------- Wire events ---------------- */

$('templateSearch').addEventListener('input', (e) => renderTemplateList(e.target.value));

$('playBtn').addEventListener('click', () => {
  fx.click();
  const playing = timeline.toggle();
  $('playBtn').textContent = playing ? 'Pause' : 'Play';
});

$('timeline').addEventListener('input', () => {
  timeline.setFromSlider(Number($('timeline').value), state.settings.duration);
  updateTimelineUI();
  drawCurrent();
});

$('resolutionSelect').addEventListener('change', (e) => {
  fx.click();
  const [w, h] = e.target.value.split('x').map(Number);
  state.settings.width = w;
  state.settings.height = h;
  drawCurrent();
});

$('durationInput').addEventListener('input', (e) => {
  const v = Math.max(
    APP_CONFIG.minDuration,
    Math.min(APP_CONFIG.maxDuration, Number(e.target.value) || 1)
  );
  state.settings.duration = v;
  timeline.setDuration(v);
  updateTimelineUI();
  drawCurrent();
});

$('fpsSelect').addEventListener('change', (e) => {
  state.settings.fps = Number(e.target.value);
});

$('showLogoInput').addEventListener('change', (e) => {
  state.settings.showLogo = e.target.checked;
  drawCurrent();
});

$('audioFeedbackInput').addEventListener('change', (e) => {
  state.audioEnabled = e.target.checked;
  fx.enable(state.audioEnabled);
});

$('logoInput').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (state.logoUrl) URL.revokeObjectURL(state.logoUrl);
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    state.logoImage = img;
    state.logoUrl = url;
    if (!state.settings.showLogo) {
      state.settings.showLogo = true;
      $('showLogoInput').checked = true;
    }
    drawCurrent();
    fx.success();
    showToast('Logo loaded. It will appear in the top-right corner.');
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    fx.error();
    showToast('Could not load logo image.');
  };
  img.src = url;
});

$('exportBtn').addEventListener('click', exportVideo);
$('snapshotBtn').addEventListener('click', snapshotPNG);

/* ---------------- Boot ---------------- */

$('templateCount').textContent = String(TEMPLATES.length);
renderTemplateList();
selectTemplate(TEMPLATES[0].id);
timeline.start();
