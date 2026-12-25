/* ---------- state ---------- */
const KEY='emberwick-city-v1';
/* 0.85: test rounds. A save from an earlier round is not loaded: it is archived (KEY-round<n>), can be downloaded, and the game starts fresh. Save codes and files from earlier rounds are refused */
const ROUND=2,ROUND_RESET=true;let ROUND_OLD=null;const roundOf=o=>o&&o.round||1,oldRound=o=>ROUND_RESET&&roundOf(o)<ROUND; /* storage key kept from the old working title so existing saves keep working; saves from the fantasy prototype are not compatible */
/* ---------- 0.85: settings (kept per device, not in the save) and sound effects (made on the fly with Web Audio, no files) ---------- */
const OPT_KEY=KEY+'-opt',OPT={snd:true,vol:.5,calm:matchMedia('(prefers-reduced-motion: reduce)').matches,nums:true,shake:true,lite:false,ui:'wood',mapfit:false};
try{Object.assign(OPT,JSON.parse(localStorage.getItem(OPT_KEY)||'{}'))}catch(e){}
ST_READY=true;
const optSave=()=>{try{localStorage.setItem(OPT_KEY,JSON.stringify(OPT))}catch(e){}},calm=()=>!!OPT.calm;
function optApply(){const b=document.body;if(!b)return;b.classList.toggle('calm',calm());b.classList.toggle('nonums',!OPT.nums);b.classList.toggle('noshake',!OPT.shake);b.classList.toggle('lite',!!OPT.lite);b.classList.toggle('ui-wood',stWood())}
let AC=null;const SND_LAST={};
/* one short synth note: frequency (start → end), length in seconds, wave, loudness */
function tone(f0,f1,d,w='square',v=.2,at=0){if(!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*OPT.vol,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,v=.15,at=0,hp=800){if(!AC)return;const t=AC.currentTime+at,n=AC.createBufferSource(),b=AC.createBuffer(1,Math.ceil(AC.sampleRate*d),AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);
 n.buffer=b;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=AC.createGain();g.gain.value=v*OPT.vol;n.connect(f).connect(g).connect(AC.destination);n.start(t)}
const SND={hit:()=>{tone(220,110,.07,'square',.12)},crit:()=>{tone(330,160,.09,'square',.16);tone(660,330,.06,'square',.08,.02)},miss:()=>noise(.06,.06,0,2500),
 hurt:()=>{tone(140,70,.1,'sawtooth',.12)},dodge:()=>{tone(700,1000,.06,'sine',.1)},block:()=>{noise(.05,.12,0,300);tone(180,160,.05,'triangle',.1)},
 ko:()=>{tone(400,120,.16,'square',.12)},coin:()=>{tone(1200,1200,.05,'sine',.1);tone(1600,1600,.08,'sine',.1,.05)},heal:()=>{tone(500,850,.12,'sine',.1)},
 lvl:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,f,.12,'square',.12,i*.08))},loot:()=>{[880,1175,1568].forEach((f,i)=>tone(f,f,.1,'triangle',.12,i*.06))},
 big:()=>{[784,988,1175,1568,1976].forEach((f,i)=>tone(f,f,.12,'triangle',.13,i*.06))},stamp:()=>{noise(.08,.2,0,150);tone(90,60,.12,'sine',.25)},
 click:()=>tone(900,900,.015,'square',.05),boss:()=>{tone(110,55,.6,'sawtooth',.15);tone(165,82,.6,'sawtooth',.08,.05)},pluck:()=>{tone(392,392,.12,'triangle',.14);tone(523,523,.14,'triangle',.12,.07)},
 steal:()=>tone(300,500,.08,'triangle',.1),bfx:()=>{noise(.15,.15,0,600);tone(200,90,.18,'sawtooth',.1)}};
/* fight sounds only while you look at the fight (Adventure tab), everything else anywhere; each sound at most every 60 ms */
const FIGHT_SND=new Set(['hit','crit','miss','hurt','dodge','block','ko','coin','heal','steal','bfx']);
function snd(k){if(!OPT.snd||sim||document.hidden||!SND[k])return;if(FIGHT_SND.has(k)&&st.tab!=='adventure')return;const now=performance.now();if(now-(SND_LAST[k]||0)<60)return;SND_LAST[k]=now;
 try{if(!AC){const C=window.AudioContext||(window as any).webkitAudioContext;if(!C)return;AC=new C()}if(AC.state==='suspended')AC.resume();SND[k]()}catch(e){}}
