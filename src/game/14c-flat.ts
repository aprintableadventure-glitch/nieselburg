/* ---------- H1 (18.12.2026): the Pruitt flat. Four spots open with the first four bosses; seven builds to choose from, each spot
   takes exactly one, five steps each. Tearing a build out loses it with all its steps (coins gone), so you pick four of seven per journey.
   Effects per step (e): offh = offline hours, tcut = shop orders cheaper, fxp/frare = fishing, gxp = gardening XP, gplot = extra beds
   (steps listed in plots), cxp = cooking XP, feed = food healing, hpP = Max HP, troph = Damage and Max HP per boss beaten.
   Lives in st.flat {slot:{k,lv}}; meant to be lost with the prestige "new journey" (V5, Lutz 16.12.2026) ---------- */
const FLAT_SLOTS:{k:string,n:string,d:string,boss:string,need:string}[]=[
 {k:'box',n:'The box room',d:'Your mattress, a mop bucket and the boiler that clanks at night.',boss:'bunker',need:'Defeat Big Red'},
 {k:'lounge',n:'Living-room corner',d:'Behind Dale’s sofa, between the radiator and a pile of property magazines.',boss:'toilet',need:'Defeat Saint Pidge'},
 {k:'cellar',n:'Cellar compartment 3B',d:'A wire cage in the basement with a padlock that is yours now. Smells of potatoes.',boss:'roof',need:'Defeat Chair Eileen'},
 {k:'balcony',n:'The balcony',d:'Two square metres between five satellite dishes and Sharon’s ashtray.',boss:'busstop',need:'Defeat Big Gaz'}];
/* coins for step 1..5; steep, so it stays a coin sink (B7) */
const FLAT_COST=[400,1500,5000,20000,80000],FLAT_MAX=FLAT_COST.length;
const FLAT:Dict<{n:string,ic:string,d:string,e:Dict,plots?:number[],r:string[]}>={
 room:{n:'A Room of Your Own',ic:'ic:key',d:'A door that shuts, a bed with legs, a hook for your lanyard. You sleep longer and better.',e:{offh:.6},
  r:['Dale helps carry the bed in, by pointing at it. “That’s my old bed,” he says. “You’re welcome.” It was on the pavement last week.',
   'Sharon puts a lock on your door. On the outside. “For insurance,” she says.',
   'Sharon posts a photo of your room online: “Our foster child’s little kingdom. We give everything.” Forty-two likes.',
   'Dale moves his old recliner into your room “for when he needs quiet”. He needs quiet every evening from six.',
   'Sharon raises your board by ten percent. “It’s a proper room now. Proper rooms cost proper money.”']},
 bench:{n:'Cellar Workbench',ic:'ic:wrench',d:'A vice, a pegboard and Dale’s tools that he never uses. Helping the shop owners costs fewer coins.',e:{tcut:.05},
  r:['Dale lends you his toolbox. He sends you an invoice for the loan the same evening.',
   'You fix the cellar light. Mrs Birzer puts it on the service charge for all tenants.',
   'Dale tells the neighbours he built the bench himself “back when his back still worked”.',
   'The shop owners start dropping off broken things. Sharon starts charging them a “handling fee”.',
   'Dale asks if you could fix the remote. He has not got up to look for it since 2019.']},
 tank:{n:'The Aquarium',ic:'rod',d:'A big tank with a filter that hums like a fridge. Fishing goes faster and rare fish bite more often.',e:{fxp:.1,frare:.06},
  r:['Sharon names the first fish after a lottery winner. It dies on the Tuesday. She buys a scratchcard in its memory.',
   'Dale watches the tank instead of the telly for almost four minutes. Then the adverts end.',
   'Sharon posts a video of the tank: “Our little ocean. So relaxing for the whole family.” She has never fed them.',
   'The tank gets a light that changes colour. Dale calls it “the disco” and complains about the electricity.',
   'A pensioner from Sunny Days comes up to watch the fish. Sharon charges her for coffee.']},
 boxes:{n:'Balcony Boxes',ic:'ic:carrot',d:'Window boxes full of soil from the allotment. One more bed for your seeds, and gardening goes faster.',e:{gxp:.08},plots:[1,3,5],
  r:['Sharon makes you move her ashtray to the other end of the balcony. It stays full.',
   'The first tomatoes. Dale eats them straight off the plant and says they need salt.',
   'Sharon posts the boxes online: “Grown with love by our whole family.” The photo shows her hand.',
   'The neighbour below complains about the water. Sharon blames the pigeons. The pigeons are offended.',
   'Mrs Birzer notices the green balcony from the street and puts the flat in her brochure as “garden apartment”.']},
 kitchen:{n:'Kitchenette',ic:'ic:spoon',d:'Two hotplates and a fridge that is only for you. Cooking goes faster and food heals more.',e:{cxp:.1,feed:.05},
  r:['Sharon says your hotplates use “her” electricity. She means the electricity Mrs Birzer pays for.',
   'Dale stands behind you while you cook and tells you what he would do differently. He has never cooked.',
   'Your fridge gets a lock. The lock disappears. So does your cheese.',
   'Sharon tells her friends she taught you to cook. You learnt from a recipe on a crisp packet.',
   'Dale asks for “the usual” every evening now. You do not know what the usual is. He seems happy anyway.']},
 trophy:{n:'Trophy Cabinet',ic:'ic:medal',d:'A glass cabinet for the souvenirs of every boss you beat. Every trophy makes you a little stronger.',e:{troph:.0025},
  r:['Sharon dusts the cabinet for the first time ever, then lets her friends think the trophies are Dale’s.',
   'Dale shows Big Red’s bandana to the man from the meter reading and claims he won it in the war.',
   'Sharon photographs the cabinet for her profile: “Our family is very sporty.”',
   'Dale puts his own trophy in: third place, pub darts, 1994. He moves it to the middle.',
   'A reporter from the local paper asks about the trophies. Sharon gives an interview. You are not mentioned.']},
 gym:{n:'Fitness Corner',ic:'ic:sweatband',d:'A pull-up bar in the door frame and two paint tins as weights. More Max HP.',e:{hpP:.03},
  r:['Dale hangs his jacket on the pull-up bar. That is where it lives now.',
   'Sharon takes a selfie at your bar for her new fitness page. She is holding a doughnut.',
   'Dale tries one press-up “to show you how it’s done”. You help him up afterwards.',
   'Sharon sells a “Pruitt home workout plan” online. It is your plan. It has typos now.',
   'Dale announces he will start training on Monday. He has said this every Monday you have lived here.']}};
