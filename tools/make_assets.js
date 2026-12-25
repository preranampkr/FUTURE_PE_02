// Generates the filming asset pack into docs/assets/:
//  overlays/*.png  1080x1920 transparent PNGs, placed where they go on screen (drop on top in CapCut)
//  endcards/*.png  1080x1920 end cards, one per series
//  flurry-cutout.pdf  printable A4 Flurry mascot + INTERN badge
// Usage: node tools/make_assets.js
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'docs/assets');
const {SERIES_META, EPISODES} = require(path.join(ROOT, 'docs/data/episodes.js'));
const PIXEL = fs.readFileSync(path.join(ROOT, 'docs/pixel.js'), 'utf8');

const BASE = `<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{background:transparent;-webkit-font-smoothing:none}
.f{position:relative;width:360px;height:640px;overflow:hidden;font-family:"Press Start 2P",monospace;color:#2e1d3a}
.ban{position:absolute;left:16px;right:16px;text-align:center;font-size:14px;line-height:1.55;background:#fff;padding:10px 8px;box-shadow:0 0 0 3px #2e1d3a,4px 4px 0 3px rgba(0,0,0,.25)}
.stamp{position:absolute;left:0;right:0;text-align:center;font-size:40px;color:#ffe066;text-shadow:5px 5px 0 #e0477f,-2px -2px 0 #2e1d3a;transform:rotate(-8deg)}
.lb{position:absolute;left:0;right:0;height:64px;background:#000}
.spr svg{width:100%;height:auto;display:block}
</style><script>${PIXEL}</script>`;

const ov = [];   // [file, html]
const banner = (txt, top = 70, bg = '#fff', col = '#2e1d3a') => `<div class="ban" style="top:${top}px;background:${bg};color:${col}">${txt}</div>`;
// Flurry the Intern day cards
EPISODES.filter(e => e.s === 'intern').forEach(e => {
  const day = e.t.match(/Day (\d+)/)[1];
  ov.push([`overlays/intern-day-${day}.png`, banner(`FLURRY THE INTERN · DAY ${day}`, 70, '#ffd9e6')]);
});
['★☆☆☆☆', '★★☆☆☆', '★★★☆☆', '★★★★★'].forEach((s, i) =>
  ov.push([`overlays/intern-review-${i + 1}.png`, `<div class="ban" style="top:470px;background:#2e1d3a;color:#ffe066">PERFORMANCE REVIEW<br><span style="font-size:22px">${s}</span></div>`]));
// Wildlife doc title cards (with letterbox)
EPISODES.filter(e => e.s === 'doc').forEach(e => ov.push([`overlays/doc-ep${e.n}.png`,
  `<div class="lb" style="top:0"></div><div class="lb" style="bottom:0"></div>${banner(`EPISODE ${e.n}:<br>${e.t.toUpperCase()}`, 84, 'rgba(255,255,255,.92)')}`]));
ov.push(['overlays/doc-letterbox.png', `<div class="lb" style="top:0"></div><div class="lb" style="bottom:0"></div>`]);
ov.push(['overlays/doc-cycle-continues.png', `<div class="lb" style="top:0"></div><div class="lb" style="bottom:0"></div>${banner('AND SO… THE CYCLE CONTINUES', 470, 'rgba(255,255,255,.92)')}`]);
// Speedrun
[['ANY% BENTO RUN'], ['ANY% BENTO RUN · UDUPI'], ['LATE-NIGHT% · DEADLINE 11 PM'], ['CO-OP% · 2 PLAYERS'], ['EXAM-WEEK% · 20 MIN BREAK'], ['GLITCH%'], ['STAFF%']].forEach(([t], i) =>
  ov.push([`overlays/speedrun-title-${i + 1}.png`, banner(t, 70, '#2e1d3a', '#7ee0b5')]));
['SPLIT 1: ORDER ✅', 'SPLIT 2: ROUTE', 'SPLIT 3: ACQUIRED 🎂'].forEach((t, i) => ov.push([`overlays/speedrun-split-${i + 1}.png`, banner(t, 70, '#7ee0b5')]));
['NEW PB!', 'WR!', 'CLEAR!', 'CO-OP PB!'].forEach(t => ov.push([`overlays/stamp-${t.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}.png`, `<div class="stamp" style="top:250px">${t}</div>`]));
// FlurryMatch
ov.push(['overlays/match-its-a-match.png', `<div style="position:absolute;inset:0;background:rgba(46,29,58,.78)"></div><div class="stamp" style="top:200px;font-size:34px;line-height:1.5;transform:none">IT'S A<br>MATCH!</div><div class="spr" style="position:absolute;left:130px;top:360px;width:100px">${'<svg/>'}</div>`]);
ov.push(['overlays/match-red-or-green.png', banner('🚩 OR 💚 ?', 70)]);
// AI cake
ov.push(['overlays/ai-one-prompt.png', banner('ONE PROMPT > REAL CAKE', 70, '#ffe066')]);
ov.push(['overlays/ai-split-labels.png', `<div class="ban" style="top:70px;left:10px;right:190px;font-size:11px">🤖 AI DESIGN</div><div class="ban" style="top:70px;left:190px;right:10px;font-size:11px">🎂 REAL CAKE</div><div style="position:absolute;left:178px;top:0;bottom:0;width:4px;background:#fff"></div>`]);
ov.push(['overlays/ai-the-prompt.png', banner('THE PROMPT ✍️', 70, '#ffe066')]);
// Universal
ov.push(['overlays/rec-frame.png', `<div style="position:absolute;top:14px;left:14px;font-size:10px;color:#fff;text-shadow:1px 1px 0 #000"><span style="color:#e0477f">●</span> REC</div>`]);
ov.push(['overlays/open-till-11.png', banner('OPEN 10 AM – 11 PM · EVERY DAY', 520, '#2e1d3a', '#ffe066')]);