const SFX_SND={pa:e=>e.cr?'crit':'hit',pm:()=>'miss',ea:e=>e.d>0?'hurt':'block',em:()=>'dodge',heal:()=>'heal',drink:()=>'heal',steal:()=>'steal',ko:e=>e.c?'coin':'ko',lvl:()=>'lvl',loot:e=>e.big?'big':'loot',bfx:()=>'bfx',sk:e=>e.ev&&e.ev.some(x=>x.t==='hit')?'crit':e.ev&&e.ev.some(x=>x.t==='heal')?'heal':'lvl'};
function optCard(){const seg=(k,L)=>`<span class="row" style="gap:4px;flex-wrap:nowrap;flex:none">${L.map(([v,n])=>`<button class="${OPT[k]===v?'on':''}" data-a="optset" data-v="${k}:${v}" style="min-height:34px">${n}</button>`).join('')}</span>`,onoff=k=>seg(k,[[true,'On'],[false,'Off']]);
 return `<div class="modal"><div class="card stackv"><div class="row"><h2 style="flex:1">Settings</h2><button data-a="optclose" aria-label="Close settings">✕</button></div>
 <div class="stat"><span>Sound effects</span>${onoff('snd')}</div>
 <div class="stat"><span>Volume</span>${seg('vol',[[.25,'Low'],[.5,'Mid'],[1,'High']])}</div>
 <div class="stat"><span>Reduce motion<br><span class="mute small">no bobbing, shaking or sliding</span></span>${onoff('calm')}</div>
 <div class="stat"><span>Damage numbers</span>${onoff('nums')}</div>
 <div class="stat"><span>Screen shake on critical hits</span>${onoff('shake')}</div>
 <div class="stat"><span>Battery saver<br><span class="mute small">no weather, traffic or pigeons; fewer screen updates</span></span>${onoff('lite')}</div>
 ${STYLE_TEST?`<div class="stat"><span>UI style<br><span class="mute small">Pinboard is the new look; Classic is the old one</span></span>${seg('ui',[['classic','Classic'],['wood','Pinboard']])}</div>`:''}
 <div class="row" style="gap:8px"><button data-a="opthints">Show all tips again</button><button data-a="optnews">What’s new</button></div>
 <p class="mute small">Keyboard: Tab moves on, Enter presses, the arrow keys walk over the map and the talents, Escape closes a window.</p>
 <p class="mute small">These settings are kept on this device. Saving and loading your game is on the “Hero” tab.</p></div></div>`}
