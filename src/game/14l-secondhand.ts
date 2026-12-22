/* ---------- N8 part 1 (20.12.2026): Second Chance, Hedda's second-hand shop (one of the tenants, TEN.second in 10-tenants.ts) ----------
   Old gear from the bag is taken apart for price tags (st.zc.tags, own counter, no store cap). Price tags pay for work on affixes (E1):
   - Take apart (level 1): a bag item becomes price tags instead of coins. More affixes, a better condition and a higher shop level give more.
   - Mend (level 2): roll one affix's value again inside its tier. From level 10 Hedda rolls twice and keeps the better one.
   - Patch (level 4): add one affix, if the item has fewer than its condition allows (RAR[].af) and a side (prefix or suffix) is free.
   - Alter (level 6): lift one affix one tier, up to the best tier its item level allows (a new value inside the new tier).
   - Unpick (level 8): remove one affix, to make room for a patch.
   Rerolling the whole item stays with the Jeweller (E3, coins). Second Chance is the small, careful tool before Big Gaz. All prices live in ZC. */
const ZC={apart:{lv:1},mend:{lv:2,tags:2,tagT:1,c:10,cIl:2},patch:{lv:4,tags:6,tagN:3,c:50,cIl:5},alter:{lv:6,tagT:4,c:100,cIl:8},unpick:{lv:8,tags:4,c:20,cIl:2},
 apartLv:.1, /* +10% price tags per shop level above 1 */ mendTwice:10};
const zcSt=()=>st.zc||(st.zc={tags:0});
/* only normal items with an affix list (found since E1); legends and older finds have no affixes to work on */
const zcWorkable=(it:Dict)=>!!(it&&!it.u&&Array.isArray(it.af)&&ITEMS[it.id]);
/* bag items that can be taken apart: no legends, no locked items, nothing with gems in it */
const zcApartable=(it:Dict)=>!!(it&&!it.u&&!it.lock&&!hasGems(it)&&ITEMS[it.id]);
const zcApartTags=(it:Dict,lv:number)=>Math.max(1,Math.round((1+(it.af||[]).length+fl((it.r||0)/2))*(1+ZC.apartLv*(lv-1))));
const zcCost=(op:string,it:Dict,i?:number):{tags:number,c:number}=>{const Z=ZC[op],il=Math.max(1,it.il||1),t=i!=null&&it.af&&it.af[i]?it.af[i][1]:0;
 const tags=op==='mend'?Z.tags+Z.tagT*t:op==='patch'?Z.tags+Z.tagN*(it.af||[]).length:op==='alter'?Z.tagT*(t+2):Z.tags||0;
 return{tags,c:Math.round(Z.c+Z.cIl*il)}};
