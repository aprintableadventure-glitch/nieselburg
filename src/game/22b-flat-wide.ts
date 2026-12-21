/* ---------- G3 part 3 (Paket 5, 21.12.2026): the "Do up the flat" picture in Pinboard as a 256x144 pixel picture, drawn like the
   stage (BGW rules: palette colours only via palSnap, light from the top left, lit top/left edges and shaded right/bottom edges,
   a floor in perspective). A cut through the flat: four rooms of 124x68 px in a 2x2 grid with 4 px gutters, each with its own
   back wall down to the floor line 48 and a floor in front. Empty spots show what is there now, a build draws more with every
   step (same ideas as the old 64x40 panels, which Classic keeps in flatSvg). Cached per state, so it is drawn once per change ---------- */
const FW_W=124,FW_H=68,FW_FL=48;
const FW_PANEL:Dict<{x:number,y:number}>={box:{x:2,y:2},lounge:{x:130,y:2},cellar:{x:2,y:74},balcony:{x:130,y:74}};
/* floor of one room in perspective: rows widening toward the front, seams to a point above the middle */
function fwFloor(r:Fill,base:string,seam:string,tiles=true,step=16){r(0,FW_FL,FW_W,FW_H-FW_FL,base);for(const d of[2,5,9,14])r(0,FW_FL+d,FW_W,1,seam);
 if(tiles)for(let k=-9;k<=9;k++){const vx=62,vy=8,bx=vx+k*step;for(let y=FW_FL+1;y<FW_H;y++){const X=Math.round(vx+(bx-vx)*(y-vy)/(FW_H-vy));if(X>=0&&X<FW_W)r(X,y,1,1,seam)}}
 r(0,FW_FL,FW_W,1,shd(base))}
/* the room itself (wall, floor, fixed things) per spot */
const FW_ROOM:Dict<(r:Fill)=>void>={
 /* the box room: damp plaster, a skirting board, worn planks */
 box:r=>{r(0,0,FW_W,FW_FL,'#a99b8b');r(88,4,16,9,'#7d7267');r(92,13,8,4,'#7d7267');r(0,FW_FL-4,FW_W,4,'#5e3f28');r(0,FW_FL-4,FW_W,1,'#8a6142');
  fwFloor(r,'#8a6142','#5e3f28',true,12)},
 /* the living-room corner: striped wallpaper, carpet */
 lounge:r=>{r(0,0,FW_W,FW_FL,'#b58a62');for(let x=4;x<FW_W;x+=10)r(x,0,3,FW_FL,'#d8ccbf');r(0,FW_FL-4,FW_W,4,'#5e3f28');r(0,FW_FL-4,FW_W,1,'#8a6142');
  fwFloor(r,'#5c1a24','#3e2a1f',false);for(let i=0;i<30;i++)r((i*37)%120+2,FW_FL+3+(i*11)%16,2,1,'#97242c')},
 /* the cellar: concrete blocks, a small high window onto the lawn, one bare bulb */
 cellar:r=>{brickWall(r,0,0,FW_W,FW_FL,'#474d58','#34373c',20,10);box(r,82,2,30,12,'#34373c');r(84,4,26,8,'#2e4a2b');r(84,4,26,2,'#5a8a44');
  r(62,0,1,7,'#1b1b22');r(60,7,5,5,'#faea9c');fwFloor(r,'#34373c','#2b2f36')},
 /* the balcony: drizzly sky, the house wall with the balcony door, the blocks across the road, concrete floor */
 balcony:r=>{bands2(r,['#6c7380','#9aa3ad','#c9ced6'],0,FW_FL);
  for(const[x,y,w]of[[40,18,22],[66,10,26],[96,22,28]] as number[][]){box(r,x,y,w,FW_FL-y,'#7d7267');for(let wy=y+4;wy<FW_FL-4;wy+=7)for(let wx=x+3;wx<x+w-4;wx+=6)r(wx,wy,3,4,(wx+wy)%3?'#474d58':'#faea9c')}
  box(r,0,0,34,FW_FL,'#d8ccbf');window4(r,8,8,18,36,'#6c7380','#3b6fd1');
  for(let i=0;i<26;i++)r(36+(i*29)%86,(i*17)%44,1,3,'#c9ced6');fwFloor(r,'#9aa3ad','#6c7380')}};