const fresh=()=>({prestige:0,prof:({main:null} as {main:string|null;told?:number}),round:ROUND,ctree:({} as Dict),cls:null,cend:0,tset:0,talt:null,freeRe:0,treeRev:TREE_REV,wj:({bag:[],s:{}} as Dict),eq2:({} as Dict),eqi:0,v:10,intro:true,lvl:1,xp:0,coins:0,hp:25,bread:3,meat:0,steak:0,pantry:0,pkM:'toast',pkX:'burger',stock:({} as Dict),buffT:0,buffId:null,bf:({sel:null,on:null,t:0,auto:1} as {sel:string|null;on:string|null;t:number;auto:number}),morna:{spent:0,up:({} as Dict),lad:({} as Dict)},zone:'block',fish:withX<{tree?:any;log?:any}>()({lv:1,xp:0}),cook:{lv:1,xp:0,d:({} as Dict)},gard:withX<{grown?:any}>()({lv:1,xp:0,plots:[],tree:({} as Dict),seeds:({} as Dict)}),scav:({lv:1,xp:0,t:0,off:0,sd:0,log:[],tree:{}} as {lv:number;xp:number;t:number;off:number;sd:number;log:string[];told?:number;tree:Dict}),jc:({lv:1,xp:0,t:0,on:0} as {lv:number;xp:number;t:number;on:number}),tool:({own:{},on:null} as {own:Dict<number>;on:string|null}),mats:({} as Dict),matSeen:({} as Dict),hints:({} as Dict),ten:{slots:[null,null,null],t:({} as Dict)},zc:{tags:0},cnt:withX<{harvest?:any,gem?:number,scav?:number}>()({kill:0,elite:0,fish:0,cook:0,boss:0,s1:0,s2:0,s3:0,craft:({} as Dict)}),pets:{own:({} as Dict),act:null,got:({} as Dict),pend:[]},autocook:true,home:{basket:0,sharp:0},eq:{head:null,main:{uid:0,id:'stick',r:1,st:{dmg:1},n:'Broom Handle',val:2},off:null,body:null,legs:null,feet:null,neck:null,trinket1:null,trinket2:null},bag:[],tree:{S:1},
area:'hall',diarySeen:0,ak:({} as Dict),act:null,c:null,resume:true,eatAt:.4,kills:{},story:[],flags:({} as Dict),t:Date.now(),tab:'home',nid:1,found:{},ek:{},adiff:{},logN:null,logPick:{},restock:({} as Dict),autoBoss:(null as string|null),autoBack:(null as string|null),xpWarned:({} as Dict),gad:({} as Dict),choice:({} as Dict),jobs:[],jobsDone:0,jobDay:'',jobsToday:0,bingo:({day:'',n:0,gos:0,g:null,last:null,at:{},best:0} as Dict)});
let st:GameState=fresh();
/* B7 (N3, 20.12.2026): every coin that comes in or goes out passes through coin(), which books it by source
   (fight, boss, sell, jobs, ... positive; food, shops, reroll, ... negative). The ledger is not saved; the bot reads it. */
const COIN_LOG:Dict<number>={};
function coin(n:number,src:string){st.coins=r2(st.coins+n);COIN_LOG[src]=r2((COIN_LOG[src]||0)+n)}
/* a save that cannot be read is kept as KEY-bad (the longer one if there are two) before the game starts fresh and saves over it */
let SAVE_BAD=false;
function keepBadSave(){st=fresh();SAVE_BAD=true;try{const raw=localStorage.getItem(KEY)||'',old=localStorage.getItem(KEY+'-bad')||'';if(raw.length>old.length)localStorage.setItem(KEY+'-bad',raw)}catch(e){}}
/* v2 saves had a monster list instead of areas: credit the areas the old story had already passed */
function migrate(o){if((o.v||0)<4)throw new Error('This save is from the old fantasy prototype.');
 if(o.v===4){const map=[1,2,3];for(const it of [...(o.bag||[]),...Object.values(o.eq||{})])if(it)it.r=map[it.r]??1;o.v=5} /* 3 old tiers -> 8 new tiers */
 if(o.v===5){const e=o.eq||{};o.eq={main:e.weapon||null,body:e.armour||null,trinket1:e.trinket||null};o.v=6} /* 3 slots -> 8 slots */
 if(o.v===6){o.coins=r2((o.coins||0)*COIN_SCALE);o.tripC=0;o.intAcc=0;o.jobs=[];for(const it of [...(o.bag||[]),...Object.values(o.eq||{})])if(it)it.val=r2((it.val||1)*COIN_SCALE);o.v=7} /* coins became small change */
 if(o.v===7){const e=o.eq||{};for(const k of ['trinket1','trinket2'])if(e[k]&&ITEMS[e[k].id]&&ITEMS[e[k].id].sl==='neck'){if(!e.neck)e.neck=e[k];else (o.bag=o.bag||[]).push(e[k]);e[k]=null}o.v=8} /* new neck slot */
 if(o.v===8){for(const it of [...(o.bag||[]),...Object.values(o.eq||{})]){const id=it&&(ID_MOVED[it.id]||it.id);if(it&&!it.u&&it.set===undefined&&SET_OF[id])it.set=SET_OF[id].id}o.v=9} /* sets became tags on items */
 if(o.v===9){o.pkM='toast';o.pkX='burger';o.stock={};o.buffT=0;o.v=10} /* two food pockets */
 if(!o.eq2){o.eq2={};o.eqi=0} /* 0.83: second gear loadout */
 for(const it of [...(o.bag||[]),...Object.values(o.eq||{}),...Object.values(o.eq2||{})])if(it&&it.st&&it.st.dodgeheal)it.st.dodgeheal=1; /* 0.95: gear heals 1% of Max HP on a dodge */
 return o}