const zcCan=(op:string,it:Dict,i?:number)=>{const c=zcCost(op,it,i);return zcSt().tags>=c.tags&&st.coins>=c.c};
/* add (sign 1) or remove (sign -1) an affix value on the item's values, rounded like rerollItem does */
function zcApply(it:Dict,k:string,v:number,sign:number){const K=AFFIXES[k].k,s=it.st,x=K==='regen'?Math.round(((s[K]||0)+sign*v)*10)/10:Math.round(((s[K]||0)+sign*v)*1e4)/1e4;if(Math.abs(x)<1e-9)delete s[K];else s[K]=x}
const zcRoll=(A:Affix,t:number)=>{const[v0,v1]=afRange(A,t);return afRound(A.k,v0+R()*(v1-v0))};
/* can a patch add an affix: below the condition's maximum and the roll finds a free side */
const zcPatchMax=(it:Dict)=>(RAR[it.r]&&RAR[it.r].af||[0,0])[1];
const zcPatchOk=(it:Dict)=>zcWorkable(it)&&it.af.length<zcPatchMax(it)&&Object.entries(AFFIXES).some(([k,A])=>(A.w[AF_BT[it.id]||afBase(it.id)]||0)>0&&(it.il||1)>=(A.il||1)&&!it.af.some(a=>a[0]===k)&&it.af.filter(a=>AFFIXES[a[0]]&&AFFIXES[a[0]].p===A.p).length<AF_MAX);
const zcDone=(it:Dict)=>{it.val=itemVal(it.st,it.r);st.cnt.craft.second=(st.cnt.craft.second||0)+1;SC=null;dirty=true};
const zcPay=(c:{tags:number,c:number})=>{zcSt().tags-=c.tags;if(c.c)coin(-c.c,'shops')};
/* the work itself; each returns a line for the log, or '' when it cannot be done */
function zcDo(op:string,it:Dict,i:number,lv:number):string{if(!it||lv<ZC[op].lv)return '';
 if(op==='apart'){const j=st.bag.indexOf(it);if(j<0||!zcApartable(it))return '';const n=zcApartTags(it,lv);st.bag.splice(j,1);zcSt().tags+=n;st.cnt.craft.second=(st.cnt.craft.second||0)+1;SC=null;dirty=true;return `Hedda unpicks your ${it.n}: ${n} price tag${n>1?'s':''}.`}
 if(!zcWorkable(it)||!zcCan(op,it,i))return '';const c=zcCost(op,it,i);
 if(op==='patch'){if(!zcPatchOk(it))return '';const add=rollAffixes(it.id,1,it.il||1,it.af);if(!add.length)return '';zcPay(c);const[k,,v]=add[0];zcApply(it,k,v,1);it.af.push(add[0]);zcDone(it);return `Hedda patches an affix onto your ${it.n}: ${effShort(AFFIXES[k].k,v)}.`}
 const a=it.af[i];if(!a||!AFFIXES[a[0]])return '';const A=AFFIXES[a[0]];
 if(op==='mend'){zcPay(c);let v=zcRoll(A,a[1]);if(lv>=ZC.mendTwice)v=Math.max(v,zcRoll(A,a[1]));zcApply(it,a[0],a[2],-1);a[2]=v;zcApply(it,a[0],v,1);zcDone(it);return `Hedda mends your ${it.n}: now ${effShort(A.k,v)}.`}
 if(op==='alter'){if(a[1]>=afTopTier(it.il||1))return '';zcPay(c);const v=zcRoll(A,a[1]+1);zcApply(it,a[0],a[2],-1);a[1]++;a[2]=v;zcApply(it,a[0],v,1);zcDone(it);return `Hedda alters your ${it.n}: ${effShort(A.k,v)}, now tier ${a[1]+1}.`}
 if(op==='unpick'){zcPay(c);zcApply(it,a[0],a[2],-1);it.af.splice(i,1);if(it.afl){it.afl=it.afl.filter(k=>k!==a[0]);if(!it.afl.length)delete it.afl}zcDone(it);return `Hedda unpicks an affix from your ${it.n}: ${effShort(A.k,a[2])}.`}
 return ''}
const zcItems=()=>[...SLOTS.map(([k])=>st.eq[k]).filter(Boolean),...st.bag] as Dict[];
const zcBtn=(op:string,it:Dict,i:number,lv:number,label:string,ok=true)=>{if(lv<ZC[op].lv)return '';const c=zcCost(op,it,i);
 return `<button data-a="zc" data-v="${op}:${it.uid}:${i}" ${ok&&zcCan(op,it,i)?'':'disabled'} title="${c.tags} price tags and ${money(c.c)} coins">${label} · ${c.tags} tags · <span class="cost ${st.coins>=c.c?'':'no'}">${money(c.c)} c</span></button>`}; /* coins: base c + cIl × item level */