const END = id => { const m = SERIES_META[id];
  return `<div style="position:absolute;inset:0;background:${m.col};background-image:linear-gradient(rgba(255,255,255,.4) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.4) 2px,transparent 2px);background-size:30px 30px"></div>
  <div style="position:absolute;top:90px;left:0;right:0;text-align:center;font-size:12px;color:#e0477f">${m.name.toUpperCase()}</div>
  <div class="spr" data-s="flurry" style="position:absolute;left:105px;top:140px;width:150px"></div>
  <div style="position:absolute;top:330px;left:20px;right:20px;text-align:center;font-size:20px;line-height:1.5;text-shadow:3px 3px 0 #fff">FLURRY'S<br>BAKE N BREW</div>
  <div class="ban" style="top:440px;background:#7ee0b5">ORDER ON WHATSAPP<br><span style="font-size:11px">+91 83102 41351</span></div>
  <div style="position:absolute;top:540px;left:0;right:0;text-align:center;font-family:VT323,monospace;font-size:22px">Student Plaza, Manipal · Kunjibettu, Udupi<br>Open 10 AM – 11 PM, every day</div>`; };

(async () => {
  fs.mkdirSync(path.join(OUT, 'overlays'), {recursive: true}); fs.mkdirSync(path.join(OUT, 'endcards'), {recursive: true});
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 360, height: 640}, deviceScaleFactor: 3});
  const shoot = async (file, html, transparent = true) => {
    await p.setContent(BASE + `<div class="f">${html}</div><script>document.querySelectorAll('[data-s]').forEach(e=>e.innerHTML=svg(e.dataset.s));document.querySelectorAll('.spr svg:not([viewBox])').forEach(e=>e.outerHTML=svg('heart'))</script>`, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready);
    await p.locator('.f').screenshot({path: path.join(OUT, file), omitBackground: transparent});
  };
  for (const [f, h] of ov) await shoot(f, h);
  for (const id of Object.keys(SERIES_META)) await shoot(`endcards/endcard-${id}.png`, END(id), false);
  // printable cut-out (A4)
  await p.setContent(BASE + `<style>@page{size:A4;margin:12mm}body{font-family:VT323,monospace;color:#2e1d3a}
   .cut{border:3px dashed #2e1d3a;padding:10mm;display:inline-block;position:relative}
   .cut::before{content:"✂";position:absolute;top:-16px;left:-4px;font-size:22px;background:#fff}
   h1{font-family:"Press Start 2P";font-size:14px;margin-bottom:6mm}p{font-size:18px;margin:3mm 0}</style>
   <h1>FLURRY · PRINTABLE CUT-OUT</h1>
   <p>Print on thick paper (or stick onto cardboard), cut along the dashed line and tape an ice-cream stick to the back. For "Flurry the Intern".</p>
   <div style="display:flex;gap:10mm;align-items:flex-start;margin-top:6mm">
     <div class="cut"><div class="spr" data-s="flurry" style="width:120mm"></div></div>
     <div style="display:flex;flex-direction:column;gap:8mm">
       <div class="cut" style="padding:5mm 8mm;font-family:'Press Start 2P';font-size:16px;background:#ffe066">INTERN</div>
       <div class="cut" style="padding:5mm 8mm;font-family:'Press Start 2P';font-size:11px;background:#7ee0b5">HEAD OF<br>VIBES</div>
       <div class="cut" style="padding:4mm"><div class="spr" data-s="heart" style="width:22mm"></div></div>
     </div></div>
   <p style="margin-top:8mm">Badges: tape "INTERN" on from Day 1; swap to "HEAD OF VIBES" for the Day 30 finale.</p>
   <script>document.querySelectorAll('[data-s]').forEach(e=>e.innerHTML=svg(e.dataset.s))</script>`, {waitUntil: 'networkidle'});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({path: path.join(OUT, 'flurry-cutout.pdf'), format: 'A4', printBackground: true});
  await b.close();
  const list = {overlays: ov.map(o => o[0]), endcards: Object.keys(SERIES_META).map(id => `endcards/endcard-${id}.png`), pdf: 'flurry-cutout.pdf'};
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(list, null, 1));
  fs.writeFileSync(path.join(OUT, 'manifest.js'), 'window.ASSET_MANIFEST=' + JSON.stringify(list, null, 1) + ';');
  console.log('overlays', ov.length, 'endcards', list.endcards.length, '+ pdf');
})();