const ID_MOVED={paper_head:'cap',paper_feet:'trainers',
 dock_head:'dockhat',dock_main:'twistkey',dock_off:'containerdoor',dock_body:'dockjacket',dock_legs:'docktrousers',dock_feet:'quayboots',dock_neck:'portpass',dock_trinket:'shacklepin'}; /* set pieces from 0.44 that are existing items now; 0.132: Dock Crew pieces were wrongly generated as dock_<slot> before (they keep their old values) */
let SC=null; /* the cached stats; declared before the save is read, because loading rebuilds the talent web (webSync) */
const load=o=>{o=migrate(o);for(const it of [...(o.bag||[]),...Object.values(o.eq||{}),...Object.values(o.eq2||{})])if(it&&ID_MOVED[it.id]){it.id=ID_MOVED[it.id];it.n=ITEMS[it.id].n}
 for(const k of Object.keys(o.found||{})){const[id,r]=k.split(':');if(ID_MOVED[id]){o.found[ID_MOVED[id]+':'+r]=1;delete o.found[k]}}
 o.bag=(o.bag||[]).filter(it=>it&&ITEMS[it.id]);for(const k in o.eq||{})if(o.eq[k]&&!ITEMS[o.eq[k].id])o.eq[k]=null;const f=fresh();st=Object.assign(f,o);for(const it of [...(st.bag||[]),...Object.values(st.eq||{}),...Object.values(st.eq2||{})])if(it&&it.st&&it.st.bleed&&!it.st.bleedC)it.st.bleedC=it.u?.3:.1; /* 0.85: Tetanus became a chance */if(!((st.ak.yard||0)>=AR.yard.goal)&&((st.ak.cellar||0)>0||(st.ak.bunker||0)>0||st.flags.bigred)){st.ak.yard=AR.yard.goal;st.flags.yard=1} /* 0.85: the courtyard was added before the cellar */st.home=Object.assign(fresh().home,o.home);st.eq=Object.assign(fresh().eq,o.eq);st.morna=Object.assign({spent:0,up:{},lad:{}},o.morna);st.morna.lad=st.morna.lad||{};{const u=st.morna.up,old={m:[['lunch1',2],['lunch2',2],['lunch3',3]],x:[['cool1',2],['cool2',2],['cool3',3]],bag:[['bag1',2],['bag2',2]]};for(const[k,L]of Object.entries(old))for(const[id,n]of L)if(u[id]){delete u[id];st.morna.lad[k]=Math.min(LADDER[k].cost.length,(st.morna.lad[k]||0)+n)}} /* 0.54-0.57 bags became ladder steps */wjLoad(o.wj);st.tree=Object.assign({S:1},o.tree);if((o.treeRev||0)<TREE_BUILT){if(Object.keys(o.tree||{}).length>1||Object.keys((o.talt||{}).tree||{}).length>1)st.treeMsg=2;st.tree={S:1};if(o.talt)o.talt={...o.talt,tree:{S:1}}} /* 25.12.2026: the web was rebuilt, every web point comes back in both talent sets (class and class tree wait) */const treeChg=TREE_CHANGED.filter(c=>c[0]>(o.treeRev||0)).map(c=>c[1]);if(treeChg.some(k=>st.tree[k])){for(const k of treeChg)delete st.tree[k];st.treeMsg=st.treeMsg||1} /* E0 part 6: changed nodes are refunded */st.treeRev=TREE_REV;{const before=Object.keys(st.tree).filter(k=>st.tree[k]).length;for(const k in st.tree)if(!N[k]||!st.tree[k])delete st.tree[k];const seen=treeReach(st.tree);st.tree=seen;if(Object.keys(seen).length<before)st.treeMsg=st.treeMsg||1};{const capFix=t=>{if(Object.keys(t).filter(k=>t[k]&&k!=='S').length>TREE_CAP){st.treeCapMsg=1;return{S:1}}return t};st.tree=capFix(st.tree); /* 0.107: the web holds at most TREE_CAP points, bigger webs are refunded */const cfix=(c,k)=>{const T=k&&CLASSES[k]?clsTree(k):null,o2={};if(T)for(const id in c||{})if(c[id]&&T.N[id])o2[id]=1;if(!T)return o2;const seen={R:1},q=['R'];while(q.length){const x=q.pop();for(const y of T.ADJ[x]||[])if(o2[y]&&!seen[y]){seen[y]=1;q.push(y)}}const n=Object.keys(o2).length;delete seen.R;if(Object.keys(seen).length<n)st.treeMsg=st.treeMsg||1;return seen}; /* class tree changed: talents no longer linked to the class are refunded */st.cls=CLASSES[o.cls]?o.cls:null;st.ctree=cfix(o.ctree,st.cls);st.cend=Math.max(0,o.cend||0);if(o.talt){const a=o.talt,t2={S:1};for(const k in a.tree||{})if(N[k]&&a.tree[k]&&!treeChg.includes(k))t2[k]=1;{const sn=treeReach(t2);if(Object.keys(sn).length<Object.keys(t2).length)st.treeMsg=st.treeMsg||1;for(const k in t2)if(!sn[k])delete t2[k]}st.talt={tree:capFix(t2),cls:CLASSES[a.cls]?a.cls:null,cend:Math.max(0,a.cend||0)};st.talt.ctree=cfix(a.ctree,st.talt.cls)}else st.talt=null;st.tset=o.tset?1:0;st.freeRe=o.freeRe||0}if(!AR[st.area]&&!['morna','walentino','jeweller','ftrade','bingo'].includes(st.area)&&!/^unit[012]$/.test(st.area))st.area='hall';st.fish=Object.assign({lv:1,xp:0},o.fish);st.bingo=Object.assign({day:'',n:0,gos:0,g:null,last:null,at:{},best:0},o.bingo||{}); /* M3 */st.gard=Object.assign({lv:1,xp:0,plots:[],tree:{},seeds:{}},o.gard);st.cook=Object.assign({lv:1,xp:0,d:{}},o.cook);st.scav=Object.assign({lv:1,xp:0,t:0,off:0,sd:0,tree:{}},o.scav);if(!st.scav.tree||typeof st.scav.tree!=='object')st.scav.tree={};st.scav.log=Array.isArray(st.scav.log)?st.scav.log.slice(0,5):[]; /* P1 */st.jc=Object.assign({lv:1,xp:0,t:0,on:0},o.jc); /* jewelcraft level */profLoad(o); /* P8 */st.mats=Object.assign({},o.mats);st.matSeen=Object.assign({},o.matSeen);for(const k in st.mats)if(st.mats[k]>0)st.matSeen[k]=1;st.ten=Object.assign({slots:[null,null,null],t:{}},o.ten);st.cnt=Object.assign(fresh().cnt,o.cnt);st.pets=Object.assign(fresh().pets,o.pets);st.cnt.craft=Object.assign({},st.cnt.craft);if(!o.cnt)st.cnt.kill=Object.values(st.kills||{}).reduce((a,b)=>a+b,0);st.hints=Object.assign({},o.hints);if(o.lvl>1||o.kills&&Object.keys(o.kills).length)for(const k of ['fight','gear','talents'])st.hints[k]=st.hints[k]||1; /* old saves skip the very first hints */for(const k of ['pkM','pkX']){const F=FOOD[st[k]];if(!F||(F.shop&&!st.flags[F.shop]&&!(st.stock[st[k]]>0)))st[k]=k==='pkM'?'toast':'burger'}
 for(const it of [...st.bag,...Object.values(st.eq)])if(it)st.found[it.id+':'+it.r]=1;
 if(o.prestige===undefined)for(const id of TEN_WAS_DOUBLE){const t=st.ten.t[id];if(t&&t.lv===TEN_MAX-1)t.q0=(st.cnt.s1||0)-Math.max(0,(st.cnt.s2||0)-(t.q0||0))} /* foes already beaten on the double shift count for the new night order */
 for(const a in st.adiff||{})if(AR[a]&&st.adiff[a]>shiftsOpen(a)){st.adiff[a]=shiftsOpen(a);st.shiftMsg=1;const c=st.c;if(c&&c.em&&st.act&&st.act.a===a&&c.em.shift>st.adiff[a]){c.em=null;c.ehp=Math.min(c.ehp,MON[c.mon].hp)}} /* 23.12.2026: a save on a shift that is locked now goes on with the hardest open one */
 if(!o.paper)st.paper={done:PAPER.filter(P=>paperAt(P.at)).map(P=>P.id)}}; /* W2: saves from before the local paper count what already happened as printed */
