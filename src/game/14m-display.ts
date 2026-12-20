/* ---------- N8 part 3 (20.12.2026): Display Doctor, off-hand gadgets with an active effect ----------
   An item with ga:{k,cd,v} (10-tenants.ts) in the off hand fires on its own every cd seconds of a fight. The charge (st.c.gaT) carries over
   from foe to foe within one trip. v grows with the shop level like the item's percent values (TEN_GROW.pct) and with gear upgrades (upX).
   zap:   damage v x your top hit (Max damage x damage multiplier), straight through Armour
   stun:  the foe's next attack comes v seconds later (bosses shake it off: DISP.bossStun)
   heal:  v of your Max HP
   drone: one free extra attack (it can miss, crit and trigger on-hit effects like any hit) */
const DISP={bossStun:.5};
const GA_TXT={zap:'Zap',stun:'Stun',heal:'Charge',drone:'Drone'};
/* the active gadget in the off hand, or null (a real two-hander or the Two-Hander keystone blocks the off hand) */
function gadNow(S){const it=st.eq&&st.eq.off,I=it&&ITEMS[it.id];if(!I||!I.ga||(S&&S.k_twoh)||thMain())return null;return gaOf(it)}
const gaOf=(it)=>{const G=ITEMS[it.id].ga,f=(1+TEN_GROW.pct*(tenShopLv(it)-1))*upX(it);return{k:G.k,cd:G.cd,v:G.v!=null?Math.round(G.v*f*1e3)/1e3:0}};
/* one line for tooltips and the shop list */
const gaDesc=(G)=>G.k==='zap'?`every ${G.cd} s: a zap for ${pct(G.v)} of your top hit, through Armour`:G.k==='stun'?`every ${G.cd} s: the foe’s next attack comes ${+G.v.toFixed(2)} s later (half on bosses)`:G.k==='heal'?`every ${G.cd} s: heals ${pct(G.v)} of your Max HP`:`every ${G.cd} s: a drone attacks once for you`;
const gaLine=(it)=>{const I=ITEMS[it.id];return I&&I.ga?`<div class="small gafx">${GA_TXT[I.ga.k]}: ${esc(gaDesc(it.uid!=null||it.st?gaOf(it):I.ga))}</div>`:''};
function gadTick(S,m,c,dt){const G=gadNow(S);if(!G||!(c.ehp>0))return;c.gaT=(c.gaT||0)+dt;if(c.gaT<G.cd)return;c.gaT-=G.cd;c.gaN=(c.gaN||0)+1;
 if(G.k==='zap'){const d=Math.min(c.ehp,Math.max(1,Math.round(S.dmax*S.dmul*G.v)));c.ehp-=d;c.el=`Zap! ${d}`;sfx('gad',{s:'zap '+d,w:'foe'})}
 else if(G.k==='stun'){const t=G.v*(m.boss?DISP.bossStun:1);c.et-=t;c.el='Stunned for '+(+t.toFixed(1))+' s';sfx('gad',{s:'stun',w:'foe'})}
 else if(G.k==='heal'){const h0=st.hp;st.hp=Math.min(S.maxHp,st.hp+Math.round(S.maxHp*G.v));const n=Math.round(st.hp-h0);if(n>0){c.el='Power bank +'+n;sfx('heal',{n})}}
 else if(G.k==='drone')pAtk(S,m,c,'Drone')}
