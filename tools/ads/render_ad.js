// Renders docs/ads/<name>.html to an MP4 (1080x1920, 30 fps) and muxes the audio mix.
// Usage: node tools/ads/render_ad.js free-tea <mix.wav> <out.mp4>
const {chromium} = require('playwright'); const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const [name, mix, out] = process.argv.slice(2); const ROOT = path.join(__dirname, '../..');
const TMP = path.join(process.env.TMPDIR_RENDER || '/tmp/ad_render', name); fs.rmSync(TMP, {recursive: true, force: true}); fs.mkdirSync(TMP, {recursive: true});
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1080, height: 1920}});
  await p.goto('file://' + path.join(ROOT, `docs/ads/${name}.html`) + '?render=1', {waitUntil: 'networkidle'}); await p.waitForFunction(() => window.READY);
  const {dur, fps} = await p.evaluate(() => ({dur: AD.dur, fps: AD.fps})); const n = Math.ceil(dur * fps);
  for (let f = 0; f < n; f++) {
    const url = await p.evaluate(t => { renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', .92); }, f / fps);
    fs.writeFileSync(path.join(TMP, String(f).padStart(5, '0') + '.jpg'), Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(TMP, '%05d.jpg'), '-i', mix, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20',
    '-c:a', 'aac', '-b:a', '160k', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-shortest', '-movflags', '+faststart', out]);
  console.log('wrote', out, n, 'frames');
})();
