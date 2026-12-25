/* Flurry's Animatic Engine
   Turns an episode from data/episodes.js into a 9:16 pixel animation.
   Deterministic: anim.seek(t) draws the exact frame at time t (used for MP4 export).
   Needs pixel.js (svg, S) and data/episodes.js (SERIES_META, PROFILES). */
(function(){
const W = 360, H = 640;                       // logical stage size (scaled with CSS)
const POS = {l:18, cl:34, c:50, cr:66, r:82};
const SERIES_BG = {ai:'#ffe066', intern:'#ffd9e6', speed:'#7ee0b5', doc:'#bfe6ff', match:'#d9c8f5'};

const css = `
.ani{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000;font-family:VT323,monospace;color:#2e1d3a;-webkit-font-smoothing:none;transform-origin:0 0}
.ani *{box-sizing:border-box}
.ani .sc{position:absolute;inset:0}
.ani .a{position:absolute;top:0;left:0;z-index:10;transform-origin:50% 100%;image-rendering:pixelated}
.ani .a svg{width:100%;height:auto;display:block}
.ani .os{position:absolute;top:58px;left:16px;right:16px;text-align:center;font-family:"Press Start 2P",monospace;font-size:13px;line-height:1.55;background:#fff;color:#2e1d3a;padding:9px 8px;box-shadow:0 0 0 3px #2e1d3a,4px 4px 0 3px rgba(0,0,0,.25);z-index:20}
.ani .vo{position:absolute;bottom:62px;left:14px;right:14px;text-align:center;z-index:20}
.ani .vo span{display:inline;font-size:23px;line-height:1.3;color:#fff;background:rgba(28,18,38,.88);padding:2px 6px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.ani .vo i{font-style:normal;color:#ffe066}
.ani .hud{position:absolute;top:10px;left:12px;right:12px;display:flex;gap:4px;z-index:30}
.ani .hud b{flex:1;height:4px;background:rgba(255,255,255,.45);position:relative}
.ani .hud b u{position:absolute;inset:0;background:#fff;width:0}
.ani .rec{position:absolute;top:22px;left:12px;font-family:"Press Start 2P";font-size:8px;color:#fff;text-shadow:1px 1px 0 #000;z-index:30}
.ani .rec::before{content:"● ";color:#e0477f}
.ani .tag{position:absolute;top:22px;right:12px;font-family:"Press Start 2P";font-size:8px;color:#fff;text-shadow:1px 1px 0 #000;z-index:30}
.ani .timer{position:absolute;top:150px;left:0;right:0;text-align:center;z-index:25}
.ani .timer span{display:inline-block;font-family:"Press Start 2P";font-size:26px;color:#7ee0b5;background:#2e1d3a;padding:10px 12px;box-shadow:0 0 0 3px #7ee0b5}
.ani .stamp{position:absolute;top:230px;left:0;right:0;text-align:center;z-index:26}
.ani .stamp span{display:inline-block;font-family:"Press Start 2P";font-size:30px;color:#ffe066;text-shadow:4px 4px 0 #e0477f;transform:rotate(-8deg)}
.ani .big{position:absolute;left:18px;right:18px;top:150px;text-align:center;font-family:"Press Start 2P";font-size:21px;line-height:1.55;color:#2e1d3a;text-shadow:3px 3px 0 #fff;z-index:20}
.ani .px{position:absolute;image-rendering:pixelated}
.ani .lb{position:absolute;left:0;right:0;height:58px;background:#000;z-index:28}
.ani .chat{position:absolute;left:44px;right:44px;top:150px;bottom:150px;display:flex;flex-direction:column;gap:10px;justify-content:flex-start;padding-top:60px}
.ani .bub{max-width:82%;padding:8px 10px;font-size:20px;line-height:1.05;box-shadow:0 0 0 3px #2e1d3a}
.ani .bub.them{align-self:flex-start;background:#fff}
.ani .bub.me{align-self:flex-end;background:#c8f5dc}
.ani .typed{position:absolute;left:46px;right:46px;top:178px;height:190px;font-size:20px;line-height:1.1;color:#d7f5e6;white-space:pre-wrap;word-break:break-word;overflow:hidden}
.ani .typed .pr{color:#ffe066}
.ani .card{position:absolute;left:52px;right:52px;top:140px;height:330px;background:#fff6ea;box-shadow:0 0 0 4px #2e1d3a;z-index:5}
.ani .card .pic{height:180px;background:linear-gradient(160deg,#fce1e4,#f8cba6);display:grid;place-items:center;border-bottom:4px solid #2e1d3a;position:relative}
.ani .card .pic div{width:110px}
.ani .card .pct{position:absolute;top:8px;left:8px;font-family:"Press Start 2P";font-size:8px;background:#2e1d3a;color:#ffe066;padding:5px}
.ani .card h4{font-family:"Press Start 2P";font-size:11px;line-height:1.5;color:#5b3a6e;padding:10px 10px 2px}
.ani .card p{font-size:18px;padding:0 10px;line-height:1.05}
.ani .card .pr2{color:#e0477f}
`;
function injectCSS(){ if(document.getElementById('ani-css')) return; const s=document.createElement('style'); s.id='ani-css'; s.textContent=css; document.head.appendChild(s); }

/* ---------- scene painters (pure DOM, pixel rectangles) ---------- */
const R = (x,y,w,h,c,extra='') => `<div class="px" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${c};${extra}"></div>`;
function stars(n,seed,maxY,col='#fff'){let o='',s=seed;for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const x=s%W;s=(s*9301+49297)%233280;o+=R(x,8+s%maxY,3,3,col)}return o}
const SCENES = {
 counter:()=>R(0,0,W,H,'#ffd9e6')+`<div class="px" style="left:0;top:0;width:${W}px;height:420px;background-image:linear-gradient(#ffc6da 2px,transparent 2px),linear-gradient(90deg,#ffc6da 2px,transparent 2px);background-size:24px 24px"></div>`
   +R(28,110,130,86,'#2e1d3a')+R(36,120,60,6,'#ffe066')+R(36,134,100,4,'#fff')+R(36,146,84,4,'#fff')+R(36,158,96,4,'#fff')+R(36,170,70,4,'#fff')
   +R(210,96,120,22,'#e0477f')+R(210,118,120,8,'#fff6ea')+R(222,124,12,8,'#e0477f')+R(246,124,12,8,'#e0477f')+R(270,124,12,8,'#e0477f')+R(294,124,12,8,'#e0477f')
   +R(0,420,W,22,'#8b5a3c')+R(0,442,W,198,'#5c3a28')+R(0,442,W,6,'#2e1d3a')+R(20,470,W-40,4,'#8b5a3c'),
 hostel:()=>R(0,0,W,H,'#3d2a55')+R(40,90,140,150,'#1c1226')+R(48,98,124,134,'#2b2050')+stars(10,7,120,'#ffe066')+`<div class="px" style="left:120px;top:110px;width:34px;height:34px;background:#ffe066;box-shadow:-8px 0 0 0 #2b2050 inset"></div>`
   +R(40,240,140,8,'#5b3a6e')+R(230,250,90,8,'#ffe066')+R(268,258,14,60,'#8a6aa0')+R(0,430,W,210,'#5b3a6e')+R(0,430,W,6,'#2e1d3a')+R(0,500,W,6,'#4a2f5c'),
 campus:()=>R(0,0,W,H,'#bfe6ff')+R(40,80,70,18,'#fff')+R(56,68,40,14,'#fff')+R(230,120,80,18,'#fff')+R(246,108,44,14,'#fff')
   +R(20,280,40,150,'#5c3a28')+R(0,220,100,80,'#5fbf6a')+R(300,300,30,130,'#5c3a28')+R(270,250,90,70,'#5fbf6a')+R(0,430,W,210,'#8fd16a')+R(120,430,120,210,'#e8d3a8')+R(0,430,W,4,'#2e1d3a'),
 night:()=>R(0,0,W,H,'#1c1226')+stars(26,3,260)+R(200,240,150,190,'#3d2a55')+R(212,260,52,60,'#ffe066')+R(280,260,52,60,'#ffe066')+R(200,226,150,18,'#e0477f')+R(0,430,W,210,'#2e1d3a')+R(0,430,W,4,'#5b3a6e'),
 table:()=>R(0,0,W,H,'#fff6ea')+`<div class="px" style="left:0;top:0;width:${W}px;height:330px;background-image:repeating-linear-gradient(90deg,#fce1e4 0 20px,#fff6ea 20px 40px)"></div>`
   +R(0,330,W,310,'#b8794a')+R(0,330,W,8,'#2e1d3a')+R(0,400,W,4,'#9a6038')+R(0,480,W,4,'#9a6038')+R(0,560,W,4,'#9a6038'),
 laptop:()=>R(0,0,W,H,'#2b2050')+R(30,150,300,240,'#2e1d3a')+R(40,160,280,220,'#1c1226')+R(10,390,340,22,'#8a6aa0')+R(10,412,340,6,'#2e1d3a')+R(140,390,80,6,'#5b3a6e')+R(0,418,W,222,'#3d2a55'),
 phone:()=>R(0,0,W,H,'#d9c8f5')+R(30,96,300,470,'#2e1d3a')+R(42,120,276,430,'#fff6ea')+R(140,104,80,8,'#000')+R(42,120,276,34,'#e0477f')+`<div class="px" style="left:52px;top:128px;font-family:'Press Start 2P';font-size:9px;color:#fff">FLURRY'S · WHATSAPP</div>`,
 app:()=>R(0,0,W,H,'#ffd9e6')+`<div class="px" style="left:0;top:0;width:${W}px;height:${H}px;background-image:linear-gradient(#ffc6da 2px,transparent 2px),linear-gradient(90deg,#ffc6da 2px,transparent 2px);background-size:24px 24px"></div>`
   +R(0,90,W,40,'#e0477f')+`<div class="px" style="left:16px;top:104px;font-family:'Press Start 2P';font-size:11px;color:#fff">♥ FLURRYMATCH</div>`
   +R(90,500,60,60,'#fff','box-shadow:0 0 0 4px #2e1d3a')+R(210,500,60,60,'#dff7ea','box-shadow:0 0 0 4px #2e1d3a')+`<div class="px" style="left:110px;top:512px;font-size:34px;color:#e0477f">✕</div><div class="px" style="left:228px;top:510px;font-size:34px;color:#1d9b5a">♥</div>`,
 kitchen:()=>R(0,0,W,H,'#eef3f7')+`<div class="px" style="left:0;top:0;width:${W}px;height:430px;background-image:linear-gradient(#d5dee6 2px,transparent 2px),linear-gradient(90deg,#d5dee6 2px,transparent 2px);background-size:32px 32px"></div>`
   +R(250,160,26,90,'#fff','box-shadow:0 0 0 3px #2e1d3a')+R(256,250,14,30,'#7ee0b5')+R(0,430,W,210,'#b9c6d0')+R(0,430,W,8,'#2e1d3a')+R(0,500,W,4,'#9aa8b3'),
 title:(sid)=>R(0,0,W,H,SERIES_BG[sid]||'#ffe066')+`<div class="px" style="left:0;top:0;width:${W}px;height:${H}px;background-image:linear-gradient(rgba(255,255,255,.35) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.35) 2px,transparent 2px);background-size:30px 30px"></div>`,
 grass:()=>`<div class="px" style="left:0;top:0;width:${W}px;height:${H}px;background:linear-gradient(#5b3a6e 0 20%,#e0477f 20% 34%,#ff9f43 34% 46%,#ffe066 46% 54%)"></div>`
   +R(140,250,80,40,'#fff6ea')+R(150,240,60,10,'#fff6ea')+R(0,420,W,220,'#7a8a3a')+(()=>{let o='';for(let x=0;x<W;x+=12)o+=R(x,392+((x*7)%20),4,40,'#5d6e2a');return o})()+R(30,330,14,100,'#2e1d3a')+R(0,300,74,36,'#2e1d3a'),
 shopfront:()=>R(0,0,W,H,'#bfe6ff')+R(40,170,280,260,'#fff6ea','box-shadow:0 0 0 4px #2e1d3a')+(()=>{let o='';for(let i=0;i<7;i++)o+=R(40+i*40,150,40,30,i%2?'#fff':'#e0477f');return o})()
   +R(60,200,240,30,'#5b3a6e')+`<div class="px" style="left:78px;top:210px;font-family:'Press Start 2P';font-size:11px;color:#ffe066">FLURRY'S BAKE N BREW</div>`
   +R(150,290,60,140,'#8b5a3c')+R(70,260,60,60,'#bfe6ff','box-shadow:0 0 0 3px #2e1d3a')+R(230,260,60,60,'#bfe6ff','box-shadow:0 0 0 3px #2e1d3a')+R(0,430,W,210,'#b9a9c9')+R(0,430,W,4,'#2e1d3a')
};

/* ---------- actor animation (pure function of local time) ---------- */
function anim(kind, lt, dur){
  let dx=0, dy=0, s=1, r=0, o=1;
  const pop = Math.min(1, lt/0.22); s = pop<1 ? Math.round((0.4+0.6*pop)*8)/8 : 1;   // stepped pop-in
  const step = Math.floor(lt*4)%2;
  switch(kind){
    case 'bob': dy = step?-6:0; break;
    case 'shake': dx = Math.round(Math.sin(lt*38)*4); break;
    case 'fall': dy = -320*(1-Math.min(1,lt/0.5)); s=1; break;
    case 'slide': dx = 300*(1-Math.min(1,lt/0.4)); s=1; break;
    case 'sleep': r = 14; dy = step?2:0; break;
    case 'walk': dx = Math.round((-0.32 + 0.64*Math.min(1,lt/dur))*W); dy = step?-5:0; s=1; break;
    case 'spin': r = Math.round(lt*8)*45; break;
    case 'nod': r = step?6:-6; break;
    case 'sizzle': dx = Math.round(Math.sin(lt*50)*2); break;
    case 'hearts': case 'sparkle': dy = step?-4:0; break;
  }
  return {dx,dy,s,r,o};
}

/* ---------- audio ---------- */
let AC=null;
function tone(f,d,type='square',v=.06,t0=0,f2){ if(!AC) return; const t=AC.currentTime+t0, o=AC.createOscillator(), g=AC.createGain();
  o.type=type; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.linearRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t+d+.02); }