try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);if(oldRound(o)){const r=roundOf(o);try{localStorage.setItem(KEY+'-round'+r,raw);localStorage.removeItem(KEY)}catch(e){}ROUND_OLD={r,lvl:o.lvl}}else{load(o);st.round=ROUND}}}catch(e){keepBadSave()}
/* some browsers block storage (file previews in apps, private modes, embedded frames): then we warn and offer a save file instead */
let canStore=true;
/* Safari (and every browser on iPhone/iPad) keeps storage of an embedded page from another site (like the game frame on itch.io) only until the browser is closed */
const FRAMED=(()=>{try{return window.top!==window.self}catch(e){return true}})(),UA=navigator.userAgent;
const WEBKIT=/iP(hone|ad|od)/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)||(/Safari/.test(UA)&&!/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/.test(UA));
const EPHEMERAL=FRAMED&&WEBKIT;
/* one game per browser: the tab opened last owns the save. Older tabs stop and wait, otherwise they would save their old progress over the new one */
const TAB_KEY=KEY+'-tab',TAB=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
let asleep=false;
const tabClaim=()=>{try{localStorage.setItem(TAB_KEY,TAB)}catch(e){}};
const tabMine=()=>{try{const t=localStorage.getItem(TAB_KEY);return !t||t===TAB}catch(e){return true}};
function tabCheck(){if(asleep||tabMine())return !asleep;asleep=true;const d=document.createElement('div');d.id='asleep';
 d.innerHTML='<div class="card stackv" role="dialog" aria-label="Open in another tab"><h2>Open in another tab</h2><p>Nieselburg is running in another tab of this browser. This one has stopped, so the two do not save over each other.</p><button class="go">Play here instead</button></div>';
 document.body.append(d);const b=d.querySelector('button') as HTMLElement;b.onclick=()=>location.reload();b.focus();return false}
