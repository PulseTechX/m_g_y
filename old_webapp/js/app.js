/**
 * MotionForge Application Controller
 */

import { RESOLUTIONS, COLOR_PALETTES, BACKGROUND_THEMES, DEFAULT_SETTINGS } from './config.js';
import { TEMPLATES, CATEGORIES, getTemplateById } from './templates/index.js';
import { TimelineController } from './engine/timeline.js';
import { exportOfflineMP4, exportRecorderFallback, exportPngSnapshot, downloadBlob } from './engine/exporter.js';
import { soundFX } from './engine/audio-fx.js';
import { setFont } from './engine/renderer.js';

// DOM Elements
const $ = (id) => document.getElementById(id);

class MotionForgeApp {
  constructor() {
    this.canvas = $('preview');
    this.ctx = this.canvas.getContext('2d', { alpha: true });

    this.state = {
      templateId: 'kpi-counter',
      category: 'All',
      searchQuery: '',
      props: {},
      settings: { ...DEFAULT_SETTINGS },
      logoImage: null,
      logoUrl: null,
      exporting: false,
      zoomLevel: 1.0
    };

    this.timeline = new TimelineController({
      duration: this.state.settings.duration,
      fps: this.state.settings.fps,
      onFrame: (t) => this.drawFrame(t),
      onTimeUpdate: (t, total) => this.updateTimelineUI(t, total)
    });

    this.init();
  }

  init() {
    this.bindEvents();
    this.renderCategoryChips();
    this.renderTemplateList();
    this.selectTemplate('kpi-counter');
    this.timeline.start();
  }

  selectTemplate(id) {
    const tpl = getTemplateById(id);
    this.state.templateId = tpl.id;
    this.state.props = { ...tpl.defaults };
    this.state.settings.duration = tpl.duration;

    this.timeline.setDuration(tpl.duration);
    this.timeline.seek(0);

    $('durationInput').value = tpl.duration;
    $('stageTagText').textContent = tpl.name;

    this.renderTemplateList();
    this.buildPropsForm();
    this.drawCurrent();
  }

  drawFrame(t) {
    const tpl = getTemplateById(this.state.templateId);
    const { width: w, height: h } = this.state.settings;

    if (this.canvas.width !== w) this.canvas.width = w;
    if (this.canvas.height !== h) this.canvas.height = h;

    this.ctx.clearRect(0, 0, w, h);

    try {
      tpl.draw(
        this.ctx,
        w,
        h,
        t,
        this.state.settings.duration,
        this.state.props,
        this.state.settings,
        this.state.logoImage
      );
    } catch (err) {
      console.error('Render error:', err);
      this.ctx.fillStyle = '#050a14';
      this.ctx.fillRect(0, 0, w, h);
      this.ctx.fillStyle = '#ef4444';
      setFont(this.ctx, 700, 36);
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText('Template Render Error', w / 2, h / 2);
    }
  }

  drawCurrent() {
    this.drawFrame(this.timeline.currentTime);
  }

  updateTimelineUI(currentTime, duration) {
    const frac = (currentTime / (duration || 1)) * 1000;
    $('timeline').value = String(Math.round(frac));
    $('timeLabel').textContent = this.timeline.formatTimecode(currentTime, duration);
  }

  renderCategoryChips() {
    const container = $('categoryChips');
    container.innerHTML = '';

    CATEGORIES.forEach(cat => {
      const chip = document.createElement('button');
      chip.className = `chip ${this.state.category === cat ? 'active' : ''}`;
      chip.textContent = cat;
      chip.addEventListener('click', () => {
        this.state.category = cat;
        this.renderCategoryChips();
        this.renderTemplateList();
      });
      container.appendChild(chip);
    });
  }