function noise(d,v=.05,t0=0,hp=1500){ if(!AC) return; const n=AC.createBufferSource(), b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate), x=b.getChannelData(0);
  for(let i=0;i<x.length;i++) x[i]=(Math.random()*2-1)*(1-i/x.length); n.buffer=b; const f=AC.createBiquadFilter(); f.type='highpass'; f.frequency.value=hp;
  const g=AC.createGain(); g.gain.value=v; n.connect(f).connect(g).connect(AC.destination); n.start(AC.currentTime+t0); }
const SFX = {
  blip:()=>tone(660,.08), tick:()=>{tone(1200,.03,'square',.04);tone(1200,.03,'square',.04,.25)}, ding:()=>{tone(988,.12);tone(1319,.18,'square',.06,.1)},
  sad:()=>{tone(392,.18);tone(330,.18,'square',.06,.18);tone(262,.35,'square',.06,.36)}, sizzle:()=>noise(.9,.06,0,3000),
  swipe:()=>noise(.18,.05,0,800), whoosh:()=>tone(200,.25,'sawtooth',.04,0,900), sparkle:()=>{[1568,2093,2637].forEach((f,i)=>tone(f,.07,'square',.04,i*.07))},
  match:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.12,'square',.06,i*.09))}, jingle:()=>{[784,659,784,988,1047].forEach((f,i)=>tone(f,.13,'triangle',.08,i*.12))},
  zz:()=>{tone(180,.3,'triangle',.05);tone(160,.3,'triangle',.05,.5)}
};