function bands2(r:Fill,cols:string[],y0:number,y1:number){const h=(y1-y0)/cols.length;cols.forEach((c,i)=>r(0,Math.round(y0+i*h),FW_W,Math.ceil(h),c))}
/* what an empty spot shows */
const FW_BASE:Dict<(r:Fill)=>void>={
 box:r=>{r(10,44,44,5,'#fbf7ee');box(r,8,49,48,7,'#d8ccbf');box(r,12,41,13,5,'#c9ced6'); /* your mattress */
  r(74,20,2,26,'#b58a62');box(r,66,44,14,12,'#6c7380');r(68,44,10,2,'#2c4ba6');r(70,41,10,3,'#d8ccbf'); /* mop and bucket */
  box(r,92,8,22,30,'#fbf7ee');r(96,13,14,3,'#1b1b22');r(98,22,3,3,'#c8323b');r(97,38,2,8,'#9aa3ad');r(108,38,2,8,'#c8323b')}, /* the clanking boiler */
 lounge:r=>{box(r,8,20,40,22,'#c9ced6');for(let x=12;x<46;x+=4)r(x,23,1,17,'#9aa3ad');r(10,42,3,4,'#6c7380');r(43,42,3,4,'#6c7380'); /* radiator */
  ['#c8323b','#3b6fd1','#f2c14e','#fbf7ee','#52a84a','#c8323b','#3b6fd1'].forEach((c,i)=>{r(56+(i%2)*2,57-i*4,22,4,c);r(56+(i%2)*2,57-i*4,22,1,lit(c))}); /* property magazines */
  box(r,92,28,32,28,'#97242c');r(92,28,32,4,'#c8323b');r(108,32,1,22,'#5c1a24')}, /* the back of Dale's sofa */
 cellar:r=>{box(r,28,40,22,16,'#8a6142');r(32,37,14,4,'#b58a62');box(r,48,44,20,12,'#8a6142');r(51,42,14,3,'#b58a62');r(70,54,3,2,'#b58a62');r(76,56,3,2,'#b58a62'); /* potato sacks */
  for(let x=4;x<FW_W;x+=8)r(x,2,1,58,'#6c7380');for(let y=4;y<60;y+=8)r(4,y,116,1,'#6c7380');box(r,2,2,3,58,'#9aa3ad');box(r,118,2,3,58,'#9aa3ad'); /* the wire cage */
  r(97,26,4,4,'#9aa3ad');r(98,27,2,3,'#474d58');box(r,95,29,8,7,'#f2c14e')}, /* your padlock */
 balcony:r=>{for(const[x,y]of[[38,6],[54,16],[72,4],[90,14],[106,6]] as number[][]){r(x+5,y+10,1,FW_FL-y-6,'#6c7380');box(r,x,y,11,11,'#c9ced6');r(x+4,y+4,3,3,'#6c7380')} /* five dishes */
  box(r,18,56,12,4,'#34373c');r(20,55,3,1,'#fbf7ee');r(25,55,3,1,'#f2c14e')}}; /* Sharon's ashtray */
