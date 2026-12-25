/* ---------- badges and postcards for the talent web (25.12.2026, Lutz: jewel slots and cluster jewels, notables with one clear purpose, new effects) ----------
   Badge slots sit on side ways of the web (two per direction), postcard slots on the rim between two directions. Both are talents: they cost a point.
   - Badge (k 'b'): 2 to 4 random values from BADGE_AF. Fits every slot.
   - Legend badge (k 'u'): one of BADGE_U. Its rule works on the talents within reach (BADGE_R) of its slot.
   - Postcard (k 'c'): pins its own ring of talents to the slot: small talents, notables from CARD_NOT and slots for the next smaller size.
     Large ones only fit the rim, medium ones also fit the slots of a large one, small ones also those of a medium one. Its talents cost points like all others.
   State: st.wj = {bag:[...], s:{slot id: badge or postcard}}, shared by both talent sets; a slot only works in a set that has learned it.
   webSync() builds the talents of the pinned postcards into N, E, ADJ and RINGS, so the rest of the game treats them like any other talent. */
type WJ=Dict; /* {uid,k,il,af?:[key,value][],u?,sz?,th?,n?,no?:number[],so?,ad?:[key,value]} */
Object.assign(EFF,{
 fifth:v=>`Every ${WX.nth}th hit deals ${moreT(v,'damage')}`,cull:v=>`Foes below ${pct(v)} of their HP drop at once (bosses below ${pct(v/2)})`,warm:v=>`${moreT(v,'damage')} for every ${WX.step}s a fight lasts (up to ${WX.max} times)`,tough:v=>`${pct(v)} less damage taken from attacks while you are below half your HP`,
 reroll:v=>`${pct(v)} of your misses get a second try`,expose:v=>`Every critical hit makes the foe take ${moreT(v,'damage')} (up to ${WX.max} times)`,critHeal:v=>`Critical hits heal ${+(+v).toFixed(2)}% of your Max HP`,
 dodgeSpd:v=>`${incT(v,'attack speed')} for ${WX.dodgeT}s after a dodge`,pace:v=>`${incT(v,'attack speed')} for every ${WX.step}s a fight lasts (up to ${WX.max} times)`,
 dupe:v=>`${pct(v)} chance that an item drops twice`,legP:v=>`${moreT(v,'damage')} for every legend you wear`,savefood:v=>`${pct(v)} chance that eating uses nothing up`,
 dr:v=>`${pct(v)} less damage taken from attacks`,soak:v=>`${pct(v)} of the damage from hits reaches you over ${WX.soakT}s instead of at once`,blkHeal:v=>`Blocking a hit heals ${+(+v).toFixed(2)}% of your Max HP`,thornsP:v=>incT(v,'thorns'),
 overheal:v=>`At full HP your life regeneration fills a shield (up to ${pct(v)} of your Max HP)`,wind2:v=>`Once per fight, when you drop below ${pct(WX.windAt)} HP: heal ${pct(v)} of your Max HP`,fresh:v=>`${moreT(v,'damage')} while you are above ${pct(WX.freshAt)} HP`,skFree:v=>`${pct(v)} chance that a skill costs nothing`});
Object.assign(EFF_SHORT,{thornsP:v=>`${pct(v)} increased thorns`});
/* numbers of the new effects: nth hit, step/max of the stacking ones, seconds, HP limits */
const WX={nth:5,step:5,max:5,dodgeT:3,soakT:4,windAt:.35,freshAt:.75};

/* badges: key, highest value, weight */
const BADGE_AF:[string,number,number][]=[['dmgP',.06,10],['accP',.08,10],['evaP',.08,10],['defP',.09,10],['hpP',.055,10],['gearx',.06,8],['aspd',.03,7],['crit',.015,7],['critX',.08,7],['apen',.035,6],['ls',.005,4],['regenI',.09,7],
 ['bleedC',.035,5],['bleedP',.14,5],['psn',.035,5],['psnP',.14,5],['thornsP',.12,5],['shieldP',.03,5],['blk',.018,4],['resF',.08,5],['resC',.08,5],['resL',.08,5],['resA',.04,4],['skp',.08,5],['rgain',.08,4],['hpdmg',.007,4],['xp',.05,4],['loot',.07,4],['matx',.1,3],['mc',.05,3],['stun',.03,4],['counter',.035,4]];