/* ---------- the player ---------- */
function Animatic(host, ep, opts={}){
  injectCSS();
  this.ep = ep; this.host = host; this.opts = opts;
  this.starts = []; let t=0; ep.b.forEach(b=>{this.starts.push(t); t+=b[0];}); this.dur = t;
  host.innerHTML = `<div class="ani"><div class="sc"></div><div class="layer"></div><div class="fx"></div>
    <div class="hud">${ep.b.map(()=>'<b><u></u></b>').join('')}</div><div class="rec">REC</div><div class="tag">${(SERIES_META[ep.s]||{}).short||''} · EP ${ep.n}</div></div>`;
  this.root = host.firstChild; this.sc = this.root.querySelector('.sc'); this.layer = this.root.querySelector('.layer'); this.fx = this.root.querySelector('.fx');
  this.bars = [...this.root.querySelectorAll('.hud u')];
  this.cur = -1; this.t = 0; this.playing = false; this.sound = !!opts.sound; this.voice = !!opts.voice;
  this.fit();
  if(!opts.fixed) new ResizeObserver(()=>this.fit()).observe(host);
  this.seek(0);
}
Animatic.prototype.fit = function(){ const w = this.host.clientWidth || W; const k = this.opts.fixed ? (this.opts.scale||1) : w/W; this.root.style.transform = `scale(${k})`; this.host.style.height = (H*k)+'px'; };
Animatic.prototype.beatAt = function(t){ let i=0; while(i<this.starts.length-1 && t>=this.starts[i+1]) i++; return i; };
Animatic.prototype.build = function(i){
  const b = this.ep.b[i], ex = b[5]||{}, sid=this.ep.s;
  this.sc.innerHTML = SCENES[b[1]](sid);
  let html = '';
  if(b[1]==='title') html += `<div class="big">${b[3]}</div>`; else if(b[3] && b[3]!=='—') html += `<div class="os">${b[3]}</div>`;
  if(b[1]==='grass') html += `<div class="lb" style="top:0"></div><div class="lb" style="bottom:0"></div>`;
  if(ex.chat) html += `<div class="chat">${ex.chat.map(c=>`<div class="bub ${c[0]}">${c[1]}</div>`).join('')}</div>`;
  if(ex.type!==undefined) html += `<div class="typed"></div>`;
  if(ex.profile){ const p=PROFILES[ex.profile]; html += `<div class="card"><div class="pic"><span class="pct">${p.pct}% MATCH</span><div>${svg(p.sp,p.ov)}</div></div><h4>${ex.profile} <span class="pr2">· ${p.price}</span></h4><p>${p.bio}</p></div>`; }
  if(ex.timer) html += `<div class="timer"><span></span></div>`;
  if(ex.stamp) html += `<div class="stamp"><span>${ex.stamp}</span></div>`;
  html += `<div class="vo"></div>`;
  this.actors = (b[2]||'').split(' ').filter(Boolean).map(a=>{
    const [sp,rest] = a.split('@'); const [pos,an] = (rest||'c~bob').split('~'); const big = pos.endsWith('b') && pos.length>1;
    const key = big ? pos.slice(0,-1) : pos;
    const size = big ? 170 : (b[1]==='title' ? 150 : 96);
    const yBase = {counter:440, table:470, kitchen:450, title:520, laptop:150+220-10, phone:470, app:470}[b[1]] || 450;
    const el = document.createElement('div'); el.className='a'; el.style.width=size+'px'; el.innerHTML = svg(sp);
    return {el, x:POS[key]??50, size, an:an||'bob', yBase: b[1]==='laptop' && sp==='robot' ? 300 : yBase};
  });
  this.layer.innerHTML = html;
  this.actors.forEach(a=>this.layer.appendChild(a.el));
  this.osEl = this.layer.querySelector('.os,.big'); this.voEl = this.layer.querySelector('.vo');
  this.typedEl = this.layer.querySelector('.typed'); this.bubs = [...this.layer.querySelectorAll('.bub')];
  this.timerEl = this.layer.querySelector('.timer span'); this.stampEl = this.layer.querySelector('.stamp');
  this.cardEl = this.layer.querySelector('.card');
};
function fmtTime(sec){ sec=Math.max(0,sec); const m=Math.floor(sec/60), s=Math.floor(sec%60), cs=Math.floor((sec*100)%100); return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`; }
Animatic.prototype.seek = function(t){
  t = Math.max(0, Math.min(this.dur-0.001, t)); this.t = t;
  const i = this.beatAt(t), b = this.ep.b[i], ex = b[5]||{}, lt = t - this.starts[i], d = b[0];
  if(i !== this.cur){ this.build(i); if(this.playing) this.fire(i); this.cur = i; }
  this.bars.forEach((u,k)=>u.style.width = k<i ? '100%' : k>i ? '0' : (lt/d*100)+'%');
  this.actors.forEach((a,k)=>{ const m = anim(a.an, Math.max(0,lt-k*0.08), d);
    a.el.style.transform = `translate(${(a.x/100)*W - a.size/2 + m.dx}px, ${a.yBase - (a.el.offsetHeight||a.size) + m.dy}px) scale(${m.s}) rotate(${m.r}deg)`; });
  if(this.osEl) this.osEl.style.visibility = lt>0.12 ? 'visible':'hidden';
  // karaoke subtitles
  const words = (b[4]||'').split(' '); const n = Math.ceil(words.length * Math.min(1, lt/(d*0.7)+0.08));
  this.voEl.innerHTML = n? '<span>'+words.slice(0,n).join(' ').replace(/</g,'&lt;')+'</span>' : '';
  if(this.typedEl){ const full = ex.type, k = Math.floor(full.length * Math.min(1, lt/(d*0.8))); this.typedEl.innerHTML = `<span class="pr">ai $</span> ${full.slice(0,k).replace(/</g,'&lt;')}${Math.floor(lt*3)%2?'█':''}`; }
  this.bubs.forEach((e,k)=>e.style.visibility = lt > 0.2 + k*(d*0.7/Math.max(1,this.bubs.length)) ? 'visible':'hidden');
  if(this.timerEl){ const [a,z]=ex.timer; this.timerEl.textContent = fmtTime(a + (z-a)*Math.min(1, lt/d)); }
  if(this.stampEl) this.stampEl.style.visibility = lt > d*0.45 ? 'visible':'hidden';
  if(this.cardEl){ const out = (ex.sfx==='swipe') ? Math.max(0,(lt-(d-0.45))/0.45) : 0; this.cardEl.style.transform = `translateX(${-out*360}px) rotate(${-out*20}deg)`; }
  // particles
  let fx='';
  this.actors.forEach(a=>{
    const cx=(a.x/100)*W, top=a.yBase-a.size*0.9;
    if(a.an==='sizzle') for(let k=0;k<4;k++){ const p=((lt*1.4+k*0.25)%1); fx+=R(cx-30+k*20, top-p*70, 6, 6, `rgba(255,255,255,${0.8-p*0.8})`); }
    if(a.an==='hearts') for(let k=0;k<3;k++){ const p=((lt*0.8+k*0.33)%1); fx+=`<div class="px" style="left:${cx-40+k*34}px;top:${top-p*90}px;font-size:22px;opacity:${1-p};color:#e0477f">♥</div>`; }
    if(a.an==='sparkle') for(let k=0;k<5;k++){ const on=(Math.floor(lt*6)+k)%3===0; if(on) fx+=`<div class="px" style="left:${cx-a.size/2+((k*53)%a.size)}px;top:${top+((k*37)%60)}px;font-size:18px;color:#ffe066;text-shadow:1px 1px 0 #2e1d3a">✦</div>`; }
  });
  if(ex.zz) for(let k=0;k<3;k++){ const p=((lt*0.6+k*0.33)%1); fx+=`<div class="px" style="left:${210+k*18+p*30}px;top:${330-p*90}px;font-family:'Press Start 2P';font-size:${12+k*4}px;color:#fff;opacity:${1-p}">Z</div>`; }
  this.fx.innerHTML = fx;
  if(this.opts.onTime) this.opts.onTime(t, i, this);
};
Animatic.prototype.fire = function(i){
  const b=this.ep.b[i], ex=b[5]||{};
  if(this.sound && ex.sfx && SFX[ex.sfx]) SFX[ex.sfx]();
  if(this.voice && 'speechSynthesis' in window){
    speechSynthesis.cancel(); let line=(b[4]||'').replace(/\[[^\]]*\]/g,'').replace(/\([^)]*\)/g,'').replace(/^[A-Za-z ]+: /,'').replace(/[“”"]/g,'').trim();
    if(line && line!=='—'){ const u=new SpeechSynthesisUtterance(line); u.lang='en-IN'; if(this.ep.s==='doc'){u.rate=.82;u.pitch=.8} else {u.rate=1.08;u.pitch=1.1} speechSynthesis.speak(u); }
  }
};
Animatic.prototype.play = function(){
  if(this.playing) return; if(this.t >= this.dur-0.05) this.seek(0);
  if(this.sound && !AC){ try{ AC = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
  this.playing = true; this.fire(this.cur); const t0 = performance.now() - this.t*1000;
  const loop = now => { if(!this.playing) return; const t=(now-t0)/1000; if(t>=this.dur){ this.seek(this.dur); this.pause(); if(this.opts.onEnd) this.opts.onEnd(); return; } this.seek(t); this.raf=requestAnimationFrame(loop); };
  this.raf = requestAnimationFrame(loop);
};
Animatic.prototype.pause = function(){ this.playing=false; cancelAnimationFrame(this.raf); if('speechSynthesis' in window) speechSynthesis.cancel(); };
Animatic.prototype.setSound = function(on){ this.sound=on; if(on && !AC){ try{ AC = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } };
window.Animatic = Animatic; window.ANI_SIZE = {W,H};
})();