function shiftNote(){if(!st.shiftMsg)return;delete st.shiftMsg;note('The double shift now opens after your first prestige, the graveyard shift after your second. You carry on with the hardest shift that is open. Your gear stays yours.','story',true)}
const save=()=>{if(!tabCheck())return;st.t=Date.now();let ok=true;try{localStorage.setItem(KEY,JSON.stringify(st));if(localStorage.getItem(KEY)===null)ok=false}catch(e){ok=false}if(ok!==canStore){canStore=ok;dirty=true}};
const ui:UiExtras&Dict={D:null,dErr:'',dShown:false,dcode:'',duelV:0,duel:null,dOpp:null,dOpen:{},lOpen:{},fOpen:{},sel:null,path:new Set(),reset:false,exp:'',vb:null,mainKey:null,dragged:false};
let dirty=true,sim=false,awayRun=false,logV=0,logShown=-1;const LOG=[];
const cap=()=>{const S=stats(),n=POCKET+st.home.basket+fl(S.brd)+mornaUp('m');return S.stomach?Math.ceil(n/2):n}; /* meal pocket */
const done=id=>(st.ak[id]||0)>=AR[id].goal;
const isOpen=id=>{const f=AR[id].from;if(AR[id].vs&&!DEV_OPEN&&!facVsOpen(AR[id]))return false;if(AR[id].trade&&!DEV_OPEN&&!tradeAreaOpen(AR[id]))return false; /* trade grounds: the trade level of the stage first, then the way in (stage 2 behind stage 1) */return DEV_OPEN||f==='home'||(f==='trades'?tradeAreaOpen(AR[id]):f==='tfar'?tfarAreaOpen(AR[id]):f==='bus'?!!st.flags.boss_busstop&&regionOf()===AR[id].reg:f==='gate'?!!st.flags.bigred:f==='pidge'?!!st.flags.pidge:done(f))};
const zoneOf=id=>id==='ftrade'&&FACTIONS[facOf()]?FACTIONS[facOf()].reg:id==='jeweller'||id==='bingo'?'street':(AR[id]&&AR[id].zone)||'block'; /* F1 part 6: the faction trader stands in its region */
const bossReady=A=>DEV_OPEN||done(A.id)&&!(A.bossLoyal&&loyalLv()<A.bossLoyal)&&!(A.bossFlag&&!st.flags[A.bossFlag])&&!facAlly(A);

