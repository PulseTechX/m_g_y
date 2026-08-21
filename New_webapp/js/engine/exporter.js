/* ============================================
   exporter.js
   WebCodecs MP4 muxer + MediaRecorder fallback
   and PNG snapshot export.
   No audio tracks are ever emitted.
   ============================================ */

import { APP_CONFIG, H264_CODECS, FALLBACK_MIME_TYPES } from '../config.js';

/**
 * Render frames to a silent MP4 via WebCodecs + mp4-muxer.
 * @param {object} opts
 * @param {HTMLCanvasElement} opts.canvas
 * @param {function(number):void} opts.drawFrame  t => draw one frame
 * @param {number} opts.width
 * @param {number} opts.height
 * @param {number} opts.fps
 * @param {number} opts.duration
 * @param {function(string, number):void} opts.onProgress  (text, percent 0..100)
 */
export async function exportMP4({ canvas, drawFrame, width, height, fps, duration, onProgress }) {
  if (typeof window === 'undefined' || !('VideoEncoder' in window)) {
    throw new Error('WebCodecs not supported');
  }

  const mod = await import('https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/+esm');
  const Muxer = mod.Muxer || mod.default?.Muxer;
  const ArrayBufferTarget = mod.ArrayBufferTarget || mod.default?.ArrayBufferTarget;
  if (!Muxer || !ArrayBufferTarget) throw new Error('MP4 muxer unavailable');

  const totalFrames = Math.max(1, Math.round(duration * fps));
  const bitrate = Math.min(
    APP_CONFIG.maxBitsPerSecond,
    Math.round(width * height * fps * APP_CONFIG.bitrateFactor)
  );

  const config = await pickSupportedEncoderConfig(width, height, fps, bitrate);
  if (!config) throw new Error('No supported H.264 encoder config');

  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: { codec: 'avc', width, height },
    fastStart: 'in-memory'
  });

  let encoderError = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error:  (e) => { encoderError = e; console.error(e); }
  });

  await encoder.configure(config);

  for (let i = 0; i < totalFrames; i++) {
    if (encoderError) throw encoderError;

    const t = i / fps;
    drawFrame(t);

    const frame = new VideoFrame(canvas, {
      timestamp: Math.round(t * 1_000_000),
      duration:  Math.round(1_000_000 / fps)
    });

    encoder.encode(frame);
    frame.close();

    while (encoder.encodeQueueSize > 4) {
      await new Promise(r => setTimeout(r, 2));
    }

    onProgress?.(`Rendering frame ${i + 1} of ${totalFrames}...`, ((i + 1) / totalFrames) * 100);
    await new Promise(r => setTimeout(r, 0));
  }

  await encoder.flush();
  if (encoderError) throw encoderError;

  muxer.finalize();
  const buffer = muxer.target.buffer;
  return new Blob([buffer], { type: 'video/mp4' });
}

async function pickSupportedEncoderConfig(width, height, fps, bitrate) {
  for (const codec of H264_CODECS) {
    const config = {
      codec,
      width,
      height,
      bitrate,
      framerate: fps,
      avc: { format: 'avc' }
    };
    try {
      const support = await VideoEncoder.isConfigSupported(config);
      if (support.supported) return config;
    } catch (_) {}
  }
  return null;
}

/**
 * Fallback: record a real-time capture of the canvas.
 */
export async function exportRecorder({ canvas, drawFrame, width, height, fps, duration, onProgress }) {
  if (!('MediaRecorder' in window)) throw new Error('MediaRecorder not supported');
  if (!canvas.captureStream) throw new Error('Canvas captureStream not supported');

  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  drawFrame(0);

  const stream = canvas.captureStream(fps);
  const mimeType = FALLBACK_MIME_TYPES.find(t => MediaRecorder.isTypeSupported(t));
  if (!mimeType) throw new Error('No supported recording mime type');

  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: Math.min(
      APP_CONFIG.maxBitsPerSecond,
      Math.round(width * height * fps * APP_CONFIG.bitrateFactor)
    )
  });

  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };

  const stopped = new Promise((resolve, reject) => {
    recorder.onstop  = resolve;
    recorder.onerror = reject;
  });

  recorder.start(200);
  const startTime = performance.now();

  await new Promise((resolve) => {
    function tick() {
      const elapsed = (performance.now() - startTime) / 1000;
      const t = Math.min(elapsed, duration);
      drawFrame(t);
      onProgress?.(
        `Recording silent video... ${t.toFixed(1)}s / ${duration.toFixed(1)}s`,
        (t / duration) * 100
      );
      if (elapsed < duration) requestAnimationFrame(tick);
      else { setTimeout(() => recorder.stop(), 120); resolve(); }
    }
    tick();
  });

  await stopped;
  const type = recorder.mimeType || mimeType;
  return { blob: new Blob(chunks, { type }), ext: type.includes('mp4') ? 'mp4' : 'webm' };
}

/**
 * Export the current canvas as a PNG snapshot.
 */
export function exportPNG(canvas, filename = 'snapshot.png') {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error('toBlob returned null'));
      downloadBlob(blob, filename);
      resolve(blob);
    }, 'image/png');
  });
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
