// Build Nieselburg into single HTML files.
//   node tools/build.mjs          -> dist/index.html (live candidate), dev/index.html (test build), test/sim.html (bot build)
//   node tools/build.mjs --live   -> also copies dist/index.html to index.html (the live game on GitHub Pages)
// Type checks: npx tsc (tsconfig.json), separate from the build.
// The game sources are plain scripts in src/game (one shared scope, joined in file-name order and wrapped in a block),
// so every file can use everything from the files before it, exactly like the old single file.
import fs from 'node:fs';import path from 'node:path';import {stripTypeScriptTypes} from 'node:module';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const wr=(f,s)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),s)};
const files=fs.readdirSync(path.join(root,'src/game')).filter(f=>f.endsWith('.ts')).sort();
const code=files.map(f=>rd('src/game/'+f)).join('');
// types are blanked out with spaces (Node's own TypeScript stripper), so the game code stays as written, line by line
const js=stripTypeScriptTypes(code);
const page=(script)=>rd('src/shell.html').replace('/*STYLE*/',()=>(rd('src/style.css')+rd('src/style-test.css')).replace(/\n$/,'')).replace('/*SCRIPT*/',()=>'{\n'+script+'}');
const live=page(js);
const swap=(s,a,b)=>{if(s.split(a).length!==2)throw new Error('build: expected exactly one '+a);return s.replace(a,()=>b)};
// test build for /dev/: own save slot, keeps saves across rounds, starts at level 200, DEV badge
let dev=swap(live,"const KEY='emberwick-city-v1';","const KEY='nieselburg-dev2'; /* DEV build: own save slot, never touches the live save (dev2: fresh start from level 1, 05.12.2026) */");
dev=swap(dev,'ROUND_RESET=true','ROUND_RESET=false'); /* 05.12.2026 (Ari): dev starts like the real game again (level 1, areas to unlock, boss cooldown); to test from level 200 with everything open, swap DEV_START_LV=200 and DEV_OPEN=true back in */
dev=swap(dev,'REROLL_PREVIEW=false','REROLL_PREVIEW=true'); /* E3: rerolling can be tried after Big Gaz in the test build, before the Jeweller and the regions exist */
dev=swap(dev,'<small>working title · beta','<small><b style="color:#ff6b6b">DEV</b> · beta').replace('<title>','<title>DEV · ');
// bot build: exposes the game's insides as window.__ew for test/*.py and test/sim2.js
const hook=rd('tools/sim-exports.js').trim();
const sim=page(js+hook+'\n');
wr('dist/index.html',live);wr('dev/index.html',dev);wr('test/sim.html',sim);
// the same bot build as a plain script for Node (test/node/bot.mjs runs it without a browser)
wr('test/sim.js','{\n'+js+hook+'\n}\n');
// app icons and the web app manifest lie next to every built page (src/icons, drawn by art/appicon.py)
const live2=process.argv.includes('--live');
for(const d of['dist','dev',...(live2?['.']:[])])for(const f of fs.readdirSync(path.join(root,'src/icons')).sort())fs.copyFileSync(path.join(root,'src/icons',f),path.join(root,d,f));
if(live2)wr('index.html',live);
console.log(`built ${files.length} files: dist/index.html ${(live.length/1024|0)} KB, dev/index.html, test/sim.html${process.argv.includes('--live')?', index.html (LIVE)':''}`);