/* ---------- caretaker's logbook: stamps for foes, items and story; stamp milestones give small permanent bonuses ---------- */
/* pest diary: a foe's drops show up one by one (most likely first) after DIARY_AT[i] defeats; chances show from DIARY_PCT defeats on. Bosses show everything after one */
const DIARY_AT=[3,10,25,50,100,200],DIARY_PCT=100;
function foeDrops(id){const m=MON[id],k=st.kills[m.n]||0,L=[...m.d.map(([i,c])=>({n:ITEMS[i].n,c:Math.min(1,(c+DROP_FLAT)*ITEM_DROP),i})),...(m.meat?[{n:'Mystery meat',c:m.meat}]:[]),...(m.mt||[]).map(([i,c,q])=>({n:MATS[i].n+(q>1?' ×'+q:''),c:Math.min(1,c)}))].sort((a,b)=>b.c-a.c);
 return L.map((e,j)=>{const at=m.boss?1:DIARY_AT[Math.min(j,DIARY_AT.length-1)];return{...e,at,open:k>=at,pct:m.boss?k>=1:k>=DIARY_PCT}})}
const dropsLine=id=>{const L=foeDrops(id);if(!L.length)return '';const next=L.find(e=>!e.open);
 return `Drops: ${L.filter(e=>e.open).map(e=>`${esc(e.n)}${e.pct?' '+(Math.round(e.c*1000)/10)+'%':''}`).join(' · ')||'<span class="mute">nothing noted yet</span>'}${next?` <span class="mute">· ${L.filter(e=>!e.open).length} more ??? (next after ${next.at} defeated)</span>`:''}`};
const LOG_KILLS=100,LOG_MAST=MASTERY.map((T,i)=>i+1); /* every area mastery level earns a stamp */
/* every milestone offers two rewards; you pick one (st.logPick[at] = 0 or 1) */
const LOG_REW=[
 {at:8,o:[{hp:5},{def:1}]},{at:15,o:[{dmg:1},{acc:3}]},{at:25,o:[{xp:.05},{coin:1}]},{at:35,o:[{def:1},{eva:3}]},
 {at:50,o:[{acc:2,eva:2},{hp:10}]},{at:65,o:[{loot:.05},{stk:1}]},{at:80,o:[{hp:10},{regen:.3}]},{at:95,o:[{coin:1},{brd:2}]},
 {at:110,o:[{dmg:2},{ls:.03}]},{at:130,o:[{xp:.1},{loot:.1}]},{at:150,o:[{loot:.1,def:1},{dmg:2,acc:2}]},{at:170,o:[{crit:.03},{counter:.05}]},{at:185,o:[{hp:20},{dmg:3}]},
 {at:210,o:[{def:2},{eva:5}]},{at:240,o:[{dmg:3},{acc:6}]},{at:270,o:[{xp:.1},{coin:2}]},{at:300,o:[{hp:30},{regen:.5}]},{at:330,o:[{crit:.03},{apen:.03}]},{at:360,o:[{loot:.1},{stk:2}]},
 {at:390,o:[{dmg:4},{ls:.03}]},{at:420,o:[{def:3},{blk:.04}]},{at:450,o:[{hp:40},{eva:6}]},{at:480,o:[{xp:.15},{loot:.15}]},{at:510,o:[{dmg:5,acc:5},{twice:.05}]},{at:540,o:[{hp:50,def:3},{crit:.05,critdmg:5}]},
 {at:570,o:[{hpP:.05},{dmgP:.05}]},{at:600,o:[{accP:.05,evaP:.05},{defP:.08}]},{at:630,o:[{xp:.2},{loot:.2}]},{at:660,o:[{psn:.05},{bleedC:.1}]},{at:690,o:[{dmg:8,acc:8},{hp:80}]},{at:720,o:[{twice:.06},{blk:.06}]},
 {at:780,o:[{hpP:.05},{dmgP:.05}]},{at:840,o:[{xp:.2},{loot:.2}]},{at:900,o:[{accP:.05,evaP:.05},{defP:.08}]},{at:960,o:[{crit:.03},{apen:.03}]},{at:1020,o:[{twice:.05},{blk:.05}]},{at:1080,o:[{hpP:.05},{dmgP:.05}]},
 {at:1140,o:[{psn:.05},{bleedC:.1}]},{at:1200,o:[{xp:.2},{loot:.2}]},{at:1260,o:[{accP:.05,evaP:.05},{defP:.08}]},{at:1320,o:[{loot:.15},{stk:2}]},{at:1380,o:[{hpP:.05},{dmgP:.05}]},{at:1440,o:[{crit:.05,critdmg:5},{counter:.05}]},
 {at:1500,o:[{xp:.25},{loot:.25}]},{at:1560,o:[{accP:.06,evaP:.06},{defP:.1}]},{at:1620,o:[{twice:.06},{blk:.06}]},{at:1680,o:[{hpP:.06},{dmgP:.06}]},{at:1740,o:[{psn:.06},{bleedC:.12}]},{at:1800,o:[{xp:.25},{loot:.25}]}]; /* 0.85: milestones up to 720; 0.132 (N1): up to 1,800, since the logbook has about 1,900 stamps after the trade grounds (no coin rewards, see B7) */