const BADGE_N=['Plain Badge','Shiny Badge','Collector’s Badge'],BADGE_C=['#9fd6ef','#f2c14e','#f08a4b'],BADGE_R=3.6;
/* legend badges: x = small talents within reach count this much more, per = bonus for every learned talent of that kind within reach,
   leap = the slot counts as next to every talent within reach, alone = bonus while no notable talent within reach is learned */
const BADGE_U:Dict<{n:string,d:string,x?:number,per?:{k:string,e:Dict},leap?:1,alone?:Dict}>={
 month:{n:'Employee of the Month',d:'Every month. Nobody else applied.',x:.5},
 keys:{n:'The Caretaker’s Spare Keys',d:'Every door in the building, and one that is not in the building.',leap:1},
 union:{n:'Union Member',d:'There are more of us than of them. Slightly.',per:{k:'small',e:{dmgP:.012}}},
 swim:{n:'25 Metres Without Crying',d:'Bronze. The gold one was for not crying at all.',per:{k:'small',e:{hpP:.009}}},
 lolly:{n:'I Was Brave at the Dentist',d:'Comes with a lolly. The dentist sells the lollies.',per:{k:'small',e:{resA:.008}}},
 vip:{n:'Very Important Pigeon',d:'Signed by the pigeon.',per:{k:'notable',e:{md:.025}}},
 bus:{n:'Priority Seat',d:'Please offer me your place.',per:{k:'small',e:{evaP:.012}}},
 hermit:{n:'Please Do Not Talk to Me',d:'It works on everyone except the neighbour from the third floor.',alone:{md:.1,dr:.05}}};

/* postcards: PC_SZ = per size (small, medium, large): talents min/max, most notables, ring radius, name */
const PC_SZ=[{lo:2,hi:3,no:1,r:.62,n:'Small Postcard'},{lo:4,hi:6,no:2,r:1.05,n:'Medium Postcard'},{lo:8,hi:12,no:3,r:1.7,n:'Large Postcard'}];
/* themes of medium and small postcards: directions they suit and their small talent */
const PC_TH:Dict<{d:number[],e:Dict}>={might:{d:[0],e:{dmgP:.022}},tet:{d:[0,5],e:{bleedP:.05}},pen:{d:[0,1],e:{apen:.01}},crit:{d:[1],e:{critX:.028}},psn:{d:[1,2],e:{psnP:.05}},sight:{d:[1],e:{accP:.028}},feet:{d:[2],e:{evaP:.028}},tempo:{d:[2],e:{aspd:.009}},claw:{d:[2,4],e:{scrP:.07}},
 finds:{d:[3],e:{loot:.025}},gear:{d:[3],e:{gearx:.02}},plate:{d:[4],e:{defP:.03}},spikes:{d:[4],e:{thornsP:.045}},shield:{d:[4],e:{shieldP:.009}},elem:{d:[4,5],e:{resA:.01}},bulk:{d:[5],e:{hpP:.017}},rest:{d:[5],e:{regenI:.035}},weight:{d:[5,0],e:{hpdmg:.0022}},tricks:{d:[0,1,2,3,4,5],e:{skp:.028}}};