  renderTemplateList() {
    const list = $('templateList');
    list.innerHTML = '';
    const q = this.state.searchQuery.trim().toLowerCase();

    const items = TEMPLATES.filter(t => {
      const matchCat = this.state.category === 'All' || t.category === this.state.category;
      const matchSearch = !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No matching templates found.';
      list.appendChild(empty);
      return;
    }

    items.forEach(tpl => {
      const card = document.createElement('button');
      card.className = `template-card ${tpl.id === this.state.templateId ? 'active' : ''}`;
      card.innerHTML = `
        <div class="template-icon">${tpl.icon}</div>
        <div class="template-meta">
          <div class="template-name">${tpl.name}</div>
          <div class="template-category">
            <span>${tpl.category}</span>
            <span class="template-duration-badge">${tpl.duration}s</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => this.selectTemplate(tpl.id));
      list.appendChild(card);
    });
  }

  buildPropsForm() {
    const tpl = getTemplateById(this.state.templateId);
    const form = $('propsForm');
    form.innerHTML = '';

    tpl.fields.forEach(field => {
      const wrap = document.createElement('div');
      wrap.className = 'field';

      const label = document.createElement('label');
      label.textContent = field.label;
      wrap.appendChild(label);

      let input;
      if (field.type === 'textarea') {
        input = document.createElement('textarea');
        input.value = this.state.props[field.key] ?? '';
        input.addEventListener('input', () => {
          this.state.props[field.key] = input.value;
          this.drawCurrent();
        });
        wrap.appendChild(input);
      } else if (field.type === 'color') {
        const pickerWrap = document.createElement('div');
        pickerWrap.className = 'color-picker-wrap';

        input = document.createElement('input');
        input.type = 'color';
        input.value = this.state.props[field.key] || '#38bdf8';

        input.addEventListener('input', () => {
          this.state.props[field.key] = input.value;
          this.drawCurrent();
        });
        pickerWrap.appendChild(input);

        // Color palette quick dots
        const presetsWrap = document.createElement('div');
        presetsWrap.className = 'color-presets';
        COLOR_PALETTES.forEach(pal => {
          const dot = document.createElement('div');
          dot.className = 'color-dot';
          dot.style.backgroundColor = pal.accent;
          dot.title = pal.name;
          dot.addEventListener('click', () => {
            input.value = pal.accent;
            this.state.props[field.key] = pal.accent;
            this.drawCurrent();
          });
          presetsWrap.appendChild(dot);
        });

        pickerWrap.appendChild(presetsWrap);
        wrap.appendChild(pickerWrap);
      } else {
        input = document.createElement('input');
        input.type = field.type;
        if (field.type === 'number') input.step = 'any';
        input.value = this.state.props[field.key] ?? '';

        input.addEventListener('input', () => {
          this.state.props[field.key] = field.type === 'number'
            ? (input.value === '' ? '' : Number(input.value))
            : input.value;
          this.drawCurrent();
        });
        wrap.appendChild(input);
      }

      form.appendChild(wrap);
    });
  }

  showToast(message, type = 'info') {
    const toast = $('toast');
    toast.textContent = message;
    toast.className = `show ${type}`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.className = '';
    }, 3500);
  }

  setExportUI(visible, text = '', progress = 0) {
    $('exportOverlay').classList.toggle('show', visible);
    if (text) $('exportText').textContent = text;
    $('progressBar').style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  async exportVideo() {
    if (this.state.exporting) return;

    const wasPlaying = this.timeline.playing;
    this.state.exporting = true;
    this.timeline.pause();
    $('playBtn').innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Play`;

    this.setExportUI(true, 'Initializing hardware video encoder...', 2);

    try {
      await document.fonts.ready;
      await exportOfflineMP4({
        canvas: this.canvas,
        drawFrame: (t) => this.drawFrame(t),
        width: this.state.settings.width,
        height: this.state.settings.height,
        fps: this.state.settings.fps,
        duration: this.state.settings.duration,
        templateId: this.state.templateId,
        onProgress: (pct, msg) => this.setExportUI(true, msg, pct)
      });
      soundFX.playChime(660, 0.2);
      this.showToast('MP4 video exported successfully!', 'good');
    } catch (err) {
      console.warn('Offline MP4 encoder failed, falling back to MediaRecorder...', err);
      try {
        this.setExportUI(true, 'Rendering via real-time video recorder fallback...', 8);
        await exportRecorderFallback({
          canvas: this.canvas,
          drawFrame: (t) => this.drawFrame(t),
          width: this.state.settings.width,
          height: this.state.settings.height,
          fps: this.state.settings.fps,
          duration: this.state.settings.duration,
          templateId: this.state.templateId,
          onProgress: (pct, msg) => this.setExportUI(true, msg, pct)
        });
        soundFX.playChime(660, 0.2);
        this.showToast('Video exported successfully using browser fallback.', 'good');
      } catch (fallbackErr) {
        console.error('All export pipelines failed:', fallbackErr);
        this.showToast('Export failed. Please use Chrome/Edge for best MP4 support.', 'danger');
      }
    } finally {
      this.state.exporting = false;
      this.setExportUI(false);
      if (wasPlaying) {
        this.timeline.play();
        $('playBtn').innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg> Pause`;
      }
      this.drawCurrent();
    }
  }

  saveProject() {
    const data = {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      templateId: this.state.templateId,
      props: this.state.props,
      settings: this.state.settings
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    downloadBlob(blob, `motionforge-project-${this.state.templateId}.json`);
    this.showToast('Project saved as JSON!', 'good');
  }

  loadProject(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.templateId) {
          const tpl = getTemplateById(data.templateId);
          this.state.templateId = tpl.id;
          this.state.props = data.props || { ...tpl.defaults };
          if (data.settings) {
            this.state.settings = { ...this.state.settings, ...data.settings };
          }
          this.timeline.setDuration(this.state.settings.duration);
          $('stageTagText').textContent = tpl.name;
          $('durationInput').value = this.state.settings.duration;
          this.renderTemplateList();
          this.buildPropsForm();
          this.drawCurrent();
          this.showToast('Project loaded successfully!', 'good');
        }
      } catch (err) {
        this.showToast('Invalid project JSON file.', 'danger');
      }
    };
    reader.readAsText(file);
  }

  bindEvents() {
    // Template search
    $('templateSearch').addEventListener('input', (e) => {
      this.state.searchQuery = e.target.value;
      this.renderTemplateList();
    });

    // Playback Controls
    $('playBtn').addEventListener('click', () => {
      const isPlaying = this.timeline.togglePlay();
      $('playBtn').innerHTML = isPlaying
        ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg> Pause`
        : `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Play`;
      soundFX.playPop(isPlaying ? 800 : 500, 0.08);
    });

    $('stepBackBtn').addEventListener('click', () => this.timeline.stepFrame(-1));
    $('stepForwardBtn').addEventListener('click', () => this.timeline.stepFrame(1));
    $('restartBtn').addEventListener('click', () => {
      this.timeline.seek(0);
      soundFX.playPop(750, 0.08);
    });

    $('loopToggleBtn').addEventListener('click', () => {
      this.timeline.loop = !this.timeline.loop;
      $('loopToggleBtn').classList.toggle('active', this.timeline.loop);
      this.showToast(this.timeline.loop ? 'Looping enabled' : 'Looping disabled');
    });

    // Timeline range scrub
    $('timeline').addEventListener('input', (e) => {
      this.timeline.scrubbing = true;
      const targetTime = (e.target.value / 1000) * this.state.settings.duration;
      this.timeline.seek(targetTime);

      clearTimeout(this._scrubTimer);
      this._scrubTimer = setTimeout(() => {
        this.timeline.scrubbing = false;
      }, 500);
    });

    // Resolution Select
    $('resolutionSelect').addEventListener('change', (e) => {
      const res = RESOLUTIONS[e.target.value];
      if (res) {
        this.state.settings.width = res.width;
        this.state.settings.height = res.height;
        this.drawCurrent();
      }
    });

    // Background Theme Select
    $('themeSelect').addEventListener('change', (e) => {
      this.state.settings.theme = e.target.value;
      $('canvasWrap').classList.toggle('checkerboard', e.target.value === 'transparent');
      this.drawCurrent();
    });

    // Duration Input
    $('durationInput').addEventListener('input', (e) => {
      const v = Math.min(30, Math.max(1, Number(e.target.value) || 1));
      this.state.settings.duration = v;
      this.timeline.setDuration(v);
      this.drawCurrent();
    });

    // FPS Select
    $('fpsSelect').addEventListener('change', (e) => {
      this.state.settings.fps = Number(e.target.value);
      this.timeline.fps = this.state.settings.fps;
    });

    // Safe Guides Checkbox
    $('showGuidesInput').addEventListener('change', (e) => {
      this.state.settings.showSafeGuides = e.target.checked;
      this.drawCurrent();
    });

    // Audio FX Checkbox
    $('enableAudioFXInput').addEventListener('change', (e) => {
      soundFX.enabled = e.target.checked;
      this.state.settings.enableAudioFX = e.target.checked;
    });

    // Watermark Logo Controls
    $('showLogoInput').addEventListener('change', (e) => {
      this.state.settings.showLogo = e.target.checked;
      this.drawCurrent();
    });

    $('logoPosSelect').addEventListener('change', (e) => {
      this.state.settings.logoPosition = e.target.value;
      this.drawCurrent();
    });

    $('logoOpacityRange').addEventListener('input', (e) => {
      this.state.settings.logoOpacity = Number(e.target.value);
      this.drawCurrent();
    });

    $('logoInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (this.state.logoUrl) URL.revokeObjectURL(this.state.logoUrl);
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        this.state.logoImage = img;
        this.state.logoUrl = url;
        this.state.settings.showLogo = true;
        $('showLogoInput').checked = true;
        this.drawCurrent();
        this.showToast('Brand logo loaded successfully!', 'good');
      };
      img.src = url;
    });

    // Snapshot & Video Export
    $('snapshotBtn').addEventListener('click', () => {
      exportPngSnapshot(this.canvas, this.state.templateId);
      soundFX.playPop(900, 0.1);
      this.showToast('High-resolution PNG frame captured!', 'good');
    });

    $('exportBtn').addEventListener('click', () => this.exportVideo());

    // Project Save & Load
    $('saveProjectBtn').addEventListener('click', () => this.saveProject());
    $('loadProjectInput').addEventListener('change', (e) => {
      this.loadProject(e.target.files?.[0]);
    });

    // Shortcuts Modal
    $('shortcutsBtn').addEventListener('click', () => {
      $('shortcutsModal').classList.add('show');
    });
    $('closeShortcutsBtn').addEventListener('click', () => {
      $('shortcutsModal').classList.remove('show');
    });
    $('shortcutsModal').addEventListener('click', (e) => {
      if (e.target === $('shortcutsModal')) {
        $('shortcutsModal').classList.remove('show');
      }
    });

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (['input', 'textarea', 'select'].includes(document.activeElement.tagName.toLowerCase())) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        $('playBtn').click();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        this.timeline.stepFrame(-1);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        this.timeline.stepFrame(1);
      } else if (e.code === 'Home') {
        e.preventDefault();
        this.timeline.seek(0);
      } else if (e.code === 'End') {
        e.preventDefault();
        this.timeline.seek(this.state.settings.duration);
      } else if (e.key === '?') {
        $('shortcutsModal').classList.toggle('show');
      }
    });
  }
}

// Start application upon DOM load
document.addEventListener('DOMContentLoaded', () => {
  window.app = new MotionForgeApp();
});
