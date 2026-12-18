/* ---------- W1 (18.12.2026): small lodgers. Every finished map frees one flat: after Big Red (the block), Saint Pidge (the market square)
   and Chair Eileen (the street). LODGE_DRAW of the six lodgers of that map apply, you pick one, the others move away.
   e = bonus while you fight on that map's areas (zone), g = bonus that holds everywhere (morna: cheaper at Morna, fxp: fishing XP).
   The pick lives in st.lodg.pick[zone] and is meant to survive the prestige "new journey" (V5) ---------- */
const LODGE_DRAW=3;
const LODGE_MAP:{z:string,boss:string,n:string,flat:string}[]=[
 {z:'block',boss:'bunker',n:'The block',flat:'The flat next to the bins on the ground floor is free again. Mrs Birzer has put a card in the window: “Room to let. Quiet tenants only. No questions.”'},
 {z:'square',boss:'toilet',n:'Market square',flat:'The flat above the kebab shop on the square stands empty. Mrs Birzer bought it last week “as an investment” and wants it let by Friday.'},
 {z:'street',boss:'roof',n:'The street',flat:'A bedsit on the street opposite Sunny Days is free. Mrs Birzer calls it a “compact city apartment”. It has a window, mostly.'}];
const LODGERS:Dict<{z:string,n:string,d:string,e?:Dict,g?:Dict}>={
 guenther:{z:'block',n:'Günther Untermiete',d:'Has lived in the storage room “temporarily” since 1987. Knows which tenants still owe Mrs Birzer.',e:{mc:.1}},
 waltraud:{z:'block',n:'Sister Waltraud',d:'A night nurse who never sleeps and hears everything. Leaves plasters on your doormat.',e:{regenI:.15}},
 kevin:{z:'block',n:'Kevin Krawallski',d:'A drummer who practises at midnight. The whole block is tired, the vermin most of all.',e:{eslow:.05}},
 brigitte:{z:'block',n:'Brigitte Besenstiel',d:'A retired caretaker who knows every corner of the block, and what is hidden in it.',e:{matx:.15}},
 uwe:{z:'block',n:'Uwe Umzugskarton',d:'Has been unpacking for three years. Things keep falling out of his boxes, some of them useful.',e:{loot:.08}},
 poelzl:{z:'block',n:'Mrs Pölzl-Ruhe',d:'Pins notes about the house rules in the stairwell. Even the rats wipe their feet now.',e:{defP:.05}},
 lars:{z:'square',n:'Lars Latte',d:'A barista with a start-up idea. Pays his rent in flat whites, which is fine by you.',e:{aspd:.08}},
 fredi:{z:'square',n:'Haggling Fredi',d:'Used to sell used cars. Now he sells nothing, but he still gets a discount everywhere.',g:{morna:.08}},
 hildegard:{z:'square',n:'Aunt Hildegard Hörensagen',d:'Always hears everything first. Tells you where the rare ones hang out.',e:{rare:.25}},
 bodo:{z:'square',n:'Bodo Bizeps',d:'A fitness influencer with 41 followers. Spots you on every swing.',e:{dmgP:.06}},
 renate:{z:'square',n:'Renate Rabattmarke',d:'Collects loyalty points for everything, including your coins.',e:{mc:.1}},
 juergen:{z:'square',n:'Jürgen Wurmdose',d:'A hobby angler who swears the fountain is full of carp. Shares his worms.',g:{fxp:.1}},
 jasmin:{z:'street',n:'Jasmin Frühsport',d:'Goes jogging every morning at five and takes you along whether you like it or not.',e:{evaP:.08}},
 detlef:{z:'street',n:'Detlef Dashcam',d:'Films everything, including the weather. Points out every weak spot on replay.',e:{crit:.05}},
 marianne:{z:'street',n:'Marianne Vorratsdose',d:'Cooks for the whole street and freezes the rest. Your lunch bag is never empty.',e:{feed:.15}},
 klausdieter:{z:'street',n:'Klaus-Dieter Kleingarten',d:'Chairman of the allotment club, trims hedges with a ruler. Teaches you discipline.',e:{xp:.1}},
 gisela:{z:'street',n:'Gisela Gardine',d:'Sees everything from behind her net curtain, including where things get dropped.',e:{loot:.1}},
 gernot:{z:'street',n:'Gernot Gartenzwerg',d:'Collects garden gnomes and aims his slingshot at pigeons. Gives you tips on aiming.',e:{accP:.08}}};
const lodgSt=()=>st.lodg||(st.lodg={pick:{},offer:{}});
const lodgeOpen=M=>!!st.flags['boss_'+M.boss];
/* the offer is drawn once, the first time it is needed, and then kept, so reloading does not redraw it */
function lodgeOffer(z){const L=lodgSt();L.offer=L.offer||{};if(!L.offer[z]){const pool=Object.keys(LODGERS).filter(id=>LODGERS[id].z===z),o=[];while(o.length<LODGE_DRAW&&pool.length)o.push(pool.splice(fl(R()*pool.length),1)[0]);L.offer[z]=o}return L.offer[z]}
const lodgePending=()=>LODGE_MAP.filter(M=>lodgeOpen(M)&&!(lodgSt().pick||{})[M.z]);
const lodgers=()=>Object.values(lodgSt().pick||{}).filter(id=>LODGERS[id as string]) as string[];
/* combat bonus of the lodger whose map you are fighting on (stats() adds it; SC resets when a fight starts) */
function lodgeE(){const z=zoneOf(st.area);for(const id of lodgers())if(LODGERS[id].z===z&&LODGERS[id].e)return LODGERS[id].e;return null}
const lodgeG=k=>lodgers().reduce((s,id)=>s+((LODGERS[id].g||{})[k]||0),0);
const lodgeFx=id=>{const P=LODGERS[id],M=LODGE_MAP.find(m=>m.z===P.z),L=P.e?effL(P.e).map(s=>`${s} in ${M?M.n.replace(/^The /,'the ').replace(/^Market/,'the market'):''}`):[];
 if(P.g&&P.g.morna)L.push(`Everything at Morna ${pct(P.g.morna)} cheaper`);if(P.g&&P.g.fxp)L.push(EFF.fxp(P.g.fxp));return L};
function lodgePick(z,id){const L=lodgSt();if(!LODGE_MAP.some(M=>M.z===z&&lodgeOpen(M))||(L.pick=L.pick||{})[z]||!lodgeOffer(z).includes(id))return false;L.pick[z]=id;SC=null;dirty=true;
 note(`${LODGERS[id].n} moves in. The others take their boxes somewhere else.`,'good');return true}