/* small talent of a large postcard, by direction */
const PC_DIR:Dict[]=[{dmgP:.02},{accP:.025},{evaP:.025},{gearx:.018},{defP:.027},{hpP:.015}];
/* the notable talents that only postcards bring: theme, name, values */
const CARD_NOT:[string,string,Dict][]=[
 ['might','Piano on the Third Floor',{dmgP:.12,warm:.012}],['might','Bare Hands, Cold Morning',{fifth:.35}],['tet','Second-Hand Syringe Bin',{bleedP:.4}],['tet','Barbed Doormat',{bleedC:.08,bleedSpd:.12}],
 ['pen','Tin Snips',{apen:.09}],['pen','Straight Through the Paperwork',{trueP:.04}],['crit','Eye Test, Passed',{expose:.02}],['crit','Funny Bone Atlas',{crit:.03,critX:.1}],
 ['psn','Petrol Station Sushi',{psn:.05,psnP:.25}],['psn','Cupboard Under the Sink',{psnMax:2}],['sight','Binoculars for the Neighbours',{reroll:.15}],['sight','The Long Stare',{accDmg:.015}],
 ['feet','Red Light, No Cars',{evaP:.17}],['feet','Puddle Etiquette',{evaDmg:.015}],['tempo','Late for Everything',{aspd:.07}],['tempo','Up the Down Escalator',{pace:.018}],
 ['claw','Someone Else’s Cat',{scratch:.12,scrP:.25}],['claw','Hedge Shortcut',{scrP:.5}],['finds','Two for One, Nobody Looking',{dupe:.08}],['finds','Kerbside Connoisseur',{loot:.15,gearx:.06}],
 ['gear','Car Boot Royalty',{legP:.02}],['gear','Hand-Sewn Logo',{gearx:.2}],['plate','Five Coats of Paint',{defP:.17}],['plate','Ex-Police Van Door',{dr:.04}],
 ['spikes','Broken Glass on the Wall',{thornsP:.3}],['spikes','Wild Bramble Hedge',{thornBleed:.12,thornsArm:.05}],['shield','Shopping Trolley Phalanx',{blk:.05}],['shield','Bubble Wrap Weekend',{shieldP:.08}],
 ['elem','Four Seasons in One Day',{resA:.08}],['elem','Layers, Said Gran',{resA:.04,hpP:.06}],['bulk','Third Helping, Out of Politeness',{hpP:.13}],['bulk','Buttons Under Pressure',{overheal:.1}],
 ['rest','Snooze Button',{wind2:.12}],['rest','Sunday, All Day',{regenI:.2}],['weight','Sat on the Suitcase',{hpdmg:.025}],['weight','A Good Breakfast',{fresh:.08}],['tricks','Free Refill',{skFree:.12}],['tricks','Encore Nobody Wanted',{skp:.18}]];
/* extra value a postcard can put on each of its small talents */
const PC_ADD:[string,number][]=[['dmgP',.009],['accP',.011],['evaP',.011],['defP',.011],['hpP',.007],['resA',.005],['aspd',.003],['regenI',.012],['gearx',.007]];

/* drops: item level a kind starts at, chance per kill (×rare for rare foes, boss for a boss kill) */
const WJ_DROP={badge:{il:35,ch:1/1200,rare:8,boss:.3},card:{il:120,ch:1/2500,rare:8,boss:.2},u:.05,uil:90,cap:40,sell:[15,40,90,150]};
/* the first win against these bosses always brings one */
const WJ_GIFT:Dict<string>={bigred:'b',pidge:'b',eileen:'c3',gaz:'u'};
const wjBag=():WJ[]=>st.wj.bag,wjIn=(id:string):WJ|undefined=>st.wj.s[id];
const wjNew=(x:Dict):WJ=>({uid:st.nid++,...x});
function wPick<T>(L:T[],w:(x:T)=>number):T{let t=0;for(const x of L)t+=w(x);let r=R()*t;for(const x of L)if((r-=w(x))<0)return x;return L[L.length-1]}
/* values reach their full height at item level 350; every roll is 70-100% of what the level allows */
const wjRoll=(max:number,il:number)=>Math.round(max*(.5+.5*Math.min(1,il/350))*(.7+.3*R())*1e4)/1e4;
function rollBadge(il:number):WJ{const n=2+(R()<.4?1:0)+(R()<.2?1:0),af:[string,number][]=[];while(af.length<n){const a=wPick(BADGE_AF.filter(q=>!af.some(z=>z[0]===q[0])),q=>q[2]);af.push([a[0],wjRoll(a[1],il)])}return wjNew({k:'b',il,af})}
function rollBadgeU():WJ{const L=Object.keys(BADGE_U);return wjNew({k:'u',u:L[fl(R()*L.length)]})}
/* notables a postcard of this size and theme can carry (large: th = direction) */
const cardPool=(sz:number,th:any)=>CARD_NOT.map((_,i)=>i).filter(i=>sz===3?PC_TH[CARD_NOT[i][0]].d.includes(+th):CARD_NOT[i][0]===th);
function rollCard(il:number,sz?:number):WJ{sz=sz||(il<150?1+fl(R()*2):R()<.4?1:R()<.6?2:3);const Z=PC_SZ[sz-1],ths=Object.keys(PC_TH),th=sz===3?fl(R()*6):ths[fl(R()*ths.length)],P0=cardPool(sz,th),no:number[]=[];
 const k=Math.min(Z.no,1+(R()<.45?1:0)+(R()<.2?1:0));while(no.length<k&&P0.length)no.push(P0.splice(fl(R()*P0.length),1)[0]);
 const so=sz===3?1+(R()<.4?1:0):sz===2&&R()<.5?1:0,n=Math.max(no.length+so+1,Z.lo+fl(R()*(Z.hi-Z.lo+1)));let ad:any=null;if(R()<.5){const e=cardSmE({sz,th}),L=PC_ADD.filter(a=>!e[a[0]]),a=L[fl(R()*L.length)];ad=[a[0],wjRoll(a[1],il)]}
 return wjNew({k:'c',il,sz,th,n,no,so,ad})}