const logPending=()=>LOG_REW.filter(r=>r.at<=(st.logN||0)&&st.logPick[r.at]==null);
const BOSSES=new Set(AREAS.map(A=>A.boss).filter(Boolean));
const LOG_ITEMS=SLOTS.flatMap(([k])=>k==='trinket2'?[]:Object.keys(ITEMS).filter(id=>id!=='stick'&&!ITEMS[id].uq&&!ITEMS[id].setgen&&!ITEMS[id].cr&&slotsFor(ITEMS[id].sl)[0]===k));
const everFound=id=>RAR.some((T,r)=>st.found[id+':'+r]);
const LOG_UNQ=AREAS.flatMap(A=>A.uq||[]),LOG_GROW=25; /* garden stamps: first harvest and LOG_GROW harvests of every crop */
function logbook(){let foe=0,foeT=0,item=0,itemT=0,sto=0,stoT=0;
 for(const id in MON){const m=MON[id],k=st.kills[m.n]||0;if(BOSSES.has(id)){foeT++;foe+=Number(k>0)}else{foeT+=3;foe+=Number(k>0)+Number(k>=LOG_KILLS)+Number(!!st.ek[id])}}
 for(const id of LOG_ITEMS)for(let r=0;r<=MAX_TIER;r++){itemT++;item+=Number(!!st.found[id+':'+r])}
 for(const k in BEAT){stoT++;sto+=Number(!!st.flags[k])}
 let se=0,seT=SETS.length;for(const X of SETS)se+=Number(((st.setBest||{})[X.id]||0)>=8);
 let un=0,unT=LOG_UNQ.length;for(const id of LOG_UNQ)un+=Number(!!st.found[id+':u']);
 let ga=0,gaT=0;const gr=(st.gard&&st.gard.grown)||{};for(const id in SEEDS){gaT+=2;ga+=Number(gr[id]>0)+Number((gr[id]||0)>=LOG_GROW)}
 let ar=0,arT=0;for(const A of AREAS){const l=mast(A.id).lvl;arT+=LOG_MAST.length;ar+=LOG_MAST.filter(x=>l>=x).length}
 return{foe,foeT,item,itemT,sto,stoT,ar,arT,un,unT,se,seT,ga,gaT,have:foe+item+sto+ar+un+se+ga,total:foeT+itemT+stoT+arT+unT+seT+gaT}}
function checkLog(){const n=logbook().have,old=st.logN;if(n===old)return;st.logN=n;SC=null;dirty=true;if(old==null)return;if(n>old)snd('stamp');
 for(const r of LOG_REW)if(r.at>old&&r.at<=n)hint('logbook'),note(`Logbook: ${r.at} stamps! Pick your reward in the logbook.`,'good',true)}
