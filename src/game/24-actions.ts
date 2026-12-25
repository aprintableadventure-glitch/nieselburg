/* ---------- actions ---------- */
function act(a,v){if(a==='msec'){ui.ms=v;const w=$('.advwrap');if(w)w.dataset.ms=v;document.querySelectorAll('[data-a="msec"]').forEach((b:HTMLElement)=>{const on=b.dataset.v===v;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on))});return}const S=stats();
 if(bossFight()&&['stop','rest','enter','boss','cook','fish','cookw','jcw'].includes(a)){note('There is no running from this fight.','bad',true);dirty=true;return}
 switch(a){
 case'begin':st.intro=false;st.newsSeen=NEWS_V;st.tab='adventure';$('#modal').innerHTML='';hint('fight');break;
 case'hintok':$('#modal').innerHTML='';break;
 case'roundok':ROUND_OLD=null;$('#modal').innerHTML='';break;
 case'badok':SAVE_BAD=false;$('#modal').innerHTML='';break;
 case'baddl':case'rounddl':{const bad=a==='baddl',raw=localStorage.getItem(KEY+(bad?'-bad':'-round'+v));if(!raw){note('The old save is no longer on this device.','bad',true);break}const url=URL.createObjectURL(new Blob([btoa(unescape(encodeURIComponent(raw)))],{type:'text/plain'})),el=document.createElement('a');el.href=url;el.download=bad?'nieselburg-unreadable-save.txt':`nieselburg-round${v}-save.txt`;document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);return}
 case'opts':$('#modal').innerHTML=optCard();return;
 case'optclose':$('#modal').innerHTML='';return;
 case'optset':{const[k,x]=String(v).split(':');if(!(k in OPT))return;OPT[k]=x==='true'?true:x==='false'?false:isNaN(+x)?x:+x;optSave();optApply();$('#modal').innerHTML=optCard();if(k==='snd'||k==='vol')snd('click');dirty=true;return}
 case'opthints':{for(const k in HINTS)delete st.hints[k];st.hints.fight=1;$('#modal').innerHTML='';note('All tips will show again when their moment comes.','good',true);break}
 case'optnews':{st.newsSeen='';$('#modal').innerHTML='';break}
 case'newsok':st.newsSeen=NEWS_V;$('#modal').innerHTML='';break;
 case'petpick':{const a=st.pets.pend[0];if(a&&PET_AREA[a].includes(v)){givePet(v);$('#modal').innerHTML=''}break}
 case'toolmake':if(toolMake(v))note(`You make the ${TOOLS[v].n}.`,'good');break;case'toolwear':if(toolWear(v||null))note(v?`You put on the ${TOOLS[v].n}.`:'You take off your trade tool.');break; /* step 6 */
 case'petact':if(st.pets.own[v]){st.pets.act=v;SC=null;note(`${PETS[v].n} comes along.`)}break;
 case'petshow':showPetChoice();break;
 case'subtab':{const[k,x]=v.split(':');if(['atab','ttab','mtab','wtab','jtab'].includes(k))ui[k]=x;break}
 case'logtog':ui.logOpen=!ui.logOpen;break;
 case'tpick':ui.tconf=v;break;
 case'tnope':ui.tconf=null;break;
 case'lsel':ui.lconf=v;break;
 case'psel':ui.pconf=v;break;
 case'pnope':ui.pconf=null;break;
 case'scavhand':scavHandStart();break;case'stlearn':{if(stCan(v)){stOwn()[v]=1;note(`Bin-duty notebook: ${SNODES[v].n}.`,'good')}break}case'streset':{(st.scav as any).tree={};break} /* P1 part 3 */case'scavgrab':scavGrab(+v);break; /* P1 part 2 */
 case'scavoff':if(scavOpen()){st.scav.off=st.scav.off?0:1;note(st.scav.off?'You leave the bins alone for now.':'Back on bin duty.')}break; /* P1 */
 case'prof':profPick(v);break;
 case'rsel':ui.reg=v||null;ui.rconf=null;break;
 case'rconf':ui.rconf=v;break;
 case'rnope':ui.rconf=null;break;
 case'fconf':ui.fconf=v;break;
 case'fnope':ui.fconf=null;break;
 case'region':if(regionPick(v))ui.rconf=null;break;
 case'lnope':ui.lconf=null;break;
 case'flsel':ui.fsel=ui.fsel===v?null:v;break;
 case'flbuild':{const[sl,k]=String(v).split(':');if(flatBuild(sl,k))ui.fsel=null;break}
 case'flup':flatUp(v);break;
 case'flask':ui.ftear=v;break;
 case'flno':ui.ftear=null;break;
 case'fltear':if(flatTear(v))ui.ftear=null;break;
 case'lodge':{const[z,id]=String(v).split(':');if(lodgePick(z,id))ui.lconf=null;break}
 case'tpick2':{const[i,id]=v.split(':'),k=+i;if(!TEN[id]||TEN[id].city&&k!==2||st.ten.slots[k]||!TEN_SLOT[k].open()||st.ten.slots.includes(id))break;st.ten.slots[k]=id;st.ten.t[id]={lv:1};tenStart(id);ui.tconf=null;
  const T=TEN[id];st.flags['ten_'+id]=1;note(`${T.full} moves into unit ${k+1}.`,'good');sayToast(T.q[0].t,T.pid+':h');story(k===0?'tenant1':k===1?'tenant2':'tenant3');note(`New diary entry: ${DIARY.find(e=>e.ten===id).t}`,'story',true);hint('crafting');break}
 case'tgive':{const Q=tenQ(v),t=st.ten.t[v];if(!Q)break;let n=0;for(const[k,need]of Object.entries(Q.m)){const g=Math.min(need-(t.dl[k]||0),st.mats[k]||0);if(g>0){t.dl[k]=(t.dl[k]||0)+g;st.mats[k]-=g;n+=g}}if(n)note(`You hand ${tenDef(v).who} ${n} materials.`);break}
 case'tlvl':{if(!tenReady(v))break;const t=st.ten.t[v],T=tenDef(v);coin(-(tenCost(v,t.lv+1)),'shops');t.lv++;tenStart(v);note(`${T.full} is now level ${t.lv}!`,'good');sayToast(t.lv>=TEN_MAX?T.top:`${T.full} is now level ${t.lv}. ${T.q[t.lv-1]?'Next: '+T.q[t.lv-1].t:''}`,T.pid+':h');break}
 case'tcraft':{const[id,iid]=v.split(':'),t=st.ten.t[id],rc=t&&TEN[id].rec&&TEN[id].rec.find(r=>r[0]===iid);if(!rc||t.lv<rc[1]||!hasMats(rc[2])||st.coins<rc[3])break;hint('crafted');if(st.bag.length>=bagCap()){note('Your bag is full.','bad',true);break}
  payMats(rc[2]);coin(-(rc[3]),'shops');const it=mkItem(iid,{r:craftTier(t.lv)});it.set=rollSet(iid,1);st.cnt.craft[id]=(st.cnt.craft[id]||0)+1;giveItem(it,`${TEN[id].who} made you`);break}
 case'teng':ui.eng=v;break;
 case'zcsel':ui.zcSel=+v||null;break; /* N8: Second Chance */
 case'kfprint':{if(!st.ten.t.copy)break;const msg=kfPrint(v);if(msg)note(msg,'good',true);break} /* N8 part 4: CopyFix */
 case'kfload':{if(!st.ten.t.copy)break;const K=kfSt();K.on=v&&KF[v]&&K.n[v]>0?v:null;break}
 case'kfmode':kfSt().b=v==='1'?1:0;break;
 case'glcook':{if(!st.ten.t.grill)break;const msg=glCook(v);if(msg)note(msg,'good',true);break} /* N8 part 5: Glück's Grill */
 case'glsel':{if(!st.ten.t.grill)break;const G=glSt();G.sel=v&&GL[v]&&(G.n[v]>0||G.on===v)?v:null;break}
 case'zc':{const t=st.ten.t.second,[op,u,i]=v.split(':');if(!t||!ZC[op])break;const it=zcItems().find(x=>x.uid===+u);const msg=it?zcDo(op,it,+i,t.lv):'';if(msg){note(msg,'good',true);if(op==='apart'&&ui.zcSel===+u)ui.zcSel=null}break}
 case'temb':ui.emb=v;break;
 case'tengit':{const t=st.ten.t.laser,E=ENG.find(e=>e.k===(ui.eng||'init'));if(!t||!E||E.lv>t.lv||!hasMats(E.m)||st.coins<E.c||(E.set&&!SET_BY[ui.emb]))break;const it=[...Object.values(st.eq),...st.bag].find(x=>x&&x.uid===+v);if(!it)break;
  payMats(E.m);coin(-(E.c),'shops');engrave(it,E,t.lv,ui.emb);st.cnt.craft.laser=(st.cnt.craft.laser||0)+1;note(E.set?`Jess burns the ${SET_BY[ui.emb].n} emblem into your ${it.n}.`:`Jess engraves your ${it.n}: ${effJoin(effL(it.eng.b))}.`,'good',true);break}
 case'tvend':{const t=st.ten.t.vend,V=VEND[+v];if(!t||!V||V.swap||V.lv>t.lv||!hasMats(V.m)||st.coins<V.c)break;payMats(V.m);coin(-(V.c),'shops');st.cnt.craft.vend=(st.cnt.craft.vend||0)+1;vendPull(V,t.lv);break}
 case'tswap':{const t=st.ten.t.vend;if(!t||t.lv<3||!MATS[v]||(st.mats[v]||0)<SWAP_IN)break;st.mats[v]-=SWAP_IN;const ks=Object.keys(MATS).filter(k=>k!==v&&!matTrade(k)),got={};for(let i=0;i<swapOut(t.lv);i++){const k=ks[fl(R()*ks.length)];got[k]=(got[k]||0)+addMat(k,1)}st.cnt.craft.vend=(st.cnt.craft.vend||0)+1;note(`Scrap Swap: ${Object.entries(got).filter(([,n])=>n).map(([k,n])=>`${MATS[k].n} ×${n}`).join(', ')||'nothing fits in your store'}.`,'good',true);break}
 case'tab':if(st.tab!==v)scrollTo(0,0);st.tab=v;ui.reset=false;if(v==='diary')st.diarySeen=diaryOpen().length;if(v==='hero'&&st.flags.bigred)hint('loadout');if(v==='talents'&&st.lvl>=TSET_LV)hint('tsets');break;
 case'zin':zoomMid(.7);return;case'zout':zoomMid(1/.7);return;case'zfit':ui.vb=ui.tview==='class'?{x:-1595,y:-1595,w:3190}:{x:-FIT/2,y:-FIT/2,w:FIT};applyVB();return;case'zme':ui.vb=ui.tview==='class'?{...CVB0}:{...VB0};applyVB();return;
  case'zlast':{const L=Object.keys(st.tree).filter(id=>N[id]&&id!=='S');if(!L.length)return;const last=N[L[L.length-1]];ui.vb={...ui.vb,x:last.x-ui.vb.w/2,y:last.y-ui.vb.w/2};applyVB();return}
 case'tsign':ui.tsign=TRADE_GROUNDS.some(G=>G.k===v)||TFAR_GROUNDS.some(G=>'far:'+G.k===v)?v:null;break;
 case'area':{ui.tsign=null;const a0=AR[st.area],a1=AR[v];if(a0&&a1&&a0!==a1&&a0.x!=null&&a1.x!=null&&(a0.zone||'block')===(a1.zone||'block'))ui.walk={x0:a0.x,y0:a0.y,x1:a1.x,y1:a1.y,t:Date.now()}}st.area=v;if(/^unit[012]$/.test(v))st.zone='block';else if(v==='walentino'){st.zone='street';hint('cooking');hint('cookhand');if(!st.flags.walentino)story('walentino')}else if(v==='jeweller'){if(!jewelOpen()){st.area='hall';break}st.zone='street';hint('jeweller');cutQueue('jeweller')}else if(v==='bingo'){if(!bingoOpen()){st.area='hall';break}st.zone='street';hint('bingo')}else if(v==='ftrade'){st.zone=FACTIONS[facOf()]?FACTIONS[facOf()].reg:st.zone;hint('ftrade')}else if(v==='morna'){st.zone='square';hint('morna');if(!st.flags.morna)story('morna')}else if(AR[v]&&AR[v].fishing)hint('fishing');else if(AR[v])st.zone=zoneOf(v);break;
 case'mapfit':OPT.mapfit=!OPT.mapfit;ui.mapZ='';optSave();break;
 case'zone':ui.tsign=null;if(v==='trades'){if(tradeZoneOpen()){st.zone='trades';hint('trades')}break}if(v==='tfar'){if(tfarOpen()){st.zone='tfar';hint('tfar')}break}if(v==='city'){if(cityOpen()){st.zone='city';hint('city')}break}if(REGIONS[v]){if(regionZoneOpen(v)){st.zone=v;hint('region_'+v)}break}if(v==='block'||((v==='square'||v==='street')&&(st.flags.bigred||DEV_OPEN))){if(v==='square'&&st.flags.bigred)cutQueue('gate');st.zone=v;if(v==='street'){hint('street');if(jewelOpen())cutQueue('jeweller')}}break;
 case'enter':if(isOpen(v)&&!AR[v].fishing&&!(st.act&&st.act.k==='fight'&&st.act.a===v)){st.area=v;st.zone=zoneOf(v);startFight(v);if(areaKind(AR[v]))hint('types');if(xpPen(v)<1)hint('xppen')}break;
 case'boss':if(AR[v]&&AR[v].boss&&bossReady(AR[v])&&!(st.bossCD>0)){if(st.act&&st.act.k==='fight'&&!st.act.boss)st.autoBack=st.act.a;st.area=v;ui.fconf=null;startFight(v,1);bossIntro(AR[v].boss);snd('boss')}break;
 case'stop':st.act=null;st.c=null;break;
 case'rest':{const back=st.act&&st.act.k==='fight'?st.act.a:null;st.act={k:'rest',back};st.c=null;break}
 case'eat':eat(S,v==='steak'?'steak':'bread');break;
 case'cook':if(st.meat>0){const back=st.act&&st.act.k==='fight'?st.act.a:(st.act&&st.act.back)||null;st.act={k:'cook',back,t:0};st.c=null}break;
 case'fish':if(mornaUp('rod')>0&&(st.stock.bait||0)>0){st.area='fountain';st.act={k:'fish',t:0};st.c=null}break;
 case'cookw':{const D=DISH[v];if(D&&st.cook.lv>=D.lv&&Object.entries(D.ing).every(([k,n])=>ingHave(k)>=n)){st.area='walentino';st.act={k:'cookw',d:v,t:0};st.c=null}break}
 case'mlad':{const Ld=LADDER[v];if(!Ld)break;const n=st.morna.lad[v]||0;if(n>=Ld.cost.length||Ld.lv[n]>loyalLv())break;const c=r2(Ld.cost[n]*(1-LOYAL[loyalLv()].disc)),L0=loyalLv();if(st.coins<c)break;
  coin(-(c),'morna');st.morna.spent=r2(st.morna.spent+c);st.morna.lad[v]=n+1;SC=null;note(`Bought: ${Ld.names[n]}.`,'good',true);if(!(st.act&&st.act.k==='fight')){packSteaks();packMeal()}
  if(loyalLv()>L0){const L=LOYAL[loyalLv()];note(`Morna: you are now “${L.n}”. ${L.g}`,'story',true)}break}
 case'fghand':fishHand();return;
 case'cookhand':cookHand(v);return;
 case'bfsel':if(DISH[v]&&DISH[v].bf&&st.cook.lv>=DISH[v].lv)bfSt().sel=v;break; /* P7a */
 case'bfeat':bfEat(v);break;
 case'bfauto':bfSt().auto=bfSt().auto?0:1;break;
 case'cgquit':if(CG)cgEnd();return;
 case'cgclose':$('#modal').innerHTML='';break;
 case'cutnext':cutNext(false);return;
 case'cutskip':cutNext(true);return;
 case'fgquit':if(FG)fgEnd(false);return;
 case'fgclose':$('#modal').innerHTML='';break;
 case'mkeep':{if(!FOOD[v])break;st.restock=st.restock||{};const i=KEEP_STEPS.indexOf(st.restock[v]||0);st.restock[v]=KEEP_STEPS[(i+1)%KEEP_STEPS.length];if(!st.restock[v])delete st.restock[v];break}
 case'fkit':{const k=facOf(),T=FTRADE[k];if(!T)break;const n=fkitLv(k),c=T.kit.cost[n];if(c==null||st.coins<c)break;coin(-(c),'faction');st.fkit={...(st.fkit||{}),[k]:n+1};SC=null;note(`${T.who} hands you: ${T.kit.names[n]}. ${T.kit.n} ${n+1} / ${T.kit.cost.length}.`,'good',true);break}
 case'xbuy':{const G=GADGET[v];if(G&&G.fac){st.gad=st.gad||{};const c=G.cost;if(facOf()!==G.fac||(st.gad[v]||0)>=GADGET_MAX||st.coins<c)break;coin(-(c),'faction');st.gad[v]=(st.gad[v]||0)+1;note(`Bought: ${G.n}.`,'good',true);break}
  if(!G||G.lv>loyalLv())break;st.gad=st.gad||{};if((st.gad[v]||0)>=GADGET_MAX)break;const c=r2(G.cost*(1-LOYAL[loyalLv()].disc)),L0=loyalLv();if(st.coins<c)break;
  coin(-(c),'gadget');st.morna.spent=r2(st.morna.spent+c);st.gad[v]=(st.gad[v]||0)+1;note(`Bought: ${G.n}.`,'good',true);if(loyalLv()>L0){const L=LOYAL[loyalLv()];note(`Morna: you are now “${L.n}”. ${L.g}`,'story',true)}break}
 case'mbuy':{const[id,nn]=String(v).split(':'),I=SHOP.find(x=>x.id===id),n=+nn||1;if(!I||I.lv>loyalLv()||(I.up&&st.morna.up[id]))break;const c=r2(price(I)*n),L0=loyalLv();if(st.coins<c)break;
  coin(-(c),I.up?'morna':'food');st.morna.spent=r2(st.morna.spent+c);if(I.up){st.morna.up[id]=1;SC=null;note(`Bought: ${I.n}.`,'good',true)}else{putStock(id,n);if(!(st.act&&st.act.k==='fight')&&FOOD[id]){packSteaks();packMeal()}}
  if(loyalLv()>L0){const L=LOYAL[loyalLv()];note(`Morna: you are now “${L.n}”. ${L.g}`,'story',true)}break}
 case'pocket':{const F=FOOD[v];if(!F||!foodOpen(v))break;const k=F.p==='m'?'pkM':'pkX',n=F.p==='m'?'bread':'steak';if(st[k]===v)break;putStock(st[k],st[n]);st[n]=0;st[k]=v;
  if(!(st.act&&st.act.k==='fight')){if(F.p==='x')packSteaks();else if(v==='toast')st.bread=cap();else packMeal()}note(`${F.p==='m'?'Meal':'Extra'} pocket: ${F.n}${st.act&&st.act.k==='fight'?'. It gets packed the next time you rest':''}.`);break}
 case'buyfood':{const F=FOOD[String(v).split(':')[0]];if(!F||!foodOpen(String(v).split(':')[0]))break;const n=+String(v).split(':')[1]||1,c=F&&F.cost?r2(F.cost*n):0;if(c&&st.coins>=c){coin(-(c),'food');putStock(String(v).split(':')[0],n);if(!(st.act&&st.act.k==='fight'))packSteaks()}break}
 case'buy':{const h=HOME[v],c=h.c[st.home[v]];if(c&&st.coins>=c){coin(-(c),'home');st.home[v]++;SC=null;note(`${h.n}: done.`,'good',true)}break}
 case'ftlearn':{if(ftCan(v)){ftOwn()[v]=1;note(`Angler’s notebook: ${FNODES[v].n}.`,'good')}break}
 case'ftreset':{st.fish.tree={};break}
 case'gtlearn':{if(gtCan(v)){gtOwn()[v]=1;note(`Gardening journal: ${GNODES[v].n}.`,'good')}break}
 case'gtreset':{st.gard.tree={};break}
 case'gplant':{const[i,id]=String(v).split(':');if(gOpen())gPlant(+i,id);break}
 case'bingostart':bingoStart();break;
 case'bingoshout':bingoShout();break;
 case'gharvest':{const p=st.gard.plots[+v];if(p&&p.s&&p.t0+gDur(p.s)*1000<=gNow())gHarvest(+v);break}
 case'gharvestall':{st.gard.plots.forEach((p,i)=>{if(p&&p.s&&p.t0+gDur(p.s)*1000<=gNow())gHarvest(i)});break}
 case'gbuy':{const[id,nn]=String(v).split(':'),S=SEEDS[id],n=+nn||1;if(!S||!gOpen()||!herbSeedOk(S))break;const c=r2(S.cost*n*(1-LOYAL[loyalLv()].disc)*(1-(GT().gcheap||0))),L0=loyalLv();if(st.coins<c)break;coin(-(c),'seeds');st.morna.spent=r2(st.morna.spent+c);st.gard.seeds[id]=(st.gard.seeds[id]||0)+n;note(`Bought ${S.n} ×${n}.`);if(loyalLv()>L0){const L=LOYAL[loyalLv()];note(`Morna: you are now “${L.n}”. ${L.g}`,'story',true)}break}
 case'loadout':{const i=+v?1:0;if(i===(st.eqi||0)||(st.act&&st.act.boss))break;const o=st.eq;st.eq=(st.eq2||{}) as any;st.eq2=o;for(const[k]of SLOTS)if(!(k in st.eq))st.eq[k]=null;st.eqi=i;SC=null;const S=stats();st.hp=Math.min(st.hp,S.maxHp);note(`Switched to gear ${i+1}.`);break} /* 0.83: two loadouts, one shared bag */
 case'equip':{const[u,want]=String(v).split(':'),i=st.bag.findIndex(x=>x.uid===+u);if(i<0)break;const it=st.bag[i],sl=want&&slotsFor(ITEMS[it.id].sl,it.id).includes(want)?want:targetSlot(it),old=st.eq[sl];st.bag.splice(i,1);st.eq[sl]=it;if(old)st.bag.push(old);
  if(isTh(it)&&st.eq.off){st.bag.push(st.eq.off);st.eq.off=null}else if(sl==='off'&&thMain()){st.bag.push(st.eq.main);st.eq.main=null} /* E7: a two-hander takes both hands */
  SC=null;stats();checkLog();break}
 case'uneq':if(st.eq[v]&&st.bag.length<bagCap()){st.bag.push(st.eq[v]);st.eq[v]=null;SC=null}break;
 case'upsel':ui.up=ui.up===+v?0:+v;break; /* N7: open or close the upgrade price of an item */
 case'upgr':{const it=rrFind(+v);if(it){const c=upCost(it);if(c&&upItem(it)){note(`Krystal upgraded your ${it.n} to +${it.up} for ${money(c.c)} coins.`,'good');hint('upgrade')}}break}
 case'rrsel':ui.rr=ui.rr===+v?0:+v;break; /* E3: open or close the reroll panel of a bag item */
 case'aflock':{const[u,k]=v.split(':'),it=rrFind(+u);if(it&&rerollable(it)&&it.af.some(a=>a[0]===k)){const L=it.afl||[];it.afl=L.includes(k)?L.filter(x=>x!==k):[...L,k];if(!it.afl.length)delete it.afl}break}
 case'reroll':{const it=rrFind(+v);if(it){const c=rerollCost(it);if(rerollItem(it)){SC=null;note(`Rerolled ${it.n} for ${money(c)} coins: ${it.af.map(a=>AFFIXES[a[0]].n+' T'+(a[1]+1)).join(', ')}.`,'good');hint('reroll')}}break}
 case'lock':{const it=st.bag.find(x=>x.uid===+v);if(it){if(it.lock)delete it.lock;else it.lock=1}break} /* 0.127 (Ari): a locked item is never sold by the bag buttons, the loot filter or a full bag */
  case'sell':{const i=st.bag.findIndex(x=>x.uid===+v);if(i>=0&&!st.bag[i].lock){SC=null;coin(st.bag[i].val,'sell');const n=gemsBack(st.bag[i]);if(n)note(`${n} gem${n===1?'':'s'} from ${st.bag[i].n} went back into your pouch.`);st.bag.splice(i,1)}break}
 case'gemsel':ui.gsel=ui.gsel===+v?0:+v;break; /* E6: pick a pouch gem, then a socket */
 case'gemput':{const[sl,i]=v.split(':'),g=gemBag().find(x=>x.uid===ui.gsel);if(g&&gemPut(g.uid,sl,+i)){note(`${gemName(g)} is now in your ${st.eq[sl].n}.`,'good');ui.gsel=0}break}
 case'gemout':{const[sl,i]=v.split(':'),it=st.eq[sl],g=it&&gemSocks(it)[+i],c=g?gemOutCost(g):0;if(g&&gemTake(sl,+i))note(`Took ${gemName(g)} out of your ${it.n} for ${fmt(c)} coins.`);break}
 case'gemup':{const[k,t]=v.split(':'),g=gemUpgrade(k,+t);if(g){note(`Krystal fuses ${gemUpNeed()} gems into a ${gemName(g)}.`,'good');SC=null}break}
 case'jcw':if(jewelOpen()&&st.coins>=jcTrayC()){st.area='jeweller';st.act={k:'jcw',t:0};st.c=null}break; /* jewelcraft scrap tray */
 case'jcwheel':if(jewelOpen()){const J=jcSt();J.on=J.on?0:1;if(J.on)J.t=0;note(J.on?'Krystal switches the polishing wheel on for you.':'The polishing wheel winds down.')}break; /* jewelcraft level */
 case'jchand':jcHandStart(+v);break;case'jcstop':{const H=jcHand(),x=H.g?gemBag().find(q=>q.uid===H.g.uid):null,nm=x?gemName(x):'',r=jcHandStop();if(r==='up')note(`Clean cut! ${nm} comes out a ${gemName(x)}.`,'good');else if(r==='break')note(`Too far. The ${nm} splits; you sweep up the grit.`,'bad');else if(r)note(`Not quite. The ${nm} looks the same as before.`);break} /* jewelcraft part 2 */
 case'jcpolish':{const g=gemBag().find(x=>x.uid===+v),nm=g?gemName(g):'',r=jcPolish(+v);if(r==='up')note(`Polished: ${nm} comes out a ${gemName(g)}.`,'good');else if(r==='break')note(`Crack. The ${nm} breaks; you sweep up the grit.`,'bad');else if(r)note(`You polish the ${nm}. It looks exactly the same.`);break}
 case'gemcut':{const g=gemCut(v);if(g)note(`Krystal cuts a ${gemName(g)} for you.`,'good');break}
 case'gemcrack':{const n=gemCrack(+v);if(n){note(`Ground into ${n} Glitter Grit.`);if(ui.gsel===+v)ui.gsel=0}break}
 case'gemsell':{const g=gemBag().find(x=>x.uid===+v);if(g&&gemSell(g.uid)){note(`Sold ${gemName(g)} for ${fmt(GEM_SELL[g.t-1])} coins.`);if(ui.gsel===g.uid)ui.gsel=0}break}
 case'sella':ui.sellAll=true;break;case'sellano':ui.sellAll=false;break;
 case'sella2':{ui.sellAll=false;let g=0,n=0;SC=null;st.bag=st.bag.filter(it=>{if(!it.u&&!it.lock&&!hasGems(it)&&it.r<=SELL_UPTO){g+=it.val;n++;return false}return true});g=r2(g);coin(g,'sell');note(`Sold ${n} item${n===1?'':'s'} for ${money(g)} coins.`,'good',true);break}
 case'sktog':{if(!SKILLS[v])break;st.skOff=st.skOff||{};if(st.skOff[v])delete st.skOff[v];else st.skOff[v]=1;break}
 case'lfopen':ui.lfOpen=!ui.lfOpen;break;
 case'lfup':lfOf().upto=Math.max(-1,Math.min(LF_MAX,+v));break;
 case'lfban':{const f=lfOf();if(SET_BY[v]&&!SET_BY[v].rare&&!SET_BY[v].fishing){if(f.ban[v])delete f.ban[v];else if(Object.keys(f.ban).length<LF_BAN)f.ban[v]=1}break}
 case'lfks':lfOf().keepSet=!lfOf().keepSet;break;
 case'lfth':{const f=lfOf();if(f.th)delete f.th;else f.th=1;break} /* E7 */
 case'lfaf':{const n=+v;lfOf().minAf=LF_AFN.includes(n)?n:0;break}
 case'lftop':lfOf().topT=!lfOf().topT;break;
 case'lfset':{const f=lfOf();if(SET_BY[v]){if(f.sets[v])delete f.sets[v];else f.sets[v]=1}break}
 case'lfkeep':{const f=lfOf();if(LF_KEYS.some(([ks])=>ks[0]===v)){if(f.keep[v])delete f.keep[v];else f.keep[v]=1}break}
 case'lfapply':{let g=0,n=0;st.bag=st.bag.filter(it=>{if(!it.lock&&!hasGems(it)&&lfSell(it)){g+=it.val;n++;return false}return true});g=r2(g);coin(g,'sell');SC=null;note(`Loot filter: sold ${n} item${n===1?'':'s'} for ${money(g)} coins.`,'good',true);break}
 case'sellc':{let g=0;SC=null;st.bag=st.bag.filter(it=>{if(!it.r&&!it.set&&!it.lock&&!hasGems(it)){g+=it.val;return false}return true});g=r2(g);coin(g,'sell');note(`Threw out the junk. Somebody gave you ${money(g)} coins for it.`);break}
 case'sel':ui.sel=v||null;break;
 case'shift':{const[aid,d]=String(v).split(':');if(AR[aid]&&+d>=0&&+d<=shiftsOpen(aid)){st.adiff=st.adiff||{};st.adiff[aid]=+d;note(`${AR[aid].n}: ${SHIFTS[+d].n}. The next foe already knows.`)}break}
 case'lpick':{const[at,i]=String(v).split(':').map(Number),r=LOG_REW.find(r=>r.at===at);if(r&&r.at<=(st.logN||0)&&st.logPick[at]==null&&(i===0||i===1)){st.logPick[at]=i;SC=null;note(`Logbook reward: ${effJoin(effL(logE(r.o[i])))}`,'good',true)}break}
 case'dcopy':ui.dcode=duelCode();try{navigator.clipboard.writeText(ui.dcode).then(()=>note('Duel code copied. Send it to a friend.','good',true),()=>{})}catch(e){}ui.duelV++;break;
 case'dfight':{let opp=ui.dOpp;ui.dErr='';if(v!=='again'||!opp){try{opp=duelRead(($('#dimp')||{}).value||'')}catch(e){ui.dErr='That duel code could not be read. Ask your friend to copy it again.';ui.duelV++;break}}
  ui.dOpp=opp;duelOpen(opp);ui.duelV++;break}
 case'dspeed':if(ui.D){ui.D.speed=+v||1;document.querySelectorAll('[data-a="dspeed"]').forEach((b:HTMLElement)=>b.classList.toggle('on',b.dataset.v===String(v)))}return;
 case'dskip':if(ui.D){while(!ui.D.done)duelStep(ui.D,1);dliveUpdate()}return;
 case'dclose':ui.D=null;$('#modal').innerHTML='';ui.duelV++;break;
 case'claim':{const j=st.jobs[+v];if(j&&j.p>=j.n){const x=need(st.lvl)*JOB_XP;coin(j.c,'jobs');st.jobsDone=(st.jobsDone||0)+1;st.jobs.splice(+v,1);ensureJobs();note(`Job done: +${money(j.c)} coins, +${fx(x)} XP. ${JOB_PAY[fl(R()*JOB_PAY.length)]}`,'good',true);addXp(x)}break}
 case'skip':if(st.jobs[+v]&&(st.jobsToday||0)<JOB_DAY){st.jobs.splice(+v,1);ensureJobs()}break;
 case'learn':if(canAlloc(v,S)){st.tree[v]=1;SC=null;ui.flash=[v];ui.flashT=Date.now();capCheck();if(N[v].k==='notable')hint('masteries')}break;
 case'learnpath':{const p=pathTo(v),n=Math.min(p.length,S.pts);if(n>0){for(const id of p.slice(0,n))st.tree[id]=1;SC=null;ui.flash=p.slice(0,n);ui.flashT=Date.now();capCheck();if(p.slice(0,n).some(x=>N[x].k==='notable'))hint('masteries');if(n<p.length)note(`Learned ${n} of ${p.length} talents on the way. ${p.length-n} to go.`)}break}
 case'respec':{const c=respecCost();if(!(baseSpent()>0||st.cls))break;if((st.freeRe||0)>0)st.freeRe--;else if(st.coins>=c)coin(-(c),'respec');else break;st.tree={S:1};st.cls=null;st.ctree={};st.cend=0;ui.ask=null;SC=null;note('Talent web, class and class tree reset. All points refunded.');break}
 case'crespec':{const c=respecCost();if(!(cSpent()+(st.cend||0)>0))break;if((st.freeRe||0)>0)st.freeRe--;else if(st.coins>=c)coin(-(c),'respec');else break;st.ctree={};st.cend=0;ui.ask=null;SC=null;note('Class tree reset. Class points refunded.');break}
 case'ask':ui.ask=v||null;break;
 case'tview':{ui.vbs=ui.vbs||{};ui.vbs[ui.tview==='class'?'class':'web']=ui.vb;ui.tview=v;ui.vb=ui.vbs[v]||(v==='class'?{...CVB0}:{...VB0});break}
 case'pickcls':if(baseSpent()>=TREE_CAP&&clsOpts().includes(v)){if(st.cls!==v){st.ctree={};st.cend=0}st.cls=v;SC=null;ui.tview='class';note(`You are now a ${clsName(v)}.`,'story',true);story('cls');hint('clstree')}break;
 case'csel':ui.csel=v||null;break;
 case'clearn':if(clsActive()&&cCanAlloc(v)){st.ctree[v]=1;SC=null;if(clsTree(st.cls).N[v].sk)hint('skills')}break;
 case'clearnpath':if(clsActive()){const p=cPathTo(v),n=Math.min(p.length,cPts());for(const id of p.slice(0,n))st.ctree[id]=1;if(n)SC=null;if(p.slice(0,n).some(id=>clsTree(st.cls).N[id].sk))hint('skills')}break;
 case'cend':if(clsActive()&&cSpent()>=clsTree(st.cls).n){const n=v==='all'?cPts():Math.min(+v||0,cPts());if(n>0){st.cend=(st.cend||0)+n;SC=null}}break;
 case'tset':{const i=+v?1:0;if(st.lvl<TSET_LV||i===(st.tset||0)||(st.act&&st.act.boss))break;const cur={tree:st.tree,ctree:st.ctree,cls:st.cls,cend:st.cend||0},o=st.talt||{tree:{S:1},ctree:{},cls:null,cend:0};Object.assign(st,{tree:o.tree,ctree:o.ctree,cls:o.cls,cend:o.cend});st.talt=cur;st.tset=i;ui.sel=null;ui.csel=null;SC=null;{const S2=stats();st.hp=Math.min(st.hp,S2.maxHp)}note(`Switched to talents ${i+1}.`);break}
 case'wjput':{const[id,u]=v.split('|'),J=wjBag().find(x=>x.uid===+u);const n0=webSpent();if(J&&!(st.act&&st.act.boss)&&wjPut(id,+u)){const n=n0-webSpent();note(`${wjName(J)} pinned to the web.${n>0?` ${n} point${n===1?'':'s'} given back.`:''}`,'good');if(!N[ui.sel])ui.sel=null}break}
 case'wjtake':if(wjIn(v)&&!(st.act&&st.act.boss)){const J=wjIn(v)!,n=wjTake(v);note(`${wjName(J)} is back in your badge tin.${n?` ${n} point${n===1?'':'s'} given back.`:''}`);if(!N[ui.sel])ui.sel=null}break;
 case'wjsell':case'wjplain':{let c=0,n=0;for(const J of wjBag().filter(x=>a==='wjsell'?x.uid===+v:x.k==='b'&&x.af.length===2)){c+=wjSell(J);n++;st.wj.bag.splice(st.wj.bag.indexOf(J),1)}if(n){coin(c,'sell');note(`Sold ${n===1?'it':n+' badges'} for ${money(c)} coins.`)}break}
 case'unlearn':if(canUnlearn(v)&&st.coins>=unlearnCost()){coin(-(unlearnCost()),'respec');delete st.tree[v];SC=null}break;
 case'export':ui.exp=enc();break;
 case'copy':ui.exp=enc();try{navigator.clipboard.writeText(ui.exp).then(()=>note('Save code copied.','good',true),()=>{})}catch(e){}break;
 case'import':importCode($('#imp').value||'');break;
 case'owntab':{const base=location.href.split('#')[0];let w=null;try{w=window.open(base+'#save='+encodeURIComponent(enc()),'_blank')}catch(e){}if(!w)ui.ownUrl=base;$('#main > .warnbar')&&$('#main > .warnbar').remove();break}
 case'hideeph':ui.hideEph=true;break;
 case'dlsave':{const d=new Date(),day=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,url=URL.createObjectURL(new Blob([enc()],{type:'text/plain'})),el=document.createElement('a');
  el.href=url;el.download=`nieselburg-save-lv${st.lvl}-${day}.txt`;document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);note('Save file downloaded.','good',true);break}
 case'reset':ui.reset=true;break;case'resetno':ui.reset=false;break;
 case'reset2':st=fresh();SC=null;ui.reset=false;LOG.length=0;save();break;
 case'close':$('#modal').innerHTML='';break}
 dirty=true}