const cardSmE=(J:Dict):Dict=>J.sz===3?PC_DIR[+J.th]:J.sz===1?Object.fromEntries(Object.entries(PC_TH[J.th].e).map(([k,v])=>[k,v*1.3])):PC_TH[J.th].e;
const wjName=(J:WJ)=>J.k==='u'?BADGE_U[J.u].n:J.k==='c'?`${PC_SZ[J.sz-1].n}: ${J.sz===3?BR[J.th].n:WTH[J.th].n}`:BADGE_N[Math.min(2,J.af.length-2)];
const wjCol=(J:WJ)=>J.k==='u'?UNQ.legendary.c:J.k==='c'?J.sz===3?BR[J.th].c:'#e8c088':BADGE_C[Math.min(2,J.af.length-2)];
const wjE=(J:WJ):Dict=>J.k==='b'?Object.fromEntries(J.af):{};
/* what a badge or postcard does, one text per line */
const wjTxt=(e:Dict)=>Object.entries(e).map(([k,v])=>`<span title="${esc(EFF[k](v).replace(/<[^>]*>/g,''))}">${effShort(k,v)}</span>`);
const wjOne=(e:Dict)=>effJoin(Object.entries(e).map(([k,v])=>effShort(k,v))); /* several values in one line */
function wjLines(J:WJ):string[]{if(J.k==='b')return wjTxt(wjE(J));
 if(J.k==='u'){const u=BADGE_U[J.u];return u.x?[`Small talents within reach of its slot count ${pct(u.x)} more`]:u.leap?['Its slot counts as next to every talent within reach (not keystones)']:u.per?[`${effJoin(effL(u.per.e))} for every learned ${u.per.k} talent within reach of its slot`]:[`While no notable talent within reach is learned: ${effJoin(effL(u.alone))}`]}
 const e={...cardSmE(J)};if(J.ad)e[J.ad[0]]=(e[J.ad[0]]||0)+J.ad[1];
 return[`Adds a ring of ${J.n} talents`,`Small talents: ${wjOne(e)}`,...J.no.map(i=>`<b>${esc(CARD_NOT[i][1])}</b>: ${wjOne(CARD_NOT[i][2])}`),...(J.so?[`${J.so} slot${J.so>1?'s':''} for a ${PC_SZ[J.sz-2].n.toLowerCase()} or a badge`]:[])]}
const wjSell=(J:WJ)=>WJ_DROP.sell[J.k==='u'?3:J.k==='c'?J.sz-1:Math.min(2,J.af.length-2)];
function wjAdd(J:WJ):string{const B=wjBag();B.push(J);hint(J.k==='c'?'postcards':'badges');if(B.length<=WJ_DROP.cap)return '';let w=0;B.forEach((x,i)=>{if(wjSell(x)<wjSell(B[w]))w=i});const x=B.splice(w,1)[0],c=wjSell(x);coin(c,'sell');return ` (tin full, sold ${wjName(x)})`}
/* one kill: badges and postcards; got = the drop texts of the kill note */
function webDrop(m:Dict,boss:boolean,rare:boolean,il:number,f:number,got:string[]){const D=WJ_DROP,put=(J:WJ)=>{{const c=st.cnt as Dict;c.wj=(c.wj||0)+1};got.push(wjName(J)+wjAdd(J))};
 for(const[k,Q]of[['b',D.badge],['c',D.card]] as [string,typeof D.badge][])if(il>=Q.il&&R()<(boss?Q.boss:Q.ch*(rare?Q.rare:1))*f)put(k==='c'?rollCard(il):il>=D.uil&&R()<D.u?rollBadgeU():rollBadge(il));
 if(boss)wjGift(m.id,il,got)}