/* the builds, by step (lv 1..5) */
const FW_DRAW:Dict<(r:Fill,lv:number)=>void>={
 room:(r,lv)=>{box(r,4,24,4,30,'#5e3f28');box(r,6,40,50,10,'#8a6142');r(9,50,3,6,'#5e3f28');r(50,50,3,6,'#5e3f28');r(6,36,50,5,'#fbf7ee');box(r,22,34,34,7,'#2c4ba6');box(r,9,31,12,5,'#fbf7ee'); /* a bed with legs */
  box(r,94,6,22,42,'#b58a62');r(98,10,14,14,'#8a6142');r(98,28,14,14,'#8a6142');r(97,27,2,2,'#f2c14e');r(84,17,3,2,'#c9ced6');r(85,19,1,10,'#c8323b');r(83,29,5,4,'#fbf7ee'); /* door, hook, lanyard */
  if(lv>=2)box(r,110,25,5,6,'#9aa3ad'); /* the lock on the outside */
  if(lv>=3){box(r,34,4,26,18,'#fbf7ee');r(36,6,22,14,'#52a84a');r(44,9,6,6,'#f2c14e')} /* a poster */
  if(lv>=4){box(r,62,40,22,12,'#8a6142');box(r,80,24,8,28,'#5e3f28');box(r,60,36,6,8,'#5e3f28');r(64,52,2,4,'#3e2a1f');r(82,52,2,4,'#3e2a1f')} /* Dale's recliner */
  if(lv>=5){r(10,58,56,6,'#c8323b');r(12,60,52,1,'#f2c14e');r(12,62,52,1,'#f2c14e');r(68,14,2,22,'#34373c');box(r,62,6,14,8,'#f2c14e')}}, /* rug and lamp */
 bench:(r,lv)=>{box(r,10,34,64,5,'#b58a62');box(r,12,39,4,17,'#8a6142');box(r,68,39,4,17,'#8a6142');r(14,48,56,2,'#8a6142');box(r,16,28,10,6,'#6c7380');r(14,27,14,2,'#9aa3ad'); /* bench and vice */
  if(lv>=2){box(r,12,4,60,22,'#b58a62');for(let x=15;x<70;x+=4)for(let y=7;y<24;y+=4)r(x,y,1,1,'#5e3f28')} /* pegboard */
  if(lv>=3){r(20,8,2,14,'#8a6142');box(r,16,7,10,4,'#6c7380');r(32,8,2,10,'#9aa3ad');box(r,31,17,4,6,'#c8323b');box(r,42,9,16,7,'#c9ced6');box(r,56,8,6,9,'#8a6142');r(66,8,2,14,'#9aa3ad');r(65,7,4,2,'#9aa3ad')} /* tools */
  if(lv>=4){box(r,46,26,18,8,'#c8323b');r(52,23,6,2,'#1b1b22');r(54,29,2,2,'#f2c14e')} /* toolbox */
  if(lv>=5){r(94,0,1,14,'#1b1b22');box(r,88,14,14,6,'#2e7a3e');r(92,20,6,2,'#faea9c');box(r,88,44,14,4,'#8a6142');r(90,48,2,8,'#5e3f28');r(98,48,2,8,'#5e3f28')}}, /* lamp and stool */
 tank:(r,lv)=>{box(r,14,42,64,14,'#3e2a1f');r(46,44,1,10,'#1b1b22');r(42,48,2,2,'#9aa3ad');r(49,48,2,2,'#9aa3ad');
  box(r,14,12,64,30,'#2c4ba6');r(16,16,60,22,'#3b6fd1');r(16,14,60,2,'#a8d6ff');r(16,36,60,4,'#d8ccbf');r(12,10,68,3,'#1b1b22');box(r,70,16,4,10,'#9aa3ad');
  if(lv>=3){r(28,30,10,6,'#9aa3ad');r(28,28,2,2,'#9aa3ad');r(32,28,2,2,'#9aa3ad');r(36,28,2,2,'#9aa3ad');r(32,32,2,4,'#1b2550')} /* a little castle */
  const F:[number,number,string][]=[[22,20,'#f28c28'],[50,26,'#f2c14e'],[60,18,'#c8323b'],[34,24,'#52a84a'],[44,19,'#8a5aa8']];
  for(let i=0;i<Math.min(lv,5);i++){const[x,y,c]=F[i];r(x,y,5,3,c);r(x-2,y,2,1,c);r(x-2,y+2,2,1,c);r(x+3,y,1,1,'#1b1b22')}
  if(lv>=2)for(const[x,y]of[[26,17],[54,22],[40,15],[66,20]])r(x,y,1,1,'#a8d6ff');
  if(lv>=4)r(14,10,64,2,'#8a5aa8');
  if(lv>=5)for(const[x,h]of[[18,14],[21,10],[64,12],[67,16]])r(x,36-h,2,h,x%2?'#52a84a':'#2e7a3e')},
 boxes:(r,lv)=>{if(lv>=4){for(let x=4;x<FW_W;x+=12)r(x,4,1,40,'#b58a62');r(4,10,116,1,'#b58a62');r(4,24,116,1,'#b58a62')} /* trellis */
  const n=[1,2,2,3,3][lv-1]||1,h=6+lv*4;for(let i=0;i<n;i++){const x=6+i*38;
   for(const dx of[6,16,26]){r(x+dx,46-h,2,h,'#2e7a3e');r(x+dx-3,48-h,8,4,'#52a84a');r(x+dx-2,46-(h>>1),6,3,'#3d6b34');if(lv>=2)box(r,x+dx+2,52-h,4,4,'#c8323b')}
   box(r,x,46,34,10,'#8a6142');r(x+2,46,30,2,'#3e2a1f')}
  if(lv>=5){r(113,12,2,36,'#2e7a3e');r(108,24,6,3,'#52a84a');box(r,106,2,15,12,'#f2c14e');r(110,5,7,6,'#5e3f28')}}, /* a sunflower */
 kitchen:(r,lv)=>{box(r,4,34,60,22,'#d8ccbf');r(4,32,60,3,'#6c7380');r(33,38,1,16,'#a99b8b');r(28,42,2,1,'#6c7380');r(38,42,2,1,'#6c7380');r(10,31,12,2,'#1b1b22');r(30,31,12,2,'#1b1b22');
  box(r,72,8,26,48,'#fbf7ee');r(72,26,26,1,'#9aa3ad');r(94,12,2,10,'#9aa3ad');r(94,30,2,14,'#9aa3ad');
  if(lv>=2){box(r,12,24,10,7,'#6c7380');r(15,18,1,3,'#fbf7ee');r(18,16,1,3,'#fbf7ee')} /* a pot on */
  if(lv>=3)box(r,90,25,5,6,'#f2c14e'); /* the fridge lock */
  if(lv>=4){r(4,16,56,2,'#8a6142');['#c8323b','#f2c14e','#52a84a','#f28c28','#3b6fd1'].forEach((c,i)=>box(r,8+i*10,9,7,7,c))} /* spice shelf */
  if(lv>=5){box(r,6,0,40,8,'#9aa3ad');r(14,8,24,2,'#6c7380')}}, /* extractor hood */
 trophy:(r,lv)=>{box(r,30,4,52,52,'#5e3f28');r(34,8,44,44,'#1b2550');r(36,10,2,10,'#3b6fd1');r(39,10,1,5,'#3b6fd1');r(32,56,4,4,'#3e2a1f');r(76,56,4,4,'#3e2a1f');
  const sh=Math.min(lv+1,4),gap=Math.floor(44/sh);for(let i=1;i<=sh;i++)r(34,8+i*gap-2,44,2,'#8a6142');
  const t=flatTroph(),cols=['#f2c14e','#c9ced6','#b58a62'];let n=0;for(let i=1;i<=sh&&n<t;i++)for(let x=37;x<74&&n<t;x+=8,n++){const y=8+i*gap-2,c=cols[n%3];r(x,y-7,5,4,c);r(x,y-7,1,4,lit(c));r(x+2,y-3,1,2,c);r(x+1,y-1,3,1,c)}
  if(lv>=4){r(70,8+gap-12,4,8,'#b58a62');r(69,8+gap-4,6,2,'#5e3f28')} /* Dale's darts trophy, moved to the middle in his head */
  if(lv>=5){r(30,2,52,3,'#f2c14e');r(40,0,2,2,'#faea9c');r(70,0,2,2,'#faea9c')}},
 gym:(r,lv)=>{box(r,82,4,30,52,'#b58a62');r(86,8,22,48,'#3e2a1f');box(r,80,12,34,3,'#c9ced6'); /* door frame and bar */
  box(r,14,46,10,10,'#2c4ba6');r(14,45,10,2,'#9aa3ad');r(16,50,6,3,'#fbf7ee');box(r,28,46,10,10,'#c8323b');r(28,45,10,2,'#9aa3ad');r(30,50,6,3,'#fbf7ee'); /* paint tins */
  if(lv>=2){box(r,90,15,14,22,'#3d6b34');r(94,15,6,3,'#2e4a2b');r(96,18,1,16,'#2e4a2b')} /* Dale's jacket lives here now */
  if(lv>=3){r(6,58,60,5,'#52a84a');r(6,58,60,1,'#94d26a')}
  if(lv>=4){r(46,52,26,2,'#6c7380');r(48,47,4,6,'#1b1b22');r(52,49,8,2,'#9aa3ad');r(60,47,4,6,'#1b1b22')}
  if(lv>=5){box(r,40,4,24,32,'#9aa3ad');r(42,6,20,28,'#a8d6ff');r(45,8,6,2,'#fbf7ee');r(45,10,2,3,'#fbf7ee')}}};
