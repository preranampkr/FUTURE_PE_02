// Renders episodes from docs/data/episodes.js to 9:16 MP4 (720x1280, 15 fps) with an 8-bit soundtrack.
// Frames: Playwright seeks docs/watch.html?render=1 frame by frame (deterministic).
// Audio: synthesized here (same sounds as the browser player) + a soft chiptune bed.
// Usage: node tools/render_animatics.js ai-1 intern-1 ...   (needs Playwright + ffmpeg)
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const {EPISODES} = require(path.join(__dirname, '../docs/data/episodes.js'));
const FPS = 15, SR = 44100, ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs/media');
const TMP = process.env.TMPDIR_RENDER || '/tmp/flurry_render';

/* ---------- tiny synth ---------- */
function synthTrack(ep) {
  const dur = ep.b.reduce((a, b) => a + b[0], 0), N = Math.ceil(dur * SR), buf = new Float32Array(N);
  const sq = (f, t) => (Math.sin(2 * Math.PI * f * t) >= 0 ? 1 : -1);
  const tri = (f, t) => 2 * Math.abs(2 * ((t * f) % 1) - 1) - 1;
  const saw = (f, t) => 2 * ((t * f) % 1) - 1;
  function tone(at, f, d, wave = sq, v = .12, f2) {
    const s0 = Math.floor(at * SR), n = Math.floor(d * SR);
    for (let i = 0; i < n && s0 + i < N; i++) {
      const t = i / SR, ff = f2 ? f + (f2 - f) * (i / n) : f, env = Math.exp(-4 * i / n);
      buf[s0 + i] += wave(ff, t) * v * env;
    }
  }
  function noise(at, d, v = .1) {
    const s0 = Math.floor(at * SR), n = Math.floor(d * SR); let prev = 0;
    for (let i = 0; i < n && s0 + i < N; i++) { const r = Math.random() * 2 - 1, hp = r - prev; prev = r; buf[s0 + i] += hp * v * (1 - i / n); }
  }
  const SFX = {
    blip: a => tone(a, 660, .08), tick: a => { tone(a, 1200, .03, sq, .08); tone(a + .25, 1200, .03, sq, .08); },
    ding: a => { tone(a, 988, .12); tone(a + .1, 1319, .18); }, sad: a => { tone(a, 392, .18); tone(a + .18, 330, .18); tone(a + .36, 262, .35); },
    sizzle: a => noise(a, .9, .12), swipe: a => noise(a, .18, .1), whoosh: a => tone(a, 200, .25, saw, .07, 900),
    sparkle: a => [1568, 2093, 2637].forEach((f, i) => tone(a + i * .07, f, .07, sq, .07)),
    match: a => [523, 659, 784, 1047].forEach((f, i) => tone(a + i * .09, f, .12)),
    jingle: a => [784, 659, 784, 988, 1047].forEach((f, i) => tone(a + i * .12, f, .13, tri, .16)),
    zz: a => { tone(a, 180, .3, tri, .1); tone(a + .5, 160, .3, tri, .1); }
  };
  // soft bed: bass arpeggio per series
  const KEYS = {ai: [131, 165, 196, 165], intern: [147, 185, 220, 185], speed: [165, 196, 247, 196], doc: [110, 131, 165, 131], match: [175, 220, 262, 220]};
  const k = KEYS[ep.s] || KEYS.ai, bpm = ep.s === 'doc' ? 70 : ep.s === 'speed' ? 140 : 100, step = 60 / bpm / 2;
  for (let t = 0, i = 0; t < dur - .3; t += step, i++) tone(t, k[i % 4], step * .9, tri, .035);
  let at = 0; ep.b.forEach(b => { const fx = (b[5] || {}).sfx; if (fx && SFX[fx]) SFX[fx](at + .05); at += b[0]; });
  // fade out + clip
  for (let i = 0; i < N; i++) { const f = Math.min(1, (N - i) / (SR * .4)); buf[i] = Math.max(-1, Math.min(1, buf[i] * f)); }
  const data = Buffer.alloc(44 + N * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + N * 2, 4); data.write('WAVEfmt ', 8); data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22);
  data.writeUInt32LE(SR, 24); data.writeUInt32LE(SR * 2, 28); data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(N * 2, 40);
  for (let i = 0; i < N; i++) data.writeInt16LE(Math.round(buf[i] * 32767), 44 + i * 2);
  return {data, dur};
}

(async () => {
  const ids = process.argv.slice(2); if (!ids.length) { console.log('usage: node tools/render_animatics.js ai-1 intern-1 …'); return; }
  fs.mkdirSync(OUT, {recursive: true});
  const browser = await chromium.launch();
  const page = await browser.newPage({viewport: {width: 360, height: 640}, deviceScaleFactor: 2});
  for (const id of ids) {
    const [s, n] = id.split('-'); const ep = EPISODES.find(e => e.s === s && e.n == n); if (!ep) { console.log('no episode', id); continue; }
    const dir = path.join(TMP, id); fs.rmSync(dir, {recursive: true, force: true}); fs.mkdirSync(dir, {recursive: true});
    await page.goto('file://' + path.join(ROOT, 'docs/watch.html') + '?render=1&ep=' + id, {waitUntil: 'networkidle'});
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    const dur = await page.evaluate(() => ANIM.dur), frames = Math.floor(dur * FPS);
    for (let f = 0; f < frames; f++) {
      await page.evaluate(t => ANIM.seek(t), f / FPS);
      await page.screenshot({path: path.join(dir, String(f).padStart(4, '0') + '.png')});
    }
    const {data} = synthTrack(ep); fs.writeFileSync(path.join(dir, 'audio.wav'), data);
    const out = path.join(OUT, id + '.mp4');
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(dir, '%04d.png'), '-i', path.join(dir, 'audio.wav'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'medium', '-r', '30', '-af', 'volume=9dB,alimiter=limit=0.95', '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', out]);
    // poster frame for <video>
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', path.join(dir, String(Math.min(frames - 1, Math.floor(FPS * 1.2))).padStart(4, '0') + '.png'), '-vf', 'scale=360:-1', path.join(OUT, id + '.jpg')]);
    console.log(id, frames, 'frames', (fs.statSync(out).size / 1e6).toFixed(2) + ' MB');
    fs.rmSync(dir, {recursive: true, force: true});
  }
  await browser.close();
})();
