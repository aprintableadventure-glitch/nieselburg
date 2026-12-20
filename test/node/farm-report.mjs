// N4 (20.12.2026): table for trade-farmer bot runs (BOT_FARM=<trade>): node test/node/farm-report.mjs results.jsonl [more.jsonl ...]
// One line per run: run label (field run), class, hours, hero level, first win level of the story and region bosses and of the
// stage-3 trade boss, trade levels at the end (main trade marked *), hours spent per trade and at the trade grounds, tool, trade pets, gate items.
import fs from 'node:fs';
const rows=process.argv.slice(2).flatMap(f=>{const [p,run]=f.split(':');return fs.readFileSync(p,'utf8').trim().split('\n').map(JSON.parse).filter(r=>!run||r.run===run)});
const K=['fish','cook','gard','scav','jewel'],BOSS=['Big Gaz','Miniboss 1','Miniboss 2','End boss','Trade boss'];
const lv=(r,b)=>r.first&&r.first[b]?String(r.first[b].lvl):'-';
const tl=r=>{const t=r.trade||{},v={fish:t.fish,cook:t.cook,gard:t.gard,scav:t.scav,jewel:t.jc};return K.map(k=>(v[k]??'-')+(t.main===k?'*':'')).join('/')};
const sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
console.log(['run','cls','h','lvl',...BOSS,'trades '+K.join('/'),'farm h','grounds h','tool','pets','gate'].join(' | '));
for(const r of rows){const f=r.farm||{};
 console.log([r.run||(f.main?'farm-'+f.main:'base'),r.cls,r.h,r.lvl,...BOSS.map(b=>lv(r,b)),tl(r),f.h?`${sum(f.h).toFixed(1)} (${Object.entries(f.h).map(([k,v])=>k+' '+v).join(', ')})`:'-',
  f.tg?`${sum(f.tg).toFixed(1)}${Object.keys(f.tg).length?' ('+Object.entries(f.tg).map(([k,v])=>k+' '+v).join(', ')+')':''}`:'-',(r.trade||{}).tool||'-',(f.pets||[]).join(',')||'-',(f.gate||[]).join(',')||'-'].join(' | '))}