const flatSt=():Dict=>st.flat||(st.flat={});
const flatOpen=(s:string)=>{const S=FLAT_SLOTS.find(x=>x.k===s);return!!S&&!!st.flags['boss_'+S.boss]};
const flatIn=(k:string)=>Object.values(flatSt()).find((x:any)=>x&&x.k===k) as any;
const flatLv=(k:string)=>{const x=flatIn(k);return x?x.lv:0};
const flatTroph=()=>Object.values(AR).filter((A:any)=>A.boss&&st.flags['boss_'+A.id]).length;
/* the effect of one build at a step, as stat keys (troph is spread over Damage and Max HP) */
function flatEff(k:string,lv:number):Dict{const F=FLAT[k],o:Dict={};if(!F||!lv)return o;for(const[x,v]of Object.entries(F.e)){if(x==='troph'){const t=v*lv*flatTroph();o.dmgP=(o.dmgP||0)+t;o.hpP=(o.hpP||0)+t}else o[x]=(o[x]||0)+v*lv}
 if(F.plots){const n=F.plots.filter(l=>lv>=l).length;if(n)o.gplot=n}return o}
const flatV=(x:string)=>{let s=0;for(const v of Object.values(flatSt()))if(v&&FLAT[(v as any).k])s+=flatEff((v as any).k,(v as any).lv)[x]||0;return s};
/* combat part, added in stats() */
function flatE():Dict|null{const o:Dict={};let any=false;for(const x of ['offh','feed','hpP','dmgP']){const v=flatV(x);if(v){o[x]=v;any=true}}return any?o:null}
const flatFx=(k:string,lv:number)=>{const e=flatEff(k,lv),L:string[]=[];
 if(e.offh)L.push(`+${+e.offh.toFixed(1)} h offline time`);if(e.tcut)L.push(`shop orders ${pct(e.tcut)} cheaper`);if(e.fxp)L.push(EFF.fxp(e.fxp));if(e.frare)L.push(`${pct(e.frare)} more rare fish`);
 if(e.gplot)L.push(`+${e.gplot} garden bed${e.gplot>1?'s':''}`);if(e.gxp)L.push(`+${pct(e.gxp)} gardening XP`);if(e.cxp)L.push(`+${pct(e.cxp)} cooking XP`);if(e.feed)L.push(incT(e.feed,'food healing'));
 if(FLAT[k].e.troph)L.push(`+${+(FLAT[k].e.troph*lv*100).toFixed(2)}% Damage and Max HP per boss beaten (${flatTroph()} trophies: +${pct(e.dmgP||0)} each)`);else if(e.hpP)L.push(incT(e.hpP,'Max HP'));return L};
