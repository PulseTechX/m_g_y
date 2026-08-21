/**
 * MotionForge Video & Snapshot Exporter
 * Offline H.264 WebCodecs MP4 Muxing, MediaRecorder Fallback, and PNG snapshot export.
 */

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export function exportPngSnapshot(canvas, templateId = 'motionforge') {
  canvas.toBlob((blob) => {
    if (blob) {
      downloadBlob(blob, `${templateId}-snapshot-${Date.now()}.png`);
    }
  }, 'image/png');
}

async function getSupportedEncoderConfig(width, height, fps, bitrate) {
  const codecs = ['avc1.420028', 'avc1.4d0028', 'avc1.640028', 'avc1.42E01E'];
  for (const codec of codecs) {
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
    } catch (e) {}
  }
  return null;
}

export async function exportOfflineMP4({
  canvas,
  drawFrame,
  width,
  height,
  fps,
  duration,
  templateId,
  onProgress
}) {
  if (!('VideoEncoder' in window)) {
    throw new Error('WebCodecs VideoEncoder is not supported in this browser.');
  }

  // Load MP4 Muxer dynamically from reliable ESM CDN
  let mod;
  try {
    mod = await import('https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/+esm');
  } catch (err) {
    mod = await import('https://unpkg.com/mp4-muxer@5.1.3/build/mp4-muxer.mjs');
  }

  const Muxer = mod.Muxer || mod.default?.Muxer;
  const ArrayBufferTarget = mod.ArrayBufferTarget || mod.default?.ArrayBufferTarget;
  if (!Muxer || !ArrayBufferTarget) {
    throw new Error('MP4 Muxer library failed to load.');
  }

  const totalFrames = Math.max(1, Math.round(duration * fps));
  const bitrate = Math.min(24_000_000, Math.round(width * height * fps * 0.12));
  const config = await getSupportedEncoderConfig(width, height, fps, bitrate);

  if (!config) {
    throw new Error('No compatible H.264 WebCodecs encoder profile found.');
  }

  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: {
      codec: 'avc',
      width,
      height
    },
    fastStart: 'in-memory'
  });

  let encoderError = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (e) => {
      encoderError = e;
      console.error('VideoEncoder error:', e);
    }
  });

  await encoder.configure(config);

  const startTime = performance.now();

  for (let i = 0; i < totalFrames; i++) {
    if (encoderError) throw encoderError;

    const t = i / fps;
    drawFrame(t);

    const frame = new VideoFrame(canvas, {
      timestamp: Math.round(t * 1_000_000),
      duration: Math.round(1_000_000 / fps)
    });

    encoder.encode(frame, { keyFrame: i % (fps * 2) === 0 });
    frame.close();

    // Prevent encoder queue from backing up memory
    while (encoder.encodeQueueSize > 6) {
      await new Promise(r => setTimeout(r, 2));
    }

    const pct = ((i + 1) / totalFrames) * 100;
    const elapsed = (performance.now() - startTime) / 1000;
    const estTotal = elapsed / (pct / 100);
    const remaining = Math.max(0, estTotal - elapsed).toFixed(1);

    if (onProgress) {
      onProgress(pct, `Encoding frame ${i + 1} / ${totalFrames} (${remaining}s remaining)`);
    }

    await new Promise(r => setTimeout(r, 0));
  }

  await encoder.flush();
  if (encoderError) throw encoderError;

  muxer.finalize();
  const buffer = muxer.target.buffer;
  const filename = `${templateId}-${width}x${height}-${Date.now()}.mp4`;
  downloadBlob(new Blob([buffer], { type: 'video/mp4' }), filename);
}

export async function exportRecorderFallback({
  canvas,
  drawFrame,
  width,
  height,
  fps,
  duration,
  templateId,
  onProgress
}) {
  if (!('MediaRecorder' in window) || !canvas.captureStream) {
    throw new Error('MediaRecorder video capture is not supported.');
  }

  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  drawFrame(0);
  const stream = canvas.captureStream(fps);

  const candidates = [
    'video/mp4;codecs="avc1.42E01E"',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm'
  ];
  const mimeType = candidates.find(t => MediaRecorder.isTypeSupported(t));
  if (!mimeType) throw new Error('No supported video recording MIME type.');

  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: Math.min(20_000_000, Math.round(width * height * fps * 0.12))
  });

  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const stopped = new Promise((resolve, reject) => {
    recorder.onstop = resolve;
    recorder.onerror = reject;
  });

  recorder.start(100);
  const startTime = performance.now();

  await new Promise((resolve) => {
    function tick() {
      const elapsed = (performance.now() - startTime) / 1000;
      const t = Math.min(elapsed, duration);
      drawFrame(t);

      const pct = (t / duration) * 100;
      if (onProgress) {
        onProgress(pct, `Recording silent video... ${t.toFixed(1)}s / ${duration.toFixed(1)}s`);
      }

      if (elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => recorder.stop(), 100);
        resolve();
      }
    }
    tick();
  });

  await stopped;
  const type = recorder.mimeType || mimeType;
  const ext = type.includes('mp4') ? 'mp4' : 'webm';
  downloadBlob(new Blob(chunks, { type }), `${templateId}-${width}x${height}-${Date.now()}.${ext}`);
}
