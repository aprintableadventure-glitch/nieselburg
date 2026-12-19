/* ---------- the hero's look: a 24×24 base figure; worn items recolour their part (B top, L trousers, F shoes, C headgear, W main hand,
   O off hand, Q neck; the digit after each is its shade) and draw their icon's overlay (ART.looks) ---------- */
const HERO_BASE=ART.hero;
const LOOK_LETTER={body:'B',legs:'L',feet:'F',head:'C',main:'W',off:'O',neck:'Q'},LOOK_DK={B:'1',L:'2',F:'3',C:'4',W:'5',O:'6',Q:'7'};
const LOOK_ORDER=['body','legs','feet','trinket1','trinket2','head','main','off','neck'];
/* 0.123 (Ari): every class shows on the hero: one small accent per direction in that direction's colour (A = colour, a = its dark shade);
   a hybrid wears both (its first direction on top). Muscle headband tails and wrist tape, Aim goggles, Hustle scarf, Scrounging backpack,
   Thick Skin shoulder pads, Stamina a heart on the chest */
const CLS_ACC={"0":[[2,3,"kk"],[3,2,"kAAk"],[4,1,"kAaAk"],[5,1,"ka"],[5,4,"k"],[15,6,"A"],[15,16,"A"]],"1":[[6,9,"aaaAkAAkA"],[5,12,"kkk"],[5,15,"kkk"]],"2":[[10,9,"AAAAAAa"],[11,2,"kAAAA"],[12,1,"kAak"],[13,1,"kk"]],"3":[[11,2,"kkk"],[12,1,"kAAA"],[13,1,"kAYA"],[14,1,"kAAA"],[15,1,"kaaa"],[16,1,"kkkk"],[12,7,"a"],[13,8,"a"],[14,9,"a"]],"4":[[10,5,"kkk"],[11,5,"kAAA"],[12,5,"kAa"],[10,15,"kkk"],[11,14,"AAAk"],[12,15,"aAA"]],"5":[[13,10,"ABA"],[14,10,"AAa"],[15,11,"a"]]};
const lookDirs=k=>k==null||CLASSES[String(k)]===undefined?[]:String(k).split('-').map(Number);
const lookCols=k=>lookDirs(k).map(d=>BR[d].c);
const myCls=()=>clsActive()?st.cls:null;
function heroImg(ids?,cls?){if(ids===undefined&&stWood())return{name:'st_hero_sq',ov:({} as Dict)};if(ids===undefined){ids=LOOK_ORDER.map(k=>st.eq[k]&&st.eq[k].id);cls=myCls()}ids=ids.map(i=>ITEMS[i]?i:null);
 const ds=lookDirs(cls),name='me:'+ids.join(',')+(ds.length?'|'+ds.join('-'):''),ov:Dict={};
 LOOK_ORDER.forEach((k,j)=>{const id=ids[j],L=LOOK_LETTER[k];if(id&&L){ov[L]=ITEMS[id].t;ov[LOOK_DK[L]]=dk(ITEMS[id].t)}});
 /* 0.127 (Ari): a class also brings its own clothes: with nothing on the body the hero wears a top in the class colour, with nothing on the legs
    trousers in a darker shade of the second direction (pure classes: of the same colour) */
 if(ds.length){if(!ids[0]){const c=BR[ds[0]].c;ov.B=c;ov[LOOK_DK.B]=dk(c)}if(!ids[1]){const c=hexMix(BR[ds[1]??ds[0]].c,.55);ov.L=c;ov[LOOK_DK.L]=dk(c)}}
 if(!SPR[name]){const g=HERO_BASE.map(r=>r.split('')),pal=Object.assign({},ART.heropal);
  for(const id of ids)if(id)for(const[r,c,t]of ART.looks[iconOf(id)]||[])for(let i=0;i<t.length;i++)if(g[r]&&c+i<g[r].length)g[r][c+i]=t[i];
  [...ds].reverse().forEach(d=>{const first=d===ds[0],A=first?'P':'X',a=first?'9':'0';pal[A]=BR[d].c;pal[a]=hexMix(BR[d].c,.62);
   for(const[r,c,t]of CLS_ACC[d])for(let i=0;i<t.length;i++)if(g[r]&&c+i<g[r].length)g[r][c+i]=t[i]==='A'?A:t[i]==='a'?a:t[i]});
  SPR[name]=g.map(r=>r.join(''));SPAL[name]=pal}
 return{name,ov}}
function heroSpr(px,ids?,cls?){const h=heroImg(ids,cls);return spr(h.name,px,h.ov)}
const spr=(name,px,ov?)=>`<img class="px" src="${sprUrl(name,ov)}" width="${px}" height="${px}" alt="">`;