function flatBuild(s:string,k:string){const T=flatSt(),c=FLAT_COST[0];if(!flatOpen(s)||T[s]||!FLAT[k]||flatIn(k)||st.coins<c)return false;
 coin(-(c),'flat');T[s]={k,lv:1};SC=null;dirty=true;note(`${FLAT[k].n} built. ${FLAT[k].r[0]}`,'good',true);return true}
function flatUp(s:string){const x=flatSt()[s];if(!x||!FLAT[x.k]||x.lv>=FLAT_MAX)return false;const c=FLAT_COST[x.lv],m=flatMats(x.k,x.lv+1);if(st.coins<c||!hasMats(m))return false;
 coin(-(c),'flat');payMats(m);x.lv++;SC=null;dirty=true;note(`${FLAT[x.k].n} step ${x.lv}. ${FLAT[x.k].r[x.lv-1]}`,'good',true);return true}
function flatTear(s:string){const T=flatSt();if(!T[s])return false;const n=FLAT[T[s].k]?FLAT[T[s].k].n:'It';delete T[s];SC=null;dirty=true;
 note(`${n} is torn out. Dale puts the bits on the pavement with a sign: FREE, GOOD CONDITION.`,'',true);return true}
/* Home tab card */
function flatCard(){if(!FLAT_SLOTS.some(S=>flatOpen(S.k)))return `<div class="card stackv"><h3>Do up the flat</h3><p class="mute small">Once Big Red is gone, Mrs Birzer’s coins could make this flat a bit more yours. Four spots, seven ideas, and Dale and Sharon will take the credit for all of it.</p></div>`;
 const T=flatSt(),row=(S)=>{const x=T[S.k];if(!flatOpen(S.k))return `<div class="slot"><div style="flex:1"><b>${esc(S.n)}</b><div class="nums small">${esc(S.need)} first</div></div></div>`;
  if(x&&FLAT[x.k]){const F=FLAT[x.k],c=FLAT_COST[x.lv];return `<div class="slot" style="align-items:flex-start">${spr(F.ic,28)}<div style="flex:1"><b>${esc(F.n)}</b> <span class="mute small">in ${esc(S.n.charAt(0).toLowerCase()+S.n.slice(1))} · step ${x.lv} / ${FLAT_MAX}</span><div class="nums small">${flatFx(x.k,x.lv).join(', ')}</div>${c?`<div class="nums small mute">Next: ${flatFx(x.k,x.lv+1).join(', ')}</div>`:''}
   ${ui.ftear===S.k?`<div class="row" style="margin-top:6px"><span class="small">Tear it out? All ${x.lv} step${x.lv>1?'s':''} and the coins are lost.</span><button data-a="fltear" data-v="${S.k}">Tear out</button><button data-a="flno">Keep</button></div>`:''}</div>
   <div class="stackv" style="gap:4px">${c?(()=>{const m=flatMats(x.k,x.lv+1),ok=st.coins>=c&&hasMats(m);return `<button data-a="flup" data-v="${S.k}" ${ok?'':'disabled'}><span class="cost ${st.coins>=c?'':'no'}">${money(c)} coins</span></button>${Object.keys(m).length?`<span class="small nums" style="max-width:190px">${matCost(m)}</span>`:''}`})():'<span class="mute">Done</span>'}${ui.ftear===S.k?'':`<button class="small" data-a="flask" data-v="${S.k}">Rebuild</button>`}</div></div>`}
  const free=Object.keys(FLAT).filter(k=>!flatIn(k)),sel=ui.fsel&&ui.fsel.split(':')[0]===S.k?ui.fsel.split(':')[1]:null,c=FLAT_COST[0];
  return `<div class="slot" style="align-items:flex-start;flex-wrap:wrap"><div style="flex:1;min-width:200px"><b>${esc(S.n)}</b> <span class="mute small">empty</span><p class="small mute">${esc(S.d)}</p>
   <div class="row" style="gap:4px;flex-wrap:wrap">${free.map(k=>`<button class="${sel===k?'on':''}" data-a="flsel" data-v="${S.k}:${k}">${spr(FLAT[k].ic,18)} ${esc(FLAT[k].n)}</button>`).join('')}</div>
   ${sel&&FLAT[sel]?`<p class="small" style="margin-top:6px">${esc(FLAT[sel].d)}</p><div class="nums small">Step 1: ${flatFx(sel,1).join(', ')} · step ${FLAT_MAX}: ${flatFx(sel,FLAT_MAX).join(', ')}</div><div class="row" style="margin-top:6px"><button class="go" data-a="flbuild" data-v="${S.k}:${sel}" ${st.coins>=c?'':'disabled'}>Build · <span class="cost ${st.coins>=c?'':'no'}">${money(c)} coins</span></button></div>`:''}</div></div>`};
 return `<div class="card stackv"><h3>Do up the flat</h3><p class="mute small">Four spots, seven ideas: each spot takes one build. Tearing one out to build another loses all its steps. Steps get expensive fast, and from step 3 Dale wants materials too (“I’m not paying for planks”).</p>${flatSvg()}${FLAT_SLOTS.map(row).join('')}</div>`}
