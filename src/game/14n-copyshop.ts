/* ---------- N8 part 4 (20.12.2026): CopyFix, Norbert's copy shop (TEN.copy in 10-tenants.ts, city applicant for unit 3) ----------
   Norbert prints paperwork in batches (KF[].out sheets for materials and coins). You load ONE kind into your tray (st.kf.on); at the start of
   every fight one sheet is handed to the foe (st.c.kf) and weakens it for that fight. Mode st.kf.b: 0 = every foe, 1 = bosses only.
   - acc:  the foe reads the flyer instead of aiming: its Accuracy x(1-v)
   - slow: a parking ticket to argue about: its attacks come slower (v adds to the slow divisor like eslow)
   - dmg:  a noise complaint makes it hold back: its hits x(1-v)
   - hp:   an eviction notice: it starts the fight with v less life
   - all:  a final demand: acc, slow and dmg at once, each at v
   v grows with the shop level like percent values on gear (TEN_GROW.pct, level 10 x1.72). Bosses read the small print: every effect is
   halved on bosses (KF_BOSS), except parking tickets, which slow a boss fully. Sheets pile up to KF_MAX per kind. All values live in KF. */
const KF:Dict<{n:string,lv:number,k:string,v:number,out:number,m:Dict<number>,c:number,ic:string,col:string,d:string}>={
 flyer:{n:'Lost Cat Flyers',lv:1,k:'acc',v:.1,out:50,m:{plank:2,rags:1},c:60,ic:'clipboard',col:'#f2c14e',d:'Have you seen Mr Whiskers? The foe stops to look.'},
 ticket:{n:'Parking Tickets',lv:2,k:'slow',v:.08,out:50,m:{plank:2,battery:1},c:100,ic:'card',col:'#c8323b',d:'Nobody walks past a parking ticket. It has to be argued with first.'},
 noise:{n:'Noise Complaints',lv:4,k:'dmg',v:.08,out:50,m:{plank:3,cable:2},c:180,ic:'clipboard',col:'#9fd3ff',d:'A formal complaint about the noise. The foe tries to fight more quietly.'},
 evict:{n:'Eviction Notices',lv:6,k:'hp',v:.06,out:50,m:{plank:4,board:2,battery:1},c:320,ic:'clipboard',col:'#f4efe6',d:'Fourteen days to leave. The foe starts packing in the middle of the fight.'},
 demand:{n:'Final Demands',lv:8,k:'all',v:.06,out:50,m:{plank:5,board:3,battery:2,cable:2},c:600,ic:'card',col:'#e05a3a',d:'Red letters, three exclamation marks. Everything about the foe gets a little worse.'}};
const KF_MAX=500,KF_BOSS=.5;
const KF_TXT={acc:'Accuracy',slow:'attack speed',dmg:'damage',hp:'life',all:'Accuracy, attack speed and damage'};
const kfSt=()=>st.kf||(st.kf={n:{},on:null,b:0});
const kfLv=()=>{const t=st.ten&&st.ten.t&&st.ten.t.copy;return t?t.lv:0};
/* the strength of one sheet at the shop's current level (a sheet's paper does not age; the shop level counts when it is handed over) */
const kfV=(id:string,lv=kfLv())=>Math.round(KF[id].v*(1+TEN_GROW.pct*(Math.max(1,lv)-1))*1e4)/1e4;
/* what one sheet does to this foe: per effect key a value (bosses halved, parking tickets excepted) */
function kfFx(id:string,boss:boolean):Dict<number>{const P=KF[id],v=kfV(id),h=(k:string)=>boss&&k!=='slow'?v*KF_BOSS:v;
 return P.k==='all'?{acc:h('acc'),slow:h('slow'),dmg:h('dmg')}:{[P.k]:h(P.k)}}