function importCode(t){t=String(t).trim();try{const o=JSON.parse(decodeURIComponent(escape(atob(t))));if(!o||o.lvl==null)throw 0;if(oldRound(o)){note('That save is from an earlier test round. This round starts fresh for everybody.','bad',true);dirty=true;return}const old=st;try{load(o);SC=null;stats()}catch(e){st=old;SC=null;throw e}st.round=ROUND;SC=null;save();note('Save loaded.','good',true);shiftNote()}catch(e){note('That save could not be read.','bad',true)}dirty=true}
const enc=()=>{st.t=Date.now();return btoa(unescape(encodeURIComponent(JSON.stringify(st))))};
document.addEventListener('click',(e:any)=>{ui.uT=Date.now();if(ui.dragged&&e.target.closest('#tw svg.tree')){ui.dragged=false;return}const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.tagName==='BUTTON'||b.closest('nav'))snd('click');act(b.dataset.a,b.dataset.v)});
document.addEventListener('toggle',(e:any)=>{const d=e.target;if(d.classList&&d.classList.contains('diary'))ui.dOpen[d.dataset.id]=d.open;if(d.classList&&d.classList.contains('logsec'))ui.lOpen[d.dataset.id]=d.open;if(d.classList&&d.classList.contains('foef'))ui.fOpen[d.dataset.id]=d.open;if(d.classList&&d.classList.contains('effx')){ui.effOpen=ui.effOpen||{};ui.effOpen[d.dataset.k]=d.open}},true);
document.addEventListener('change',(e:any)=>{if(e.target.id==='impf'&&e.target.files[0]){const f=e.target.files[0];f.text().then(importCode,()=>note('That save could not be read.','bad',true));e.target.value=''}
 if(e.target.id==='resume')st.resume=e.target.checked;if(e.target.id==='autocook')st.autocook=e.target.checked;if(e.target.id==='autoboss'){st.autoBoss=e.target.checked?e.target.dataset.v:null;dirty=true}});
document.addEventListener('input',(e:any)=>{if(e.target.id==='tsearch'){ui.tq=e.target.value;tsearchApply();return}if(e.target.id==='dname')st.duelName=e.target.value.trim().slice(0,24);if(e.target.id==='eatAt'){st.eatAt=+e.target.value/100;setT('#eatv',e.target.value+'%')}});
document.addEventListener('pointerup',()=>{if(document.activeElement&&(document.activeElement as HTMLInputElement).type==='range')(document.activeElement as HTMLInputElement).blur()});