/* ---------- H1 part 2 (18.12.2026): materials for the high steps and a picture of the flat.
   FLAT_MAT: two materials per build; FLAT_MAT_N: how many of the first (a) and second (b) each step needs (steps 1-2 coins only).
   The first material always drops before the spot opens (V1 foes); the second can need the market square, the fountain or Sunny Days ---------- */
const FLAT_MAT:Dict<[string,string]>={room:['rags','stuffing'],bench:['plank','cable'],tank:['bottle','board'],boxes:['can','feather'],
 kitchen:['can','spoon'],trophy:['cable','chairleg'],gym:['plank','bikechain']};
const FLAT_MAT_N={a:[0,0,6,12,20],b:[0,0,0,8,15]};
/* materials for reaching step lv (1..5) */
function flatMats(k:string,lv:number):Dict{const M=FLAT_MAT[k],o:Dict={};if(!M||lv<1||lv>FLAT_MAX)return o;const a=FLAT_MAT_N.a[lv-1],b=FLAT_MAT_N.b[lv-1];
 if(a)o[M[0]]=a;if(b)o[M[1]]=(o[M[1]]||0)+b;return o}
/* the picture: a cut through the flat, one panel per spot (64×40 px each, 2×2), drawn as pixel rectangles.
   Empty spots show what is there now (mattress, Dale's magazines, the potato cage, the satellite dishes); a build draws more with every step */
const FLAT_PANEL:Dict<{x:number,y:number,wall:string,floor:string}>={box:{x:2,y:2,wall:'#5b5148',floor:'#3f342b'},lounge:{x:68,y:2,wall:'#8a7458',floor:'#5a4130'},
 cellar:{x:2,y:44,wall:'#43474d',floor:'#2c2f33'},balcony:{x:68,y:44,wall:'#6e7f91',floor:'#7d838d'}};
type FlatR=(x:number,y:number,w:number,h:number,c:string)=>void;
const FLAT_BASE:Dict<(r:FlatR)=>void>={
 box:r=>{r(6,24,24,6,'#d7ded9');r(6,23,8,2,'#f4efe6');r(40,22,7,8,'#7d838d');r(41,20,5,2,'#c9ced6');r(48,4,10,16,'#c9ced6');r(50,7,6,2,'#c8323b');r(52,20,2,10,'#7d838d')},
 lounge:r=>{r(6,18,22,12,'#c9ced6');for(let x=7;x<28;x+=3)r(x,18,1,12,'#a7adb5');r(36,24,14,6,'#c8323b');r(37,21,12,3,'#3b6fd1');r(38,18,10,3,'#f2c14e')},
 cellar:r=>{for(let x=4;x<60;x+=4)r(x,4,1,26,'#7d838d');for(let y=4;y<30;y+=4)r(4,y,56,1,'#7d838d');r(20,20,14,10,'#b08a5a');r(22,18,10,3,'#c9a46a');r(44,14,6,5,'#f2c14e')},
 balcony:r=>{r(4,6,8,8,'#c9ced6');r(7,9,2,2,'#7d838d');r(14,2,8,8,'#c9ced6');r(17,5,2,2,'#7d838d');r(46,22,6,2,'#3a3f47');r(48,20,1,2,'#f4efe6')}};
