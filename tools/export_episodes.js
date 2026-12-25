// Builds outputs/08_all_episodes.md from docs/data/episodes.js (single source of truth).
// Run: node tools/export_episodes.js
const path = require('path'), fs = require('fs');
const {SERIES_META, EPISODES} = require(path.join(__dirname, '../docs/data/episodes.js'));
const fmt = s => s.toString().replace(/\|/g, '\\|');
const ts = b => { let t = 0; return b.map(x => { const r = `${t}–${t + x[0]}`; t += x[0]; return r; }); };
let md = `# Output: All 40 Episodes (Season 1)\n\nGenerated from \`docs/data/episodes.js\` with \`node tools/export_episodes.js\`. The same data drives the playable animatics in the Campaign Book.\n\nPrices are from the café's own menu. **[CONFIRM]** = ask the owner first. **[REAL REACTION]** = never scripted; the person's own words, with consent.\n\n`;
for (const [id, m] of Object.entries(SERIES_META)) {
  md += `---\n\n## ${m.name}\n\n**Premise:** ${m.premise}\n\n**Fixed every episode:** ${m.fixed.join(' · ')}\n\n**Changes every episode:** ${m.variable.join(' · ')}\n\n**Cast:** ${m.cast}  \n**Props:** ${m.props}  \n**Risk & fix:** ${m.risk}  \n**Confirm with owner:** ${m.confirm}\n\n`;
  for (const e of EPISODES.filter(e => e.s === id)) {
    const dur = e.b.reduce((a, b) => a + b[0], 0), t = ts(e.b);
    md += `### Ep. ${e.n} · ${e.t}\n**${e.prod}** · ${e.plat} · ${dur} s · Films: ${e.who}\n\n**Hook:** "${e.hook}"\n\n| Time (s) | Visual | On-screen text | Audio |\n|---|---|---|---|\n`;
    e.b.forEach((b, i) => {
      const ex = b[5] || {};
      let vis = b[1] + (b[2] ? ': ' + b[2].split(' ').map(a => a.split('@')[0]).join(', ') : '');
      if (ex.chat) vis += ' · chat: ' + ex.chat.map(c => `${c[0] === 'me' ? '→' : '←'} "${c[1]}"`).join(' ');
      if (ex.type) vis += ` · typing: "${ex.type}"`;
      if (ex.profile) vis += ` · FlurryMatch profile: ${ex.profile}`;
      if (ex.timer) vis += ` · timer ${ex.timer[0]}s→${ex.timer[1]}s`;
      md += `| ${t[i]} | ${fmt(vis)} | ${fmt(b[3])} | ${fmt(b[4])}${ex.sfx ? ' · sfx: ' + ex.sfx : ''} |\n`;
    });
    md += `\n**CTA:** ${e.cta}  \n**Caption:** ${e.cap}  \n**Hashtags:** ${m.tags}\n\n`;
  }
}
fs.writeFileSync(path.join(__dirname, '../outputs/08_all_episodes.md'), md);
console.log('wrote', EPISODES.length, 'episodes,', md.length, 'chars');
