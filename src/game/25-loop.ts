/* ---------- loop ---------- */
tabClaim();
/* a save handed over from the embedded page (see 'ownTab') arrives in the address: load it if it is newer than this tab's save */
if(location.hash.startsWith('#save=')){const code=decodeURIComponent(location.hash.slice(6));try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 try{const o=JSON.parse(decodeURIComponent(escape(atob(code))));if(o&&o.lvl!=null&&!oldRound(o)&&(!localStorage.getItem(KEY)||(o.t||0)>=(st.t||0))){load(o);SC=null;save();note('Your game moved to this tab. Bookmark it, or add it to your home screen, and play here from now on.','story',true)}}catch(e){}}
{const sec=(Date.now()-(st.t||Date.now()))/1000;if(sec>30&&!st.intro){runAway(sec);showAway()}}
shiftNote();if(st.treeMsg){const nw=st.treeMsg===2;delete st.treeMsg;const gf:string[]=[];if(nw)for(const id in WJ_GIFT)if(st.kills[MON[id].n])wjGift(id,st.lvl,gf); /* bosses beaten before there were badges still bring their first one */note(nw?'The talent web has been rebuilt from scratch: themed rings, masteries, and slots for badges and postcards. All your web points are back, free to spend. Your class waits until the web is full again.'+(gf.length?` For the bosses you have already beaten you find in your badge tin: ${gf.join(', ')}.`:''):'The talent web has changed. Your talent points were refunded.','story',true)}if(DEV_START_LV&&st.lvl<DEV_START_LV){st.lvl=DEV_START_LV;st.xp=0;SC=null;st.hp=stats().maxHp;note(`DEV build: your hero starts at level ${DEV_START_LV}.`)}capCheck();if(st.treeCapMsg){delete st.treeCapMsg;note(`The talent web now holds at most ${TREE_CAP} points; past that you choose a class and level on in its class tree. Your talent points were refunded.`,'story',true)}
ensureJobs();checkLog();
let last=Date.now();
/* 0.127: the header's height, for the fight pinned under it on phones */
if(typeof ResizeObserver!=='undefined'&&$('#hdr'))new ResizeObserver(en=>{const b=en[0].borderBoxSize&&en[0].borderBoxSize[0];document.documentElement.style.setProperty('--hdrh',Math.round(b?b.blockSize:en[0].contentRect.height)+'px')}).observe($('#hdr'));
/* 0.126 (phones): while you fight, things that happen in the fight redraw the page at most every RENDER_FIGHT ms; your own clicks redraw at once */
const RENDER_FIGHT=2000;
const renderDue=(now:number)=>!(st.act&&st.act.k==='fight')||now-(ui.uT||0)<1000||now-(ui.rT||0)>=RENDER_FIGHT;
optApply();if(!/sim\.html$/.test(location.pathname))showTitle();render(); /* title first, so the intro scene waits behind it */
setInterval(()=>{if(asleep)return;const now=Date.now(),dt=Math.max(0,(now-last)/1000);last=now; /* never negative: a clock set back must not freeze the fight */
 if(ui.D&&!ui.D.done&&dt<=10)duelStep(ui.D,dt*ui.D.speed);if(ui.D)dliveUpdate();if(dt>10){runAway(dt);if(!document.hidden)showAway()}else tick(dt);
 if(document.hidden)return;if(OPT.lite&&(ui.liteN=(ui.liteN||0)+1)%3)return; /* 0.85: no drawing in a hidden tab; battery saver draws every 0.3 s */
 if(dirty&&!drag&&!(document.activeElement&&['range','search','text'].includes((document.activeElement as HTMLInputElement).type))&&renderDue(now)&&!mapHeld(now)){dirty=false;ui.rT=now;render();live()}else live();kbKeep()},100); /* live() right after render(): fresh bars get their width before the browser paints (no refill from zero on every new foe) */
setInterval(save,10000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else if(tabCheck())showAway()});
window.addEventListener('storage',e=>{if(e.key===TAB_KEY)tabCheck()});
window.addEventListener('pageshow',e=>{if(e.persisted)tabCheck()}); /* back button: the page wakes up from the browser's cache */
window.addEventListener('pagehide',save);