const FLAT_DRAW:Dict<(r:FlatR,lv:number)=>void>={
 room:(r,lv)=>{r(6,22,26,5,'#8c5a34');r(6,19,26,4,'#e9ecef');r(14,19,18,4,'#3b6fd1');r(7,17,6,3,'#f4efe6');r(7,27,2,3,'#6b4a2f');r(29,27,2,3,'#6b4a2f');
  r(50,6,10,24,'#b08a5a');r(51,18,2,2,'#f2c14e');r(46,12,2,2,'#c9ced6');r(46,14,1,6,'#c8323b');
  if(lv>=2)r(57,16,3,3,'#c9ced6');if(lv>=3){r(19,5,14,10,'#f4efe6');r(20,6,12,8,'#5fb86c');r(24,8,4,4,'#f2c14e')}
  if(lv>=4){r(35,18,12,12,'#6b4a2f');r(43,12,4,18,'#6b4a2f');r(35,16,3,4,'#5a3d26')}if(lv>=5){r(4,30,30,2,'#c8323b');r(2,10,1,20,'#3a3f47');r(0,8,5,3,'#f2c14e')}},
 bench:(r,lv)=>{r(6,18,34,3,'#b08a5a');r(7,21,2,9,'#8c5a34');r(37,21,2,9,'#8c5a34');r(10,14,6,4,'#7d838d');r(9,13,8,1,'#a7adb5');
  if(lv>=2){r(8,3,30,10,'#c9a46a');for(let x=10;x<38;x+=3)for(let y=5;y<13;y+=3)r(x,y,1,1,'#8c5a34')}
  if(lv>=3){r(12,4,1,8,'#8c5a34');r(10,4,5,2,'#7d838d');r(20,4,1,8,'#c9ced6');r(19,4,3,2,'#c9ced6');r(26,6,9,4,'#c9ced6');r(34,5,2,6,'#8c5a34')}
  if(lv>=4){r(26,13,10,5,'#3a3f47');r(33,14,2,2,'#f2c14e');r(27,14,4,1,'#c9ced6')}if(lv>=5){r(48,2,1,8,'#3a3f47');r(45,10,7,3,'#f2c14e');r(44,13,9,1,'#fff2a8')}},
 tank:(r,lv)=>{r(8,24,36,6,'#3a3f47');r(8,8,36,16,'#2a6f9e');r(8,8,36,2,'#9fd3ff');r(8,22,36,2,'#c9a46a');r(7,8,1,16,'#c9ced6');r(44,8,1,16,'#c9ced6');
  const F=[[12,12,'#f28c28'],[26,16,'#f2c14e'],[35,11,'#c8323b'],[16,18,'#5fb86c'],[31,19,'#c58cf2']];for(let i=0;i<Math.min(lv,5);i++){const[x,y,c]=F[i] as any;r(x,y,3,2,c);r(x-1,y,1,2,c);r(x+2,y,1,1,'#0b110e')}
  if(lv>=2)for(const[x,y]of [[14,10],[29,12],[22,9]])r(x,y,1,1,'#cfe8f5');if(lv>=4)r(8,6,36,2,'#c58cf2');if(lv>=5){r(38,14,2,8,'#2f8a4a');r(40,16,2,6,'#5fb86c');r(11,16,2,6,'#2f8a4a')}},
 boxes:(r,lv)=>{const n=[1,2,2,3,3][lv-1]||1;for(let i=0;i<n;i++){const x=4+i*19;r(x,24,16,5,'#8c5a34');r(x,24,16,1,'#b08a5a');const h=3+lv*2;
   for(const dx of [3,8,13]){r(x+dx,24-h,1,h,'#2f8a4a');r(x+dx-1,24-h+1,3,2,'#5fb86c');if(lv>=2)r(x+dx+1,24-h+3,2,2,'#c8323b')}}
  if(lv>=4)for(let x=4;x<60;x+=6)r(x,4,1,10,'#b08a5a');if(lv>=5){r(54,6,1,18,'#2f8a4a');r(52,3,5,4,'#f2c14e');r(53,4,3,2,'#8c5a34')}},
 kitchen:(r,lv)=>{r(4,20,28,10,'#c9ced6');r(17,22,1,8,'#7d838d');r(8,18,6,2,'#1a1a1a');r(18,18,6,2,'#1a1a1a');r(36,6,12,24,'#e9ecef');r(36,16,12,1,'#a7adb5');r(46,9,1,5,'#7d838d');r(46,19,1,6,'#7d838d');
  if(lv>=2){r(8,14,7,4,'#7d838d');r(10,11,1,2,'#e9ecef');r(13,10,1,2,'#e9ecef')}if(lv>=3)r(44,17,2,3,'#f2c14e');
  if(lv>=4){r(4,8,28,1,'#8c5a34');for(const[x,c]of [[6,'#c8323b'],[11,'#f2c14e'],[16,'#5fb86c'],[21,'#f28c28']] as any)r(x,5,3,3,c)}if(lv>=5){r(6,1,20,3,'#a7adb5');r(10,0,12,1,'#7d838d')}},
 trophy:(r,lv)=>{r(10,3,30,27,'#6b4a2f');r(12,5,26,23,'#2b3a4a');const sh=Math.min(lv+1,4),gap=Math.floor(23/sh);for(let i=1;i<=sh;i++)r(12,5+i*gap-1,26,1,'#8c5a34');
  const t=flatTroph(),cols=['#f2c14e','#c9ced6','#f28c28'];let n=0;for(let i=1;i<=sh&&n<t;i++)for(let x=14;x<36&&n<t;x+=5,n++){const y=5+i*gap-1;r(x,y-4,3,3,cols[n%3]);r(x+1,y-1,1,1,cols[n%3])}
  if(lv>=4){r(24,5+gap-6,3,5,'#b0703a')}if(lv>=5){r(10,1,30,2,'#f2c14e');r(12,3,26,1,'#fff2a8')}},
 gym:(r,lv)=>{r(40,4,16,26,'#b08a5a');r(42,6,12,24,'#3a2d24');r(40,9,16,1,'#c9ced6');r(8,25,5,5,'#3b6fd1');r(9,24,3,1,'#7d838d');r(15,25,5,5,'#c8323b');r(16,24,3,1,'#7d838d');
  if(lv>=2){r(45,10,6,10,'#6b8a4a');r(47,10,2,2,'#4a6334')}if(lv>=3)r(4,28,30,2,'#5fb86c');if(lv>=4){r(24,22,1,8,'#c8323b');r(28,22,1,8,'#c8323b');r(24,21,5,1,'#c8323b')}
  if(lv>=5){r(20,5,12,14,'#a7adb5');r(21,6,10,12,'#cfe8f5');r(22,7,3,2,'#ffffff')}}};