function wjGift(id:string,il:number,got:string[]){const g=WJ_GIFT[id];if(!g||st.flags['wj_'+id])return;st.flags['wj_'+id]=1;const J=g==='b'?rollBadge(il):g==='u'?rollBadgeU():rollCard(il,3);got.push(wjName(J)+wjAdd(J))}

/* ---------- pinned postcards become talents ---------- */
let WJ_FOR:Dict|null=null,WJ_REV=0;const WJ_DYN:string[]=[],ADJ_0:Dict<string[]>={},WJ_E0=E.length,WJ_R0=RINGS.length;
/* talents within reach of a slot (small and notable ones) */
const wjReach=(id:string):string[]=>{const s=N[id];return s?Object.values(N).filter((n:any)=>(n.k==='small'||n.k==='notable')&&Math.hypot(n.x-s.x,n.y-s.y)<=BADGE_R*U).map((n:any)=>n.id):[]};
let WJ_NEAR:Dict<string[]>={};const wjNear=(id:string)=>WJ_NEAR[id]||(WJ_NEAR[id]=wjReach(id));
function webSync(){if(!st.wj)st.wj={bag:[],s:{}};if(!Object.keys(ADJ_0).length)for(const k in ADJ)ADJ_0[k]=ADJ[k].slice();
 for(const id of WJ_DYN)delete N[id];WJ_DYN.length=0;E.length=WJ_E0;RINGS.length=WJ_R0;for(const k in ADJ)delete ADJ[k];for(const k in ADJ_0)ADJ[k]=ADJ_0[k].slice();WJ_NEAR={};
 const link=(a:string,b:string,arc=0)=>{E.push([a,b,arc]);(ADJ[a]=ADJ[a]||[]).push(b);(ADJ[b]=ADJ[b]||[]).push(a)},put=(id,x,y,k,n,e,c,dr)=>{addN(id,x,y,k,n,e,c).dr=dr;WJ_DYN.push(id)};
 /* a postcard on slot id; h = the way it points */
 const pin=(id:string,h:number)=>{const J=wjIn(id),s=N[id];if(!J||!s)return;if(J.k!=='c')return;if(J.sz>(s.sz||0)){wjBag().push(J);delete st.wj.s[id];return}
  const Z=PC_SZ[J.sz-1],r=Z.r*U,cx=s.x+(r+1.15*U)*Math.cos(h),cy=s.y+(r+1.15*U)*Math.sin(h),c=wjCol(J),sm={...cardSmE(J)};if(J.ad)sm[J.ad[0]]=(sm[J.ad[0]]||0)+J.ad[1];
  /* places on the ring: 0 faces the slot; slots at the sides (large) or the far end, notables spread over the rest */
  const at:Dict<string>={},n=J.n,sk=J.sz===3?[Math.round(n/4),n-Math.round(n/4)]:[Math.floor(n/2)];sk.slice(0,J.so).forEach((k,i)=>at[k]='s'+i);
  const free=Array.from({length:n-1},(_,k)=>k+1).filter(k=>!at[k]).sort((a,b)=>Math.abs(b-n/2)<Math.abs(a-n/2)?1:-1);J.no.forEach((no,i)=>{const far=free.filter(k=>!at[k]&&![k-1,k+1].some(q=>(at[q]||'')[0]==='n'));const k=(far.length?far:free.filter(q=>!at[q]))[0];if(k!=null)at[k]='n'+no});
  const mem:string[]=[],sub:[string,number][]=[];
  for(let k=0;k<n;k++){const a=h+Math.PI+k*2*Math.PI/n,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),w=at[k]||'';
   if(w[0]==='s'){const q=id+(J.sz===3?(k<n/2?'a':'b'):'c');put(q,x,y,'socket','Postcard Slot',{},'#e8c088',s.dr);N[q].sz=J.sz-1;mem.push(q);const side=Math.atan2(y-cy,x-cx);sub.push([q,J.sz===3?Math.atan2(Math.sin(side)+.75*Math.sin(h),Math.cos(side)+.75*Math.cos(h)):side])}
   else{const q=id+':'+k;if(w[0]==='n'){const C=CARD_NOT[+w.slice(1)];put(q,x,y,'notable',C[1],C[2],c,s.dr)}else put(q,x,y,'small',J.sz===3?BR[J.th].n:WTH[J.th].n,sm,c,s.dr);mem.push(q)}}
  link(id,mem[0]);if(n>2)mem.forEach((q,k)=>link(q,mem[(k+1)%n],r));else for(let k=1;k<n;k++)link(mem[k-1],mem[k],r);RINGS.push({x:Math.round(cx),y:Math.round(cy),r,c,th:J.sz===3?'':J.th});for(const[q,a]of sub)pin(q,a)};
 for(const n of Object.values(N) as Dict[])if(n.k==='socket'&&n.sz===3)pin(n.id,Math.atan2(n.y,n.x));
 for(const id of Object.keys(st.wj.s)){const J=st.wj.s[id];if(!N[id]){wjBag().push(J);delete st.wj.s[id];continue} /* its slot is gone: back into the tin */
  if(J.k==='u'&&BADGE_U[J.u].leap)for(const y of wjNear(id))if(!(ADJ[id]||[]).includes(y)){ADJ[id].push(y);ADJ[y].push(id)}}
 WJ_FOR=st.wj;WJ_REV++;SC=null}