/* things that sit in front of everything in a room (the balcony railing) */
const FW_FRONT:Dict<(r:Fill)=>void>={balcony:r=>{r(0,52,FW_W,3,'#34373c');r(0,52,FW_W,1,'#6c7380');for(let x=2;x<FW_W;x+=6)r(x,55,1,13,'#34373c')}};
const flatWC:Dict<string>={};
function flatPicW(say:string){const T=flatSt(),key=FLAT_SLOTS.map(S=>!flatOpen(S.k)?'-':T[S.k]&&FLAT[T[S.k].k]?T[S.k].k+T[S.k].lv:'0').join(',')+'|'+flatTroph();
 if(!flatWC[key]){const c=document.createElement('canvas');c.width=256;c.height=144;const x=c.getContext('2d')!;x.fillStyle=palSnap('#1b1b22');x.fillRect(0,0,256,144);
  for(const S of FLAT_SLOTS){const P=FW_PANEL[S.k];
   const r:Fill=(a,b,w,h,col)=>{const X0=Math.max(0,Math.round(a)),Y0=Math.max(0,Math.round(b)),X1=Math.min(FW_W,Math.round(a)+w),Y1=Math.min(FW_H,Math.round(b)+h);if(X1<=X0||Y1<=Y0)return;x.fillStyle=palSnap(col);x.fillRect(P.x+X0,P.y+Y0,X1-X0,Y1-Y0)};
   if(!flatOpen(S.k)){r(0,0,FW_W,FW_H,'#2b2f36');for(let y=0;y<FW_H;y+=8)r(0,y,FW_W,1,'#1b1b22');
    r(55,18,3,14,'#9aa3ad');r(66,18,3,14,'#9aa3ad');r(55,16,14,3,'#9aa3ad');box(r,51,30,22,18,'#6c7380');r(60,35,4,4,'#1b1b22');r(61,39,2,4,'#1b1b22');continue} /* still locked */
   FW_ROOM[S.k](r);const b=T[S.k];if(b&&FW_DRAW[b.k])FW_DRAW[b.k](r,b.lv);else FW_BASE[S.k](r);if(FW_FRONT[S.k])FW_FRONT[S.k](r);
   r(0,0,FW_W,2,'#1b1b22');r(FW_W-2,0,2,FW_FL,'#34373c')} /* ceiling shadow and the shaded right wall edge */
  flatWC[key]=c.toDataURL()}
 return `<img class="flatpic flatw" src="${flatWC[key]}" alt="${esc('The Pruitt flat. '+say)}" width="256" height="144">`}
