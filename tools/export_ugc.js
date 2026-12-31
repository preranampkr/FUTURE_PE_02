// Builds outputs/11_ugc_pack.md from docs/data/ugc.js. Run: node tools/export_ugc.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const window = {};
eval(fs.readFileSync(path.join(root, 'docs/data/ugc.js'), 'utf8'));
const U = window.UGC;
const cell = s => String(s || '').replace(/\|/g, '\\|');
let md = `# Real-Voice UGC Ad Pack: Flurry's Bake n Brew

**8 UGC ads for real customers and student creators to film on their own phones.** Each one runs problem → solution → CTA and comes in a Reels/Shorts version, a 3-frame Story and a YouTube Shorts note, with 3 hooks, a caption and hashtags.

Written with [Prompt 08](../prompts/08_real_voice_ugc.md). Facts checked against the café's website, ${U.facts_checked}. Student concept: not affiliated with or approved by the café.

## The rules every ad follows
${U.rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}

## At a glance
| # | Ad | Who films | Length | Goal |
|---|---|---|---|---|
${U.ads.map(a => `| ${a.n} | ${a.emoji} [${cell(a.title)}](#ugc-${a.n}) | ${cell(a.who)} | ${a.len} s | ${cell(a.goal)} |`).join('\n')}

---
`;
for (const a of U.ads) {
  md += `
<a id="ugc-${a.n}"></a>
## UGC ${a.n} · ${a.emoji} ${a.title}
**Who films:** ${a.who} · **Length:** ${a.len} s · **Goal:** ${a.goal}

**Problem:** ${a.problem}<br>**Solution:** ${a.solution}

**Hooks (pick one):**
${a.hooks.map(h => `- "${h}"`).join('\n')}

### Reels / Shorts script
| Time | Shot | They say | On-screen text |
|---|---|---|---|
${a.beats.map(b => `| ${b.t} | ${cell(b.shot)} | ${cell(b.say)} | ${cell(b.text) || '–'} |`).join('\n')}

**CTA:** ${a.cta}

**Caption:** ${a.caption}<br>${a.tags.join(' ')}

**Instagram Story (3 frames):**
${a.story.map((s, i) => `${i + 1}. ${s}`).join('\n')}

**YouTube Shorts:** ${a.shorts}
${a.confirm.length ? `\n**[CONFIRM] with the owner:**\n${a.confirm.map(c => `- [ ] ${c}`).join('\n')}\n` : ''}
**Filming tip:** ${a.tips}

---
`;
}
const hooks = U.ads.flatMap(a => a.hooks.map(h => [h, a.n]));
md += `
## Hook bank (${hooks.length} hooks)
| Hook | From ad |
|---|---|
${hooks.map(([h, n]) => `| ${cell(h)} | ${n} |`).join('\n')}

## CTA bank
| CTA | Best for |
|---|---|
${U.ads.map(a => `| ${cell(a.cta)} | ${cell(a.goal)} |`).join('\n')}

## Every [CONFIRM] item in one list
${U.ads.flatMap(a => a.confirm.map(c => `- [ ] (UGC ${a.n}) ${c}`)).join('\n')}
`;
fs.writeFileSync(path.join(root, 'outputs/11_ugc_pack.md'), md);
console.log('wrote outputs/11_ugc_pack.md', md.split(/\s+/).length, 'words,', hooks.length, 'hooks');