/* after a change: talents that no longer hang together are given back, in both sets */
function webPrune():number{let n=0;const cut=(t:Dict)=>{const s=treeReach(t);for(const k in t)if(!s[k]){delete t[k];n++}};cut(st.tree);if(st.talt&&st.talt.tree)cut(st.talt.tree);SC=null;return n}
const wjFits=(id:string,J:WJ)=>!!N[id]&&N[id].k==='socket'&&(J.k!=='c'||J.sz<=(N[id].sz||0));
function wjTake(id:string):number{const J=wjIn(id);if(!J)return 0;delete st.wj.s[id];wjBag().push(J);webSync();return webPrune()}
function wjPut(id:string,uid:number):boolean{const B=wjBag(),i=B.findIndex(x=>x.uid===uid);if(i<0||!wjFits(id,B[i]))return false;const J=B.splice(i,1)[0];if(wjIn(id)){B.push(wjIn(id)!);delete st.wj.s[id];webSync()}st.wj.s[id]=J;webSync();webPrune();return true}
/* learned talents in both sets */
const webSpent=()=>[st.tree,(st.talt||{}).tree||{}].reduce((a,t)=>a+Object.keys(t).filter(k=>t[k]&&k!=='S').length,0);
/* all values of the learned web: talents plus badges */
function webE():Dict{if(WJ_FOR!==st.wj||!st.wj)webSync();const t:Dict={},add=(e:Dict,f=1)=>{for(const[k,v]of Object.entries(e))t[k]=(t[k]||0)+(v as number)*f},more:Dict<number>={};
 for(const id in st.wj.s){const J=st.wj.s[id];if(!st.tree[id])continue;if(J.k==='b')add(wjE(J));else if(J.k==='u'){const u=BADGE_U[J.u],L=wjNear(id).filter(x=>st.tree[x]);if(u.x)for(const x of L)if(N[x].k==='small')more[x]=(more[x]||0)+u.x;if(u.per){const n=L.filter(x=>N[x].k===u.per!.k).length;if(n)add(u.per.e,n)}if(u.alone&&!L.some(x=>N[x].k==='notable'))add(u.alone)}}
 for(const id in st.tree)if(st.tree[id]&&N[id])add(N[id].e,1+(more[id]||0));return t}
/* a loaded save: only well-formed badges and postcards stay */
function wjLoad(o:any){const ok=(J:any)=>J&&typeof J==='object'&&(J.k==='b'?Array.isArray(J.af)&&J.af.length>1&&J.af.every((a:any)=>Array.isArray(a)&&EFF[a[0]]&&Number.isFinite(a[1])):J.k==='u'?!!BADGE_U[J.u]:J.k==='c'&&PC_SZ[J.sz-1]&&(J.sz===3?!!BR[J.th]:!!PC_TH[J.th])&&J.n>=2&&J.n<=12&&Array.isArray(J.no)&&J.no.every((i:any)=>CARD_NOT[i]));
 const s:Dict={};for(const k in (o&&o.s)||{})if(ok(o.s[k]))s[k]=o.s[k];st.wj={bag:((o&&o.bag)||[]).filter(ok),s};webSync()}

