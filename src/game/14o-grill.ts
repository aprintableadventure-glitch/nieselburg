/* ---------- N8 part 5 (20.12.2026): Glück's Grill, Uwe Glück's grill house (TEN.grill in 10-tenants.ts, city applicant for unit 3) ----------
   Uwe grills fish, prawns, mystery meat and garden herbs into boxed meals (GL[].out boxes per batch, for the ingredients and coins).
   A box keeps: it does not go off, takes no pocket and does not heal. You pick ONE kind (st.gl.sel); one box is open at a time and its
   bonus counts for GL_FIGHTS fights (every new foe is one fight); then the next box of the chosen kind opens on its own.
   Every box gives several small bonuses at once. Where it fits in:
   - Walentino pocket meal: heals, one bonus while portions are left in the pocket
   - "Before the fight" plate: one or two big bonuses for some minutes of fighting
   - Glück's Grill box: three to five small bonuses, counted in fights, made in batches by the shop
   Bonus values grow with the shop level like percent values on gear (TEN_GROW.pct, level 10 x1.72). All values live in GL. */
const GL:Dict<{n:string,lv:number,ing:Dict<number>,c:number,out:number,b:Dict<number>,col:string,d:string}>={
 wrap:{n:'Harbour Fish Wrap',lv:1,ing:{fish:2,basil:1},c:80,out:5,b:{hpP:.03,regenP:.0005,accP:.03},col:'#9fb8c2',d:'Grilled fish, basil and a flatbread that has seen things. Wrapped in foil, it keeps for ever.'},
 skewer:{n:'Chilli Prawn Skewers',lv:2,ing:{prawns:2,chilli:1},c:120,out:5,b:{dmgP:.03,accP:.03,aspd:.02},col:'#f08a7a',d:'Prawns on a stick with enough chilli to clear a blocked nose across the street.'},
 bun:{n:'Rosemary Fish Bun',lv:4,ing:{fish:3,rosemary:1,flour:1},c:200,out:5,b:{defP:.04,hpP:.03,ls:.005},col:'#6f8f6a',d:'A crusty bun, a whole grilled fish and a sprig of rosemary that Uwe calls “the garnish of champions”.'},
 mixed:{n:'Mixed Grill Box',lv:6,ing:{meat:3,fish:2,chilli:1,rosemary:1},c:350,out:5,b:{dmgP:.03,hpP:.03,defP:.03,accP:.03},col:'#a85a3a',d:'A bit of everything on the grill, in a box with a lid that does not close. Nobody asks what the meat is.'},
 lucky:{n:'Glück’s Lucky Platter',lv:8,ing:{prawns:2,fish:2,basil:1,rosemary:1,chilli:1},c:600,out:5,b:{dmgP:.04,hpP:.04,accP:.03,evaP:.03,rare:.05},col:'#f2c14e',d:'The house special. Uwe says it brings luck. His name means luck. He has had very little of it, but the platter is excellent.'}};
const GL_FIGHTS=40,GL_MAX=200;
const glSt=():{n:Dict<number>,sel:string|null,on:string|null,left:number}=>st.gl||(st.gl={n:{},sel:null,on:null,left:0});
const glLv=()=>{const t=st.ten&&st.ten.t&&st.ten.t.grill;return t?t.lv:0};
const glHere=()=>(st.ten.slots||[]).includes('grill');
/* the bonus of one box at the shop's current level (the box keeps; the shop level counts while it is open) */
const glB=(id:string,lv=glLv()):Dict<number>=>{const f=1+TEN_GROW.pct*(Math.max(1,lv)-1);return Object.fromEntries(Object.entries(GL[id].b).map(([k,v])=>[k,Math.round(v*f*1e5)/1e5]))};
/* the open box's bonus for stats() (none without the shop in a unit) */
const glE=()=>{const G=st.gl;return G&&G.on&&GL[G.on]&&glHere()?glB(G.on):null};
/* called by spawn(): every new foe is one fight of the open box; an empty box makes room for the next one of the chosen kind */
function glFight(){const G=st.gl;if(!G||!glHere())return;
 if(G.on&&!(G.left>0)){G.on=null;SC=null}
 if(!G.on&&G.sel&&GL[G.sel]){if((G.n[G.sel]||0)>0){G.n[G.sel]--;G.on=G.sel;G.left=GL_FIGHTS;SC=null}else{note(`No more ${GL[G.sel].n.toLowerCase()} boxes. Uwe can grill more.`,'bad',true);G.sel=null}}
 if(G.on)G.left--}