/* the shop's "Workbench" tab */
function zcGoods(lv:number):string{const Z=zcSt(),items=zcItems(),sel=items.find(x=>x.uid===ui.zcSel&&zcWorkable(x));
 const next=Object.entries(ZC).filter(([,o])=>o&&typeof o==='object'&&o.lv>lv).map(([k,o])=>`${k[0].toUpperCase()+k.slice(1)} at level ${o.lv}`);
 let work='';
 if(sel){const top=afTopTier(sel.il||1);
  work=`<div class="card stackv"><div class="row">${itemIcon(sel)}<div style="flex:1">${iname(sel)}<div class="nums">${effI(tenGrowE(sel),'zc'+sel.uid,sel)}</div></div><button data-a="zcsel" data-v="0">Close</button></div>
   ${sel.af.length?sel.af.map((a,i)=>{const A=AFFIXES[a[0]];if(!A)return '';return `<div class="stackv" style="gap:4px;padding:6px 0;border-top:1px solid #ffffff1a"><div><b>${esc(effShort(A.k,a[2]))}</b> <span class="afT${a[1]>=top?' top':''}">T${a[1]+1}</span> <span class="mute small">${A.p?'prefix':'suffix'}</span><div class="nums">Tier ${a[1]+1} rolls ${afRange(A,a[1]).map(v=>effShort(A.k,v)).join(' to ')}</div></div>
    <div class="row" style="flex-wrap:wrap;gap:4px">${zcBtn('mend',sel,i,lv,'Mend')}${zcBtn('alter',sel,i,lv,a[1]>=top?'Top tier':'Alter',a[1]<top)}${zcBtn('unpick',sel,i,lv,'Unpick')}</div></div>`}).join(''):'<p class="mute small">No affixes on this one yet.</p>'}
   ${lv>=ZC.patch.lv?`<div class="row"><span class="mute small" style="flex:1">${sel.af.length}/${zcPatchMax(sel)} affixes (${esc(RAR[sel.r].n)} allows up to ${zcPatchMax(sel)})</span>${zcBtn('patch',sel,-1,lv,'Patch on an affix',zcPatchOk(sel))}</div>`:''}</div>`}
 const rows=items.map(it=>{const worn=!st.bag.includes(it),wk=zcWorkable(it),ap=!worn&&zcApartable(it);if(!wk&&!ap)return '';
  return `<div class="slot">${itemIcon(it)}<div style="flex:1">${iname(it)}${worn?' <span class="tag">worn</span>':''}${itFold(it,'zl'+it.uid)}</div><div class="row" style="gap:4px">
   ${wk&&lv>=ZC.mend.lv?`<button class="${sel===it?'on':''}" data-a="zcsel" data-v="${it.uid}">Work on it</button>`:''}${ap?`<button data-a="zc" data-v="apart:${it.uid}:-1">Take apart · +${zcApartTags(it,lv)} tags</button>`:''}</div></div>`}).filter(Boolean);
 return `<div class="card stackv"><div class="row"><h3 style="flex:1">The workbench</h3><span class="nums">${spr('ic:card',18,{a:'#c87a8a',b:dk('#c87a8a'),c:lt('#c87a8a')})} ${Z.tags} price tags</span></div>
  <p class="mute small">Take old gear apart for price tags instead of selling it (more affixes and a better condition give more; +10% per shop level). Price tags pay for work on affixes: <b>Mend</b> rolls an affix’s value again inside its tier${lv>=ZC.mendTwice?' (Hedda rolls twice and keeps the better one)':''}, <b>Patch</b> adds an affix if the condition allows more, <b>Alter</b> lifts an affix one tier up to what the item level allows, <b>Unpick</b> removes one. Legends, locked items and items with gems are never taken apart.${next.length?` Still to come: ${next.join(', ')}.`:''}</p></div>
  ${work}<div class="card stackv"><h3>Your gear</h3>${rows.length?`<div class="grid">${rows.join('')}</div>`:'<p class="mute small">Nothing Hedda can work on. Gear found since affixes came in can be worked on; anything in the bag can be taken apart.</p>'}</div>`}