/* ---------- badges and postcards on the Talents tab ---------- */
/* one badge or postcard as a row: title, what it does, buttons */
const wjRow=(J:WJ,btn:string)=>`<div class="mopt"><div class="small"><b style="color:${wjCol(J)}">${esc(wjName(J))}</b>${J.k==='u'?` <span class="mute">${esc(BADGE_U[J.u].d)}</span>`:''}${wjLines(J).map(x=>`<div>${x}</div>`).join('')}</div>${btn}</div>`;
const wjOrder=(a:WJ,b:WJ)=>wjSell(b)-wjSell(a)||(b.il||0)-(a.il||0);
/* how many learned talents of this set would no longer hang together if the slot were empty: those on a postcard's ring,
   and those that only the spare keys link to the web */
function wjLost(id:string):number{const J=wjIn(id);if(!J||J.k==='b')return 0;const ring=new Set(J.k==='c'?WJ_DYN.filter(k=>k.startsWith(id)&&k!==id):[]),
 real=new Set<string>();for(const[a,b]of E as [string,string][]){if(a===id)real.add(b);if(b===id)real.add(a)}
 const cut=(a:string,b:string)=>ring.has(b)||a===id&&!real.has(b)||b===id&&!real.has(a),seen:Dict={S:1},q=['S'];
 while(q.length){const x=q.pop()!;for(const y of webNext(x))if(st.tree[y]&&!seen[y]&&!cut(x,y)){seen[y]=1;q.push(y)}}
 return Object.keys(st.tree).filter(k=>st.tree[k]&&!seen[k]).length}
/* the inside of the info box of a slot */
function slotInfo(n:Dict){const J=wjIn(n.id),on=!!st.tree[n.id],busy=!!(st.act&&st.act.boss),L=wjBag().filter(x=>wjFits(n.id,x)).sort(wjOrder),dis=busy?'disabled title="Not during a boss fight"':'';
 const lost=wjLost(n.id);
 return `<p class="mute small">${n.sz===3?'Holds a badge or a postcard of any size. A postcard adds its own ring of talents here.':n.sz?`Holds a badge or a ${n.sz===2?'medium or small':'small'} postcard.`:'Holds a badge.'}${on?'':' It works once you have learned it.'}</p>${J?wjRow(J,`<button data-a="wjtake" data-v="${n.id}" ${dis}>Take out${lost?` (gives back ${lost} point${lost===1?'':'s'})`:''}</button>`):''}
 ${L.length?`<b class="small">In your badge tin</b><div class="wjlist">${L.map(x=>wjRow(x,`<button class="${J?'':'go'}" data-a="wjput" data-v="${n.id}|${x.uid}" ${dis}>${J?'Swap':'Pin here'}</button>`)).join('')}</div>`:`<p class="mute small">Nothing in your badge tin fits here. Foes drop badges from about level ${WJ_DROP.badge.il}, postcards from level ${WJ_DROP.card.il}.</p>`}`}
/* the tin under the web */
function tinCard(){const B=wjBag();if(!B.length&&!Object.keys(st.wj.s).length)return '';const free=Object.values(N).filter((n:any)=>n.k==='socket'&&st.tree[n.id]&&!wjIn(n.id)) as Dict[],plain=B.filter(x=>x.k==='b'&&x.af.length===2);
 return `<div class="card stackv"><div class="row"><h3 style="flex:1">Badge tin</h3><span class="nums">${B.length} / ${WJ_DROP.cap}</span>${plain.length>1?`<button data-a="wjplain">Sell ${plain.length} plain badges</button>`:''}</div><p class="mute small">Badges and postcards go into the slots of the talent web. ${free.length?`${free.length} learned slot${free.length>1?'s are':' is'} empty: tap one on the web.`:'Learn a slot, then tap it to pin something there.'}</p>
 ${B.length?`<div class="grid wjgrid">${B.slice().sort(wjOrder).map(x=>wjRow(x,`<button data-a="wjsell" data-v="${x.uid}">Sell · ${money(wjSell(x))} coins</button>`)).join('')}</div>`:''}</div>`}