const glHas=(P)=>Object.entries(P.ing).every(([k,n]:[string,number])=>ingHave(k)>=n);
function glCook(id:string):string{const P=GL[id],G=glSt(),lv=glLv();if(!P||lv<P.lv)return '';const room=GL_MAX-(G.n[id]||0);if(room<=0)return `Your shelf of ${P.n.toLowerCase()} is full (${GL_MAX}).`;
 if(!glHas(P)||st.coins<P.c)return '';for(const[k,n]of Object.entries(P.ing))if(k==='meat')st.meat-=n;else st.stock[k]-=n;coin(-P.c,'shops');
 const n=Math.min(room,P.out);G.n[id]=(G.n[id]||0)+n;st.cnt.craft.grill=(st.cnt.craft.grill||0)+1;if(!G.sel)G.sel=id;
 return `Uwe grills ${n} × ${P.n}. He wipes the counter with a cloth that has never been washed and tells you it adds flavour.`}
const glText=(id:string,lv=glLv())=>effJoin(effL(glB(id,lv)));
/* stage: one line under the food while a box is open */
const glLine=()=>{const G=st.gl;return G&&G.on&&GL[G.on]&&glHere()?`<div class="nums" style="color:${GL[G.on].col}">${esc(GL[G.on].n)}: ${glText(G.on)} · ${G.left} fights left</div>`:''};
function glGoods(lv:number):string{const G=glSt(),on=G.on&&GL[G.on]?G.on:null;
 return `<div class="card stackv"><div class="row"><h3 style="flex:1">The grill</h3><span class="nums">${on?`Open: <b>${esc(GL[on].n)}</b> · ${G.left} fights left`:'no box open'}</span></div>
  <p class="mute small">Uwe grills boxed meals in batches of ${GL.wrap.out}. They keep, take no pocket and do not heal. Choose one kind: one box is open at a time and its bonuses count for ${GL_FIGHTS} fights, then the next box opens on its own. Works next to your pocket meal and the “Before the fight” plate. Stronger with every shop level (+8% per level, now ×${(1+TEN_GROW.pct*(lv-1)).toFixed(2)}). Up to ${GL_MAX} boxes of each kind.</p>
  ${Object.entries(GL).map(([id,P])=>{const open=lv>=P.lv,have=G.n[id]||0,can=open&&glHas(P)&&st.coins>=P.c&&have<GL_MAX,sel=G.sel===id;
   return `<div class="slot"${sel?' style="border-left:4px solid '+P.col+'"':''}>${spr('plate',28,{y:P.col})}<div style="flex:1"><b>${open?esc(P.n):'???'}</b>${sel?' <span class="tag" style="color:'+P.col+'">CHOSEN</span>':''} <span class="mute small">${open?`${have} ${have===1?'box':'boxes'}`:`from level ${P.lv}`}</span>${open?`<div class="nums">${esc(P.d)} Per box: ${glText(id,lv)}.</div><div class="nums">${Object.entries(P.ing).map(([k,n])=>`${n}× ${esc(ingName(k))} (${ingHave(k)})`).join(', ')}</div>`:''}</div>
   ${open?`<div class="stackv" style="gap:4px;min-width:120px"><button class="${sel?'on':''}" data-a="glsel" data-v="${sel?'':id}" ${have||sel?'':'disabled'}>${sel?'Stop':'Choose'}</button><button class="go" data-a="glcook" data-v="${id}" ${can?'':'disabled'}><span class="cost ${st.coins>=P.c?'':'no'}">Grill · ${money(P.c)} c</span></button></div>`:''}</div>`}).join('')}
  <p class="mute small">Fish and prawns come from Morna or the fountain, the herbs only from Mrs Annen’s garden.</p></div>`}