const kfDesc=(id:string,lv=kfLv())=>{const P=KF[id],v=kfV(id,lv);return P.k==='hp'?`the foe starts with ${pct(v)} less life`:P.k==='slow'?`the foe attacks ${pct(v)} slower`:`the foe’s ${KF_TXT[P.k]} −${pct(v)}`};
/* the effect value on the current fight (0 without a sheet) */
const kfOn=(k:string)=>{const c=st.c;return c&&c.kf&&c.kf[k]||0};
/* called by spawn(): hand one sheet to the new foe */
function kfHand(boss:boolean){if(st.c.kf)st.c.kf=st.c.kfn=null;const K=kfSt(),id=K.on;if(!id||!KF[id]||!(st.ten.slots||[]).includes('copy'))return;if(K.b&&!boss)return;
 if(!(K.n[id]>0)){K.on=null;note(`Your tray is empty: no more ${KF[id].n.toLowerCase()}. Norbert can print more.`,'bad',true);return}
 K.n[id]--;const c=st.c;c.kf=kfFx(id,boss);c.kfn=KF[id].n;if(c.kf.hp)c.ehp=Math.max(1,Math.round(c.ehp*(1-c.kf.hp)));c.el=`You hand it: ${KF[id].n.replace(/s$/,'')}`}
function kfPrint(id:string):string{const P=KF[id],K=kfSt(),lv=kfLv();if(!P||lv<P.lv)return '';const room=KF_MAX-(K.n[id]||0);if(room<=0)return `Your ${P.n.toLowerCase()} pile is full (${KF_MAX}).`;
 if(!hasMats(P.m)||st.coins<P.c)return '';payMats(P.m);coin(-P.c,'shops');const n=Math.min(room,P.out);K.n[id]=(K.n[id]||0)+n;st.cnt.craft.copy=(st.cnt.craft.copy||0)+1;
 if(!K.on)K.on=id;return `Norbert prints ${n} ${P.n.toLowerCase()}. He checks the margins on every one.`}
function kfGoods(lv:number):string{const K=kfSt();
 return `<div class="card stackv"><div class="row"><h3 style="flex:1">The print shop</h3><span class="nums">Tray: ${K.on&&KF[K.on]?`<b>${esc(KF[K.on].n)}</b> (${K.n[K.on]||0})`:'empty'}</span></div>
  <p class="mute small">Norbert prints paperwork in batches of ${KF.flyer.out}. Load one kind into your tray: at the start of every fight one sheet goes to the foe and weakens it for that fight. Bosses read the small print, so it only works half as well on them, except parking tickets. Stronger with every shop level (+8% per level, now ×${(1+TEN_GROW.pct*(lv-1)).toFixed(2)}). Up to ${KF_MAX} of each kind.</p>
  <div class="row" style="gap:6px"><span class="small" style="flex:1">Hand out to:</span><button class="${K.b?'':'on'}" data-a="kfmode" data-v="0">Every foe</button><button class="${K.b?'on':''}" data-a="kfmode" data-v="1">Bosses only</button></div>
  ${Object.entries(KF).map(([id,P])=>{const open=lv>=P.lv,have=K.n[id]||0,can=open&&hasMats(P.m)&&st.coins>=P.c&&have<KF_MAX,on=K.on===id;
   return `<div class="slot"${on?' style="border-left:4px solid '+P.col+'"':''}>${spr('ic:'+P.ic,28,{a:P.col,b:dk(P.col),c:lt(P.col)})}<div style="flex:1"><b>${open?esc(P.n):'???'}</b> <span class="mute small">${open?`you have ${have}`:`from level ${P.lv}`}</span>${open?`<div class="nums">${esc(P.d)} Per sheet: ${kfDesc(id,lv)}.</div><div class="nums">${matCost(P.m)}</div>`:''}</div>
   ${open?`<div class="stackv" style="gap:4px;min-width:120px"><button class="${on?'on':''}" data-a="kfload" data-v="${on?'':id}" ${have||on?'':'disabled'}>${on?'Unload':'Load'}</button><button class="go" data-a="kfprint" data-v="${id}" ${can?'':'disabled'}><span class="cost ${st.coins>=P.c?'':'no'}">Print · ${money(P.c)} c</span></button></div>`:''}</div>`}).join('')}</div>`}