function flatSvg(){const T=flatSt(),out:string[]=[];
 const say=FLAT_SLOTS.map(S=>{const x=T[S.k];return `${S.n}: ${!flatOpen(S.k)?'locked':x&&FLAT[x.k]?`${FLAT[x.k].n}, step ${x.lv}`:'empty'}`}).join('; ');
 if(stWood()&&typeof document!=='undefined')return flatPicW(say); /* Pinboard: the 256x144 pixel picture (22b-flat-wide.ts) */
 for(const S of FLAT_SLOTS){const P=FLAT_PANEL[S.k],r:FlatR=(x,y,w,h,c)=>{out.push(`<rect x="${P.x+x}" y="${P.y+y}" width="${w}" height="${h}" fill="${c}"/>`)};
  r(0,0,64,40,P.wall);r(0,32,64,8,P.floor);
  if(S.k==='balcony'){for(let i=0;i<14;i++)r((i*23)%62+1,(i*13)%28+1,1,2,'#9fb3c6');r(0,26,64,2,'#3a3f47');for(let x=2;x<64;x+=5)r(x,28,1,4,'#3a3f47')} /* drizzle and the railing */
  if(S.k==='cellar')r(0,0,64,1,'#5fb86c'); /* the lawn above the cellar */
  if(!flatOpen(S.k)){r(0,0,64,40,'#0b110e');r(28,18,8,7,'#7d838d');r(29,14,6,5,'#7d838d');r(30,15,4,4,'#0b110e');r(31,20,2,3,'#0b110e');continue}
  const x=T[S.k];const sub:FlatR=(a,b,w,h,c)=>r(a+2,b+2,w,h,c);if(x&&FLAT_DRAW[x.k])FLAT_DRAW[x.k](sub,x.lv);else FLAT_BASE[S.k](sub)}
 return `<svg class="flatpic" viewBox="0 0 134 86" shape-rendering="crispEdges" role="img" aria-label="${esc('The Pruitt flat. '+say)}" style="width:100%;max-width:536px;background:#1b1a18;border:2px solid #0b110e;image-rendering:pixelated">${out.join('')}</svg>`}
