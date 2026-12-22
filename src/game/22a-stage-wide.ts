/* ---------- Area backgrounds drawn directly in 256x144 (Paket 5, Lutz 21.12.2026: "Ja, alle neu zeichnen").
   Same rules for every picture: the back wall (or the far scene) runs down to the floor line BGW_FL = 96, the floor in front
   (96-143) is drawn in perspective toward a vanishing point above the middle, light comes from the top left (lit top/left
   edges, shade on the right/bottom), only palette colours (every fill goes through palSnap). stageDepth(…, full) adds the
   shade bands on top. Areas without an entry here still use the old 200x72 painter, scaled ---------- */
const BGW_FL=96;
type Fill=(x:number,y:number,w:number,h:number,c:string)=>void;
const BGW:Dict<(r:Fill,x:CanvasRenderingContext2D,rnd:()=>number,boss?:boolean)=>void>={};
const lit=(c:string)=>palStep(c,'#ffffff',1),shd=(c:string)=>palStep(c,'#000000',-1);
/* a solid block with a lit top/left edge and a shaded right/bottom edge (2 px), the basic "plastic" shape */
function box(r:Fill,x:number,y:number,w:number,h:number,c:string,edge=1){r(x,y,w,h,c);r(x,y,w,edge,lit(c));r(x,y,edge,h,lit(c));r(x+w-2,y,2,h,shd(c));r(x,y+h-2,w,2,shd(c))}
/* bands of colour from the top (sky, gradients in steps) */
function bands(r:Fill,cols:string[],y0:number,y1:number){const h=(y1-y0)/cols.length;cols.forEach((c,i)=>r(0,Math.round(y0+i*h),256,Math.ceil(h),c))}
function brickWall(r:Fill,x0:number,y0:number,w:number,h:number,base:string,mort:string,bw=16,bh=8){r(x0,y0,w,h,base);
 for(let y=y0;y<y0+h;y+=bh){r(x0,y,w,1,mort);for(let x=x0+((y-y0)/bh%2?bw/2:0);x<x0+w;x+=bw)r(x,y,1,bh,mort)}}
function plankWall(r:Fill,x0:number,y0:number,w:number,h:number,base:string,seam:string,pw=10){r(x0,y0,w,h,base);for(let x=x0;x<x0+w;x+=pw){r(x,y0,1,h,seam);r(x+1,y0,1,h,lit(base))}}
function speckle(r:Fill,rnd:()=>number,x0:number,y0:number,w:number,h:number,cols:string[],n:number,sw=2,sh=1){for(let i=0;i<n;i++)r(x0+fl(rnd()*w),y0+fl(rnd()*h),sw,sh,cols[i%cols.length])}
/* the floor 96-143 in perspective: base colour, rows getting wider toward the front, seams to a vanishing point (tiles) */
function floorP(r:Fill,base:string,seam:string,tiles=true,vx=128,vy=40,step=26){r(0,BGW_FL,256,144-BGW_FL,base);
 for(const d of[3,8,14,22,32,44])r(0,BGW_FL+d,256,1,seam);
 if(tiles)for(let k=-12;k<=12;k++){const bx=vx+k*step;for(let y=BGW_FL+1;y<144;y++){const X=Math.round(vx+(bx-vx)*(y-vy)/(144-vy));if(X>=0&&X<256)r(X,y,1,1,seam)}}}
function window4(r:Fill,x:number,y:number,w:number,h:number,frame:string,glass:string,shine=true){box(r,x-2,y-2,w+4,h+4,frame);r(x,y,w,h,glass);r(x+(w>>1),y,1,h,frame);r(x,y+(h>>1),w,1,frame);if(shine){r(x+2,y+2,3,1,lit(glass));r(x+2,y+3,1,2,lit(glass))}}
function glow(x:CanvasRenderingContext2D,cx:number,cy:number,rad:number,rgba:string){for(const k of[1,.66,.4]){x.fillStyle=rgba;x.beginPath();x.arc(cx,cy,rad*k,0,7);x.fill()}}
function bushRow(r:Fill,rnd:()=>number,y:number,berries:string){for(let i=0;i<11;i++){const bx=fl(i*24+rnd()*6);r(bx,y-12,22,14,'#2e4a2b');r(bx+3,y-16,16,5,'#3d6b34');r(bx+5,y-17,10,2,'#5a8a44');for(let k=0;k<3;k++)r(bx+3+fl(rnd()*16),y-12+fl(rnd()*10),2,2,berries)}}

/* ---------------- the block ---------------- */
Object.assign(BGW,{
 /* the old boxing club: brick hall, high windows, a banner, lockers, a heavy bag; you fight inside the ring */
 hall(r,x,rnd){brickWall(r,0,0,256,96,'#4f463e','#3e2a1f');r(0,0,256,6,'#2b2f36');
  for(const wx of[30,104,178])window4(r,wx,12,46,22,'#2b2f36','#2c4ba6');
  r(70,40,116,16,'#97242c');r(70,40,116,2,'#c8323b');r(70,54,116,2,'#5c1a24');for(let i=76;i<182;i+=8)r(i,46,4,4,'#f2c14e');
  for(let i=0;i<4;i++){box(r,4+i*13,44,12,52,'#474d58');r(7+i*13,50,6,1,'#2b2f36');r(7+i*13,53,6,1,'#2b2f36');r(13+i*13,68,2,4,'#9aa3ad')}
  r(222,0,2,40,'#6c7380');box(r,214,40,18,40,'#97242c');r(214,56,18,3,'#5c1a24');r(216,42,3,36,'#c8323b');
  floorP(r,'#2c4ba6','#1b2550');speckle(r,rnd,0,BGW_FL+4,256,44,['#3b6fd1'],40);
  /* the ring: posts in the corners and three ropes behind you */
  for(const px of[2,248]){box(r,px,58,7,60,'#c9ced6');r(px,58,7,4,'#9aa3ad')}
  for(const[y,c]of[[66,'#c8323b'],[78,'#fbf7ee'],[90,'#c8323b']] as [number,string][]){r(8,y,240,2,c);r(8,y+2,240,1,shd(c))}},
 /* Mrs Annen's garden: sky, a wooden fence with bushes, her shed, grass with a dug patch */
 garden(r,x,rnd){bands(r,['#3b6fd1','#6fa0f0','#a8d6ff','#bdf2e6'],0,44);
  for(const[cx,cy]of[[30,10],[150,18],[214,6]] as [number,number][]){r(cx,cy,30,5,'#fbf7ee');r(cx+6,cy-4,16,4,'#fbf7ee');r(cx,cy+4,30,1,'#c9ced6')}
  plankWall(r,0,40,256,56,'#8a6142','#5e3f28',10);for(let i=0;i<256;i+=10)r(i+3,36,4,4,'#8a6142');r(0,54,256,3,'#5e3f28');r(0,80,256,3,'#5e3f28');
  box(r,184,24,62,72,'#7d7267');for(let y=0;y<16;y++)r(180+y/2,24-y,70-y,1,'#97242c');r(206,56,22,40,'#3e2a1f');r(194,36,12,10,'#f2c14e');r(199,36,1,10,'#7d7267');
  bushRow(r,rnd,96,'#c8323b');
  floorP(r,'#3d6b34','#2e4a2b',false);speckle(r,rnd,0,BGW_FL+2,256,46,['#5a8a44','#94d26a'],140,1,2);
  r(84,112,88,24,'#8a6142');r(86,114,84,2,'#b58a62');speckle(r,rnd,86,116,84,18,['#5e3f28','#b58a62'],40,3,2)},
 /* the back yard: dusk, a brick wall with a notice board, a carpet-beating frame, the bins, chalk on the concrete */
 yard(r,x,rnd){bands(r,['#1b2550','#2c4ba6','#3b6fd1','#6fa0f0'],0,40);for(let i=0;i<10;i++)r(fl(rnd()*256),fl(rnd()*24),1,1,'#fbf7ee');
  brickWall(r,0,40,256,56,'#97242c','#5c1a24',14,7);r(0,38,256,3,'#7d7267');
  box(r,20,52,54,28,'#d8ccbf');r(24,56,46,20,'#b58a62');for(const[i,c]of[[28,'#c8323b'],[40,'#f2c14e'],[52,'#fbf7ee']] as [number,string][])r(i,59,9,13,c);
  box(r,150,26,4,70,'#6c7380');box(r,186,26,4,70,'#6c7380');r(150,26,40,3,'#9aa3ad');r(156,34,26,30,'#97242c');r(158,36,3,26,'#c8323b');r(156,48,26,2,'#5c1a24');
  box(r,208,62,20,34,'#2e7a3e');r(206,60,24,4,'#1d4a30');box(r,232,62,20,34,'#2c4ba6');r(230,60,24,4,'#1b2550');
  floorP(r,'#7d7267','#4f463e',false);speckle(r,rnd,0,BGW_FL+2,256,46,['#a99b8b'],60);
  for(const[cx,cy,w,h]of[[70,104,30,12],[100,104,30,12],[85,116,30,14],[85,130,30,13]] as number[][]){r(cx,cy,w,1,'#fbf7ee');r(cx,cy+h,w,1,'#fbf7ee');r(cx,cy,1,h,'#fbf7ee');r(cx+w,cy,1,h+1,'#fbf7ee')}
  r(160,124,26,8,'#1b1b22');r(164,120,18,4,'#1b1b22')},
 /* the cellar: rough stone, shelves of jars, one bare bulb, cobwebs; a dark concrete floor */
 cellar(r,x,rnd){r(0,0,256,96,'#474d58');for(let y=0;y<96;y+=10){const o=fl(rnd()*12);r(0,y,256,1,'#2b2f36');for(let i=o;i<256;i+=14+fl(rnd()*10))r(i,y,1,10,'#2b2f36')}
  speckle(r,rnd,0,0,256,96,['#6c7380','#34373c'],90);
  for(const sy of[40,66]){box(r,10,sy,80,4,'#5e3f28');for(let i=0;i<9;i++){const tx=14+i*8,h=8+fl(rnd()*6),c=['#c8323b','#3b6fd1','#f2c14e','#9aa3ad','#52a84a'][fl(rnd()*5)];box(r,tx,sy-h,6,h,c);r(tx+1,sy-h,4,2,'#c9ced6')}}
  r(150,0,1,22,'#1b1b22');r(147,22,7,7,'#faea9c');glow(x,150,26,40,'rgba(250,234,156,.06)');
  for(let i=0;i<7;i++){r(256-i*7,0,1,i*6,'#9aa3ad')}for(let k=1;k<5;k++)r(220+k*6,k*5,36-k*6,1,'#9aa3ad');
  box(r,196,58,40,38,'#5e3f28');r(200,62,32,2,'#3e2a1f');r(200,74,32,2,'#3e2a1f');
  floorP(r,'#34373c','#262a30',false);for(let i=0;i<10;i++)r(fl(rnd()*240),BGW_FL+6+fl(rnd()*40),8+fl(rnd()*10),2,'#262a30')},
 /* the old bunker: concrete panels, pipes, a hazard band, a red alarm light, bunk frames and sandbags */
 bunker(r,x,rnd,boss){r(0,0,256,96,'#5a6a4e');for(let i=0;i<256;i+=32)r(i,0,1,96,'#3e4a36');r(0,48,256,1,'#3e4a36');speckle(r,rnd,0,0,256,96,['#6b7c5e'],60);
  box(r,0,8,256,6,'#6c7380');box(r,0,18,256,4,'#8a6142');for(let i=14;i<256;i+=38)box(r,i,6,5,10,'#474d58');
  for(let i=0;i<256;i+=12){r(i,78,6,6,'#f2c14e');r(i+6,78,6,6,'#1b1b22')}
  box(r,120,26,12,7,'#c8323b');glow(x,126,30,26,'rgba(200,50,59,.08)');
  for(const y of[30,56]){r(10,y,60,3,'#6c7380');r(12,y-4,56,4,'#8a6142')}r(10,30,3,48,'#6c7380');r(67,30,3,48,'#6c7380');
  for(const[sx,sy]of[[180,70],[200,70],[220,70],[190,62],[210,62],[200,54]] as [number,number][]){box(r,sx,sy,20,9,'#a99b8b');r(sx+1,sy+4,18,1,'#7d7267')}
  floorP(r,'#3e4a36','#2b2f36');
  if(boss){for(let i=0;i<70;i++)r(130+fl(rnd()*110),BGW_FL+fl(rnd()*30),4,2,['#fbf7ee','#d8ccbf','#f4efe6'][i%3]);box(r,190,80,40,16,'#fbf7ee')}}});

/* ---------------- shop scenes in full size (Lutz 21.12.2026: "die Läden etwas mehr Einrichtung geben") ----------------
   The owner stands behind the counter that sceneHtml() lays over rows ~100-136, so the room shows above and beside it */
function shelfUnit(r:Fill,rnd:()=>number,x:number,y:number,w:number,h:number,rows:number,cols:string[],wood='#5e3f28'){box(r,x,y,w,h,shd(wood));const rh=h/rows;
 for(let k=0;k<rows;k++){const sy=Math.round(y+(k+1)*rh)-3;r(x+2,sy,w-4,3,wood);r(x+2,sy,w-4,1,lit(wood));
  for(let i=x+4;i<x+w-6;){const bw=3+fl(rnd()*4),bh=Math.min(rh-5,5+fl(rnd()*(rh-8))),c=cols[fl(rnd()*cols.length)];r(i,sy-bh,bw,bh,c);r(i,sy-bh,bw,1,lit(c));r(i+bw-1,sy-bh,1,bh,shd(c));i+=bw+1}}}
function poster(r:Fill,x:number,y:number,w:number,h:number,bg:string,fg:string){box(r,x,y,w,h,bg);r(x+3,y+4,w-6,3,fg);for(let k=y+10;k<y+h-4;k+=4)r(x+3,k,w-6-((k*7)%9),1,shd(bg));r(x+w/2-1,y-2,2,3,'#c8323b')}
function plant(r:Fill,x:number,y:number){box(r,x,y,14,12,'#cc6526');r(x+2,y-12,10,12,'#2e7a3e');r(x-3,y-8,6,6,'#52a84a');r(x+11,y-9,6,6,'#52a84a');r(x+4,y-16,6,5,'#94d26a')}
function lamp(r:Fill,x:CanvasRenderingContext2D,cx:number,len:number,shade:string,col='rgba(250,234,156,.07)'){r(cx,0,1,len,'#1b1b22');box(r,cx-7,len,15,6,shade);r(cx-3,len+6,7,2,'#faea9c');glow(x,cx,len+10,34,col)}
function clockW(r:Fill,cx:number,cy:number){box(r,cx-7,cy-7,15,15,'#fbf7ee');r(cx,cy-5,1,6,'#1b1b22');r(cx,cy,4,1,'#1b1b22');r(cx-7,cy-7,15,1,'#1b1b22')}
function sign(r:Fill,x:number,y:number,w:number,bg:string,fg:string,h=12){box(r,x,y,w,h,bg);for(let i=x+4;i<x+w-4;i+=6)r(i,y+h/2-2,4,4,fg)}
const shopFloor=(r:Fill,rnd:()=>number,base:string,seam:string,tiles=true)=>{floorP(r,base,seam,tiles);speckle(r,rnd,0,BGW_FL+4,256,44,[lit(base)],24)};
Object.assign(BGW,{
 shop_morna(r,x,rnd){r(0,0,256,96,'#2c4ba6');r(0,0,256,8,'#1b2550');for(let i=0;i<256;i+=32)r(i+8,2,18,3,'#fbf7ee');
  const goods=['#c8323b','#f2c14e','#52a84a','#f09440','#3b6fd1','#fbf7ee','#ee7ab4'];shelfUnit(r,rnd,4,18,72,78,4,goods);shelfUnit(r,rnd,180,18,72,78,4,goods);
  sign(r,88,12,80,'#f2c14e','#2c4ba6',14);poster(r,96,34,24,30,'#fbf7ee','#c8323b');poster(r,136,34,24,30,'#faea9c','#2c4ba6');
  box(r,84,70,30,26,'#9aa3ad');r(86,72,26,6,'#a8d6ff');for(let i=0;i<4;i++)r(88+i*6,82,4,4,goods[i]);   /* a fridge */
  for(let i=0;i<5;i++)box(r,124+i*9,82,8,14,'#cc6526');shopFloor(r,rnd,'#d8ccbf','#a99b8b')},
 shop_walentino(r,x,rnd){r(0,0,256,96,'#f4efe6');for(let i=0;i<256;i+=8)for(let y=0;y<60;y+=8)if((i+y)/8%2<1)r(i,y,8,8,'#e8636d');r(0,60,256,36,'#8a6142');r(0,60,256,2,'#b58a62');
  for(let i=0;i<256;i+=20)r(i,62,1,34,'#5e3f28');box(r,90,14,76,32,'#5e3f28');r(94,18,68,24,'#faea9c');for(let k=22;k<40;k+=5)r(98,k,40+((k*5)%20),2,'#97242c');
  for(const px of[20,226]){box(r,px,30,16,22,'#2e7a3e');r(px+3,24,10,7,'#cc9450');r(px+5,20,6,4,'#2e7a3e')}   /* wine bottles in straw */
  for(const tx of[30,170]){box(r,tx,70,56,6,'#fbf7ee');for(let k=0;k<56;k+=8)r(tx+k,70,4,6,'#c8323b');r(tx+6,76,3,20,'#5e3f28');r(tx+47,76,3,20,'#5e3f28');box(r,tx+22,62,6,8,'#f2c14e');r(tx+24,58,2,4,'#faea9c')}
  lamp(r,x,128,8,'#2e7a3e');shopFloor(r,rnd,'#a0703a','#6e4a24')},
 shop_jeweller(r,x,rnd){r(0,0,256,96,'#38215a');for(let i=0;i<256;i+=16)r(i,0,1,96,'#673c92');r(0,0,256,6,'#c49a22');r(0,90,256,6,'#c49a22');
  for(let i=0;i<4;i++){const bx=8+i*62;box(r,bx,18,48,36,'#1b1b22');r(bx+2,20,44,32,'#474d58');r(bx+2,20,44,1,'#9aa3ad');for(let k=0;k<4;k++){const c=['#ee7ab4','#70dcc9','#f2c14e','#cdb2f0'][(i+k)%4];r(bx+6+k*10,36,6,6,c);r(bx+6+k*10,36,2,2,'#fbf7ee');r(bx+5+k*10,42,8,2,'#c9ced6')}}
  box(r,110,60,36,30,'#474d58');r(116,66,24,18,'#2b2f36');r(126,72,4,4,'#c49a22');   /* the safe */
  lamp(r,x,64,4,'#c49a22','rgba(250,234,156,.09)');lamp(r,x,192,4,'#c49a22','rgba(250,234,156,.09)');shopFloor(r,rnd,'#2b2f36','#1b1b22')},
 shop_bingo(r,x,rnd){r(0,0,256,96,'#94d26a');r(0,60,256,36,'#52a84a');r(0,58,256,3,'#2e7a3e');
  box(r,16,10,64,42,'#fbf7ee');for(let i=0;i<8;i++)for(let k=0;k<5;k++)r(19+i*7,13+k*7,6,6,(i+k)%3?'#d8ccbf':'#c8323b');
  r(100,6,60,4,'#bf3f85');for(let i=0;i<14;i++)r(102+i*4,10,3,4,['#f2c14e','#3b6fd1','#c8323b'][i%3]);
  box(r,196,30,38,30,'#c49a22');r(200,34,30,22,'#faea9c');for(let k=0;k<5;k++)r(204+k*5,40+(k%2)*6,4,4,['#c8323b','#3b6fd1','#52a84a','#f09440','#ee7ab4'][k]);   /* the bingo cage */
  for(const tx of[20,90,160]){box(r,tx,74,60,5,'#d8ccbf');r(tx+4,79,2,17,'#6c7380');r(tx+54,79,2,17,'#6c7380');r(tx+10,70,10,4,'#fbf7ee');r(tx+30,70,10,4,'#fbf7ee')}
  clockW(r,130,30);plant(r,236,82);shopFloor(r,rnd,'#c9ced6','#9aa3ad')},
 shop_zomaco(r,x,rnd){r(0,0,256,96,'#fbf7ee');r(0,0,256,10,'#bf3f85');sign(r,96,14,64,'#1b1b22','#ee7ab4',12);
  for(const bx of[6,170]){r(bx,24,80,3,'#6c7380');for(let i=0;i<10;i++){const c=['#bf3f85','#1b1b22','#fbf7ee','#f2c14e','#6fa0f0','#52a84a'][i%6];r(bx+3+i*8,27,1,4,'#6c7380');box(r,bx+i*8,30,7,26+(i%3)*4,c)}}
  box(r,104,34,20,52,'#c9ced6');r(106,36,16,48,'#a8d6ff');r(108,38,2,20,'#fbf7ee');   /* the mirror */
  for(const mx of[136,150]){r(mx+4,40,6,8,'#e8b48c');box(r,mx,48,14,26,'#bf3f85');r(mx+5,74,4,22,'#9aa3ad')}   /* two dummies */
  plant(r,6,84);shopFloor(r,rnd,'#c9ced6','#9aa3ad')},
 shop_phone(r,x,rnd){r(0,0,256,96,'#1b2550');sign(r,80,6,96,'#3b6fd1','#fbf7ee',12);
  for(let y=24;y<86;y+=12)for(let i=6;i<250;i+=11){if(i>94&&i<162&&y>56)continue;box(r,i,y,9,11,'#1b1b22');r(i+1,y+1,7,8,rnd()<.25?'#6fa0f0':'#2b2f36');if(rnd()<.15)r(i+2,y+2,5,1,'#c9ced6')}
  box(r,100,60,56,30,'#474d58');r(104,64,48,22,'#1b1b22');r(108,68,30,2,'#70dcc9');r(108,72,22,2,'#70dcc9');r(108,76,36,2,'#70dcc9');   /* a repair monitor */
  lamp(r,x,128,14,'#6c7380','rgba(112,220,201,.06)');shopFloor(r,rnd,'#474d58','#2b2f36')},
 shop_laser(r,x,rnd){plankWall(r,0,0,256,96,'#cc9450','#a0703a',12);r(0,0,256,4,'#6e4a24');
  for(let y=16;y<80;y+=16){box(r,6,y,80,3,'#6e4a24');for(let i=8;i<82;i+=10)box(r,i,y-9,8,9,['#b58a62','#e8c088','#8a6142'][fl(i/10)%3])}
  box(r,170,20,80,52,'#474d58');r(174,24,72,30,'#2b2f36');glow(x,207,40,22,'rgba(232,99,109,.12)');   /* the beam itself moves (SCENE_ANIM) */r(174,58,72,10,'#6c7380');for(let i=178;i<242;i+=8)r(i,60,4,4,'#94d26a');
  box(r,110,8,40,30,'#fbf7ee');r(114,12,32,20,'#faea9c');r(122,16,16,12,'#ee7ab4');   /* the ring light */
  for(let i=0;i<5;i++)box(r,96+i*14,80,12,16,'#b58a62');shopFloor(r,rnd,'#8a6142','#5e3f28',false)},
 shop_batrick(r,x,rnd){plankWall(r,0,0,256,96,'#8a6142','#5e3f28',14);
  box(r,8,10,100,50,'#5e3f28');for(const[tx,th,c]of[[16,30,'#9aa3ad'],[28,22,'#c8323b'],[40,34,'#9aa3ad'],[54,18,'#f2c14e'],[66,28,'#9aa3ad'],[80,24,'#8a6142'],[94,30,'#9aa3ad']] as [number,number,string][]){r(tx,14,3,th,c);r(tx-2,14,7,4,shd(c))}
  sign(r,130,10,96,'#fbf7ee','#1b1b22',14);box(r,130,30,30,22,'#f2c14e');r(134,34,22,14,'#1b1b22');r(138,38,14,2,'#f2c14e');   /* MEASURE TWICE sign and a radio */
  for(let i=0;i<6;i++)box(r,170+i*13,48,10,48,['#b58a62','#cc9450','#8a6142'][i%3]);
  box(r,8,70,90,8,'#b58a62');r(12,78,4,18,'#5e3f28');r(90,78,4,18,'#5e3f28');box(r,40,62,20,8,'#6c7380');
  shopFloor(r,rnd,'#b58a62','#8a6142',false);speckle(r,rnd,0,BGW_FL,256,48,['#e8c088'],60,2,1)},
 shop_second(r,x,rnd){r(0,0,256,96,'#f6a5a8');for(let i=0;i<256;i+=12)r(i,0,6,96,'#f9c2dc');r(0,0,256,6,'#bf3f85');
  r(6,20,120,3,'#6c7380');const cs=['#c8323b','#f09440','#f2c14e','#52a84a','#3b6fd1','#9a6dcf'];for(let i=0;i<18;i++){r(10+i*6.5,23,1,3,'#6c7380');box(r,8+i*6.5,26,6,30+(i%4)*3,cs[fl(i/3)])}
  box(r,150,52,44,26,'#474d58');r(156,44,22,8,'#2b2f36');r(166,40,4,4,'#9aa3ad');r(176,60,10,4,'#fbf7ee');   /* the sewing machine on its table */
  r(150,78,44,3,'#8a6142');r(152,81,3,15,'#5e3f28');r(189,81,3,15,'#5e3f28');
  box(r,206,30,40,40,'#fbf7ee');for(let k=0;k<4;k++)r(210,36+k*8,32,2,'#f6a5a8');sign(r,206,12,40,'#bf3f85','#fbf7ee',10);
  for(let i=0;i<4;i++)box(r,10+i*20,74,18,22,['#cc9450','#b58a62'][i%2]);shopFloor(r,rnd,'#b58a62','#8a6142',false)},
 shop_spoke(r,x,rnd){r(0,0,256,96,'#6c7380');r(0,0,256,6,'#474d58');r(0,88,256,8,'#f2c14e');for(let i=0;i<256;i+=16)r(i,88,8,8,'#1b1b22');
  for(const bx of[10,96,182]){r(bx+30,0,1,14,'#9aa3ad');x.strokeStyle=palSnap('#1b1b22');x.lineWidth=3;for(const wx of[bx+12,bx+50]){x.beginPath();x.arc(wx,30,12,0,7);x.stroke()}r(bx+12,28,38,3,'#c8323b');r(bx+30,18,3,12,'#c8323b');r(bx+44,16,8,3,'#1b1b22')}
  box(r,20,56,60,30,'#474d58');for(let i=0;i<6;i++)r(24+i*9,60,6,20,['#9aa3ad','#c8323b','#f2c14e'][i%3]);   /* parts wall */
  for(let i=0;i<3;i++){box(r,190+i*20,62,16,26,'#1b1b22');r(193+i*20,66,10,10,'#474d58')}   /* tyres */
  shopFloor(r,rnd,'#474d58','#2b2f36')},
 shop_display(r,x,rnd){r(0,0,256,96,'#fbf7ee');r(0,0,256,6,'#2db3a6');r(0,60,256,36,'#c9ced6');r(0,58,256,3,'#9aa3ad');
  for(let i=0;i<7;i++){const sx=8+i*35;box(r,sx,14,28,20,'#1b1b22');r(sx+2,16,24,16,i%3?'#2b2f36':'#6fa0f0');if(i%3)r(sx+4,18,14,1,'#9aa3ad');r(sx+12,34,4,4,'#474d58')}
  r(150,0,2,40,'#474d58');box(r,138,40,26,8,'#9aa3ad');r(146,48,10,4,'#a8d6ff');glow(x,151,56,26,'rgba(168,214,255,.08)');
  box(r,10,66,60,30,'#fbf7ee');for(let i=0;i<4;i++)box(r,14+i*14,70,10,12,'#474d58');plant(r,234,84);shopFloor(r,rnd,'#c9ced6','#9aa3ad')},
 shop_copy(r,x,rnd){r(0,0,256,96,'#c9ced6');r(0,0,256,6,'#474d58');const cs=['#c8323b','#f2c14e','#52a84a','#3b6fd1','#ee7ab4','#f09440','#fbf7ee'];
  for(let y=12;y<90;y+=7)for(let i=0;i<7;i++)box(r,6+i*12,y,11,6,cs[(i+y)%7]);
  box(r,170,22,80,66,'#6c7380');r(174,28,72,12,'#474d58');r(180,46,56,6,'#fbf7ee');r(184,52,48,16,'#fbf7ee');r(186,56,30,1,'#9aa3ad');r(186,60,36,1,'#9aa3ad');r(240,30,4,4,'#52a84a');   /* the big printer */
  poster(r,104,20,26,34,'#faea9c','#3b6fd1');poster(r,136,24,22,28,'#fbf7ee','#c8323b');clockW(r,120,72);shopFloor(r,rnd,'#9aa3ad','#6c7380')},
 shop_grill(r,x,rnd){brickWall(r,0,0,256,96,'#474d58','#2b2f36');
  box(r,12,10,84,52,'#1b1b22');r(16,14,76,44,'#3e2a1f');for(let y=18;y<54;y+=7){r(20,y,50,2,'#faea9c');r(76,y,12,2,'#f2c14e')}   /* menu board */
  box(r,120,52,130,14,'#2b2f36');r(124,48,122,4,'#6c7380');for(let i=0;i<10;i++){box(r,126+i*12,42,9,6,['#97242c','#cc6526','#5e3f28'][i%3])}r(124,64,122,6,'#f09440');glow(x,185,50,40,'rgba(240,148,64,.1)');
  for(const sx of[140,190,230])r(sx,0,10,40,'#6c7380');speckle(r,rnd,120,0,130,40,['#9aa3ad'],30,3,2);
  box(r,12,70,24,26,'#97242c');box(r,40,74,20,22,'#52a84a');shopFloor(r,rnd,'#7d7267','#4f463e')},
 shop_vend(r,x,rnd){r(0,0,256,96,'#38215a');for(let i=0;i<256;i+=24)r(i,0,12,96,'#2c4ba6');r(0,0,256,4,'#ee7ab4');r(0,92,256,4,'#ee7ab4');
  for(let i=0;i<4;i++){const vx=12+i*62;box(r,vx,20,44,76,['#c8323b','#3b6fd1','#2e7a3e','#f09440'][i]);r(vx+4,24,26,46,'#1b2550');for(let a=0;a<3;a++)for(let b=0;b<5;b++)r(vx+6+a*8,27+b*9,6,6,['#f2c14e','#ee7ab4','#52a84a','#70dcc9'][(a+b+i)%4]);r(vx+32,26,8,8,'#a8d6ff');r(vx+32,40,8,3,'#c9ced6');r(vx+4,76,26,10,'#1b1b22')}
  shopFloor(r,rnd,'#2b2f36','#1b1b22')},
 cook(r,x,rnd){r(0,0,256,96,'#f4efe6');for(let i=0;i<256;i+=8)for(let y=0;y<56;y+=8)if((i+y)/8%2<1)r(i,y,8,8,'#c9ced6');
  for(let i=0;i<9;i++){r(20+i*26,8,1,10,'#474d58');box(r,14+i*26,18,13,6,['#6c7380','#cc6526'][i%2])}   /* pans on the rail */
  box(r,0,56,256,40,'#6c7380');r(0,56,256,3,'#c9ced6');for(const px of[24,84,144,204]){box(r,px,50,32,6,'#474d58');r(px+4,46,24,4,'#2b2f36')}glow(x,128,52,60,'rgba(240,148,64,.12)');
  for(let i=0;i<4;i++)box(r,30+i*60,70,30,20,'#474d58');shopFloor(r,rnd,'#7d7267','#4f463e')},
 fish(r,x,rnd){bands(r,['#6fa0f0','#a8d6ff','#bdf2e6'],0,26);for(let i=0;i<9;i++){const h=10+fl(rnd()*14);box(r,i*30,26-h+8,26,h,['#7d7267','#a99b8b','#d8ccbf'][i%3]);for(let k=0;k<3;k++)r(i*30+4+k*7,30-h+8,4,4,'#faea9c')}
  r(0,34,256,62,'#2f5a7a');for(let i=0;i<40;i++)r(fl(rnd()*250),40+fl(rnd()*52),6,1,'#4a7ea6');box(r,110,0,36,50,'#a99b8b');r(116,0,24,6,'#d8ccbf');r(126,6,4,30,'#7fb0d0');speckle(r,rnd,112,40,32,14,['#7fb0d0'],20,2,1);
  /* the fish shadows swim as SCENE_ANIM overlays */
  box(r,0,86,256,10,'#d8ccbf');floorP(r,'#a99b8b','#7d7267',true,128,40,32)}});

/* ---------------- market square and the street ---------------- */
/* a checker floor in perspective (rows get taller toward the front, columns fan out from the vanishing point) */
function checkerP(r:Fill,a:string,b:string,vx=128,vy=40,step=20){r(0,BGW_FL,256,48,a);const rows=[0,3,7,12,18,25,33,42,48];
 for(let k=0;k<rows.length-1;k++){const y0=BGW_FL+rows[k],y1=BGW_FL+rows[k+1];for(let y=y0;y<y1;y++){const s=(y-vy)/(144-vy);
  for(let j=-14;j<14;j++)if((j+k)%2===0){const xa=Math.round(vx+j*step*s*1.6),xb=Math.round(vx+(j+1)*step*s*1.6);if(xb>0&&xa<256)r(xa,y,xb-xa,1,b)}}}}
function skyline(r:Fill,rnd:()=>number,y:number,col:string,win:string,n=12,lit_=.3){for(let i=0;i<n;i++){const w=16+fl(rnd()*12),h=14+fl(rnd()*24),bx=fl(i*256/n);r(bx,y-h,w,h,col);r(bx,y-h,w,1,lit(col));
 for(let wy=y-h+4;wy<y-3;wy+=6)for(let wx=bx+3;wx<bx+w-3;wx+=5)if(rnd()<lit_)r(wx,wy,2,3,win)}}
function lampPost(r:Fill,x:CanvasRenderingContext2D,px:number,on=true){box(r,px,30,3,66,'#34373c');r(px-6,28,15,3,'#34373c');r(px-5,31,8,2,on?'#faea9c':'#9aa3ad');if(on)glow(x,px-1,40,26,'rgba(250,234,156,.07)')}
Object.assign(BGW,{
 /* the market square at dusk: town houses, the fountain in the middle, benches and a flower tub */
 fountain(r,x,rnd){bands(r,['#1b2550','#2c4ba6','#4a7ea6','#7fb0d0'],0,50);skyline(r,rnd,62,'#262a30','#faea9c',10,.35);
  for(let i=0;i<6;i++){const hx=i*44,c=['#97242c','#7d7267','#cc9450','#4f463e','#a0703a','#6c7380'][i];box(r,hx,46,42,50,c);for(let y=0;y<8;y++)r(hx-2+y,46-y,46-2*y,1,'#5c1a24');
   for(const wy of[54,72])for(const wx of[6,18,30])window4(r,hx+wx,wy,7,9,shd(c),rnd()<.4?'#faea9c':'#2c4ba6',false)}
  lampPost(r,x,30);lampPost(r,x,224);
  box(r,72,80,112,16,'#9aa3ad');r(76,82,104,6,'#4a7ea6');r(76,82,104,1,'#7fb0d0');box(r,120,56,16,26,'#c9ced6');box(r,112,52,32,6,'#c9ced6');r(126,40,4,14,'#7fb0d0');r(122,38,12,3,'#a8d6ff');
  speckle(r,rnd,110,48,36,30,['#a8d6ff','#7fb0d0'],26,1,2);
  box(r,10,86,40,4,'#8a6142');r(12,90,3,6,'#34373c');r(45,90,3,6,'#34373c');box(r,206,86,40,4,'#8a6142');r(208,90,3,6,'#34373c');r(241,90,3,6,'#34373c');
  floorP(r,'#454b54','#34373c',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#6c7380'],60)},
 /* the bus shelter in the rain: glass box, bench, timetable, a stop sign; Big Gaz's spot */
 busstop(r,x,rnd){bands(r,['#262a30','#38215a','#673c92','#9a6dcf'],0,48);skyline(r,rnd,72,'#191c20','#f2c14e',13,.25);
  r(0,72,256,24,'#34373c');r(0,72,256,1,'#6c7380');
  box(r,40,20,150,6,'#6c7380');r(40,26,3,70,'#9aa3ad');r(187,26,3,70,'#9aa3ad');r(43,26,144,52,'#4a7ea6');for(let i=43;i<187;i+=36)r(i,26,1,52,'#9aa3ad');r(50,30,4,40,'#7fb0d0');r(100,30,3,30,'#7fb0d0');
  box(r,150,34,26,32,'#f2c14e');for(let k=38;k<62;k+=4)r(154,k,18,2,'#a0703a');
  box(r,58,72,90,5,'#8a6142');r(62,77,3,19,'#34373c');r(140,77,3,19,'#34373c');
  r(222,16,3,80,'#9aa3ad');box(r,212,6,22,22,'#c8323b');r(216,15,14,4,'#fbf7ee');lampPost(r,x,10);
  floorP(r,'#454b54','#34373c',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#6c7380','#4a7ea6'],70);r(0,BGW_FL,256,4,'#9aa3ad')},
 /* the bottle bank alley: brick wall, three glass containers, a clothes bin, graffiti */
 bottlebank(r,x,rnd){brickWall(r,0,0,256,96,'#5e3f28','#3e2a1f');
  for(const[gx,c]of[[30,'#c8323b'],[110,'#3b6fd1'],[200,'#f2c14e']] as [number,string][])for(let i=0;i<36;i++)r(gx+i,14+Math.round(Math.sin(i/5)*3),3,3,c);
  for(const[cx,c]of[[14,'#2e7a3e'],[62,'#8a6142'],[110,'#fbf7ee']] as [number,string][]){box(r,cx,46,42,50,c);r(cx,44,42,4,shd(c));box(r,cx+15,54,12,12,'#1b1b22');r(cx+4,82,34,2,shd(c))}
  box(r,176,36,64,60,'#1d4a30');r(184,44,48,8,'#1b1b22');r(190,58,10,12,'#c8323b');r(206,58,10,12,'#3b6fd1');
  for(let i=0;i<7;i++)box(r,fl(rnd()*150)+6,88+fl(rnd()*4),4,8,['#2e7a3e','#8a6142','#a8d6ff'][i%3]);
  floorP(r,'#454b54','#34373c',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#6c7380','#5a8a44','#a8d6ff'],80)},
 /* the car park at night: street lamp cone, a barrier, the ticket machine, parking bays */
 carpark(r,x,rnd){bands(r,['#191c20','#1b2550','#2c4ba6'],0,60);for(let i=0;i<18;i++)r(fl(rnd()*256),fl(rnd()*40),1,1,'#fbf7ee');skyline(r,rnd,70,'#191c20','#faea9c',12,.15);
  r(0,70,256,26,'#262a30');for(let i=0;i<256;i+=32)box(r,i,70,30,4,'#34373c');
  r(40,20,4,76,'#6c7380');r(36,18,16,4,'#6c7380');r(38,22,10,2,'#faea9c');x.fillStyle='rgba(250,234,156,.08)';x.beginPath();x.moveTo(40,24);x.lineTo(8,96);x.lineTo(78,96);x.fill();
  box(r,90,74,6,22,'#c9ced6');for(let i=0;i<7;i++)r(96+i*10,78,10,4,i%2?'#c8323b':'#fbf7ee');
  box(r,182,40,64,56,'#474d58');box(r,190,46,48,12,'#f2c14e');r(196,50,36,4,'#1b2550');box(r,206,66,16,22,'#a8d6ff');
  floorP(r,'#262a30','#191c20',false);for(const k of[-3,-1,1,3]){for(let y=BGW_FL+2;y<144;y++){const X=Math.round(128+k*40*(y-40)/104);if(X>=0&&X<254)r(X,y,2,1,'#c9ced6')}}
  speckle(r,rnd,0,BGW_FL+3,256,44,['#34373c'],50)},
 /* the public toilet: white tiles, mirrors, cubicles; on the boss fight you stand on its roof under the sky */
 toilet(r,x,rnd,boss){if(boss){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,60);skyline(r,rnd,70,'#6c7380','#c9ced6',12,.2);
   for(const cx of[24,200]){box(r,cx,40,16,30,'#97242c');r(cx-2,38,20,3,'#5c1a24')}r(0,70,256,26,'#7d7267');for(let i=0;i<256;i+=16)box(r,i,70,15,8,'#a99b8b');
   floorP(r,'#97242c','#5c1a24',false);for(let y=BGW_FL+4;y<144;y+=6)for(let i=(y/6%2)*8;i<256;i+=16)r(i,y,15,1,'#c8323b');return}
  r(0,0,256,96,'#fbf7ee');for(let i=0;i<256;i+=8)r(i,0,1,96,'#c9ced6');for(let y=0;y<96;y+=8)r(0,y,256,1,'#c9ced6');r(0,58,256,5,'#2db3a6');r(0,63,256,1,'#1d7a70');
  for(const mx of[18,74]){box(r,mx,14,36,24,'#9aa3ad');r(mx+3,17,30,18,'#a8d6ff');r(mx+5,19,8,2,'#fbf7ee');box(r,mx+4,64,28,8,'#c9ced6');r(mx+16,60,3,4,'#6c7380')}
  for(const dx of[134,174,214]){box(r,dx,10,36,86,'#2db3a6');r(dx+3,14,30,78,'#1d7a70');r(dx+3,14,30,1,'#70dcc9');r(dx+26,50,4,4,'#c9ced6')}r(180,18,22,6,'#c8323b');
  checkerP(r,'#fbf7ee','#262a30')},
 /* MKD burger bar: red stripes, menu board, the counter with the till, a yellow toy corner */
 mkd(r,x,rnd){r(0,0,256,96,'#c8323b');for(let i=0;i<256;i+=24)r(i,0,12,96,'#97242c');r(0,0,256,6,'#f2c14e');
  box(r,20,12,86,30,'#1b1b22');for(let k=0;k<4;k++){r(26,17+k*6,40,2,'#f2c14e');r(74,17+k*6,26,2,'#94d26a')}box(r,118,12,30,20,'#f2c14e');r(124,16,18,12,'#c8323b');r(130,18,6,8,'#f2c14e');
  box(r,0,64,150,32,'#9aa3ad');r(0,64,150,4,'#c9ced6');box(r,30,52,24,12,'#474d58');r(34,54,16,5,'#94d26a');for(let i=0;i<4;i++)box(r,70+i*16,56,12,8,['#f2c14e','#c8323b','#f09440','#97242c'][i]);
  box(r,160,40,92,56,'#f2c14e');for(let i=0;i<6;i++)box(r,168+i*13,50,10,10,['#c8323b','#3b6fd1','#52a84a'][i%3]);box(r,176,70,60,26,'#3b6fd1');for(let i=0;i<8;i++)r(180+i*7,76+(i%2)*6,5,5,['#f2c14e','#ee7ab4','#52a84a'][i%3]);
  checkerP(r,'#fbf7ee','#f2c14e')},
 /* the care home lobby: warm wallpaper, reception desk, a framed landscape, a rubber plant, red carpet */
 home0(r,x,rnd){r(0,0,256,96,'#fadcc0');for(let i=0;i<256;i+=8)r(i,0,1,96,'#f6a5a8');r(0,60,256,4,'#8a6142');r(0,64,256,32,'#e8c088');for(let i=0;i<256;i+=16)r(i,64,1,32,'#cc9450');
  box(r,16,12,40,28,'#c49a22');r(20,16,32,20,'#94d26a');r(20,28,32,8,'#52a84a');r(20,16,32,4,'#a8d6ff');
  clockW(r,110,24);
  box(r,140,48,100,40,'#8a6142');r(140,48,100,4,'#b58a62');box(r,150,38,30,10,'#fbf7ee');r(154,41,20,1,'#9aa3ad');r(200,40,10,8,'#474d58');
  r(68,40,14,40,'#5e3f28');for(const[a,b]of[[60,30],[76,24],[64,44],[80,40]] as number[][])r(a,b,12,8,'#2e7a3e'),r(a+2,b,8,2,'#52a84a');box(r,62,80,26,16,'#cc6526');
  floorP(r,'#97242c','#5c1a24',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#c8323b'],40)},
 /* the care home dining hall: big windows, long tables with trays, a tea trolley */
 home1(r,x,rnd){r(0,0,256,96,'#e8e0d0');r(0,0,256,6,'#c9b29a');r(0,60,256,36,'#d8ccbf');r(0,58,256,3,'#8a6142');
  for(const wx of[14,98,182])window4(r,wx,12,56,32,'#fbf7ee','#a8d6ff');
  for(const tx of[10,96,182]){box(r,tx,70,64,5,'#fbf7ee');r(tx+4,75,3,21,'#8a6142');r(tx+57,75,3,21,'#8a6142');for(let k=0;k<3;k++){r(tx+6+k*20,66,12,4,['#c8323b','#f2c14e','#52a84a'][k]);r(tx+9+k*20,63,5,3,'#c9ced6')}}
  box(r,226,48,26,30,'#9aa3ad');r(228,44,22,4,'#c9ced6');box(r,232,38,8,6,'#fbf7ee');r(230,78,4,4,'#1b1b22');r(244,78,4,4,'#1b1b22');
  floorP(r,'#7d7267','#4f463e',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#a99b8b'],40)},
 /* the care home corridor: notice board with the activity plan, a row of doors, a handrail, the fire extinguisher */
 home2(r,x,rnd){r(0,0,256,96,'#c9ced6');r(0,54,256,3,'#8a6142');r(0,57,256,1,'#5e3f28');r(0,62,256,34,'#9aa3ad');
  box(r,10,8,72,40,'#fbf7ee');for(let k=12;k<44;k+=4)r(28,k,50-((k*3)%14),1,'#6c7380');box(r,14,12,12,30,'#c8323b');
  box(r,92,30,14,28,'#c8323b');r(96,26,6,4,'#1b1b22');r(94,34,10,3,'#fbf7ee');
  for(let i=0;i<5;i++){const dx=118+i*27;box(r,dx,10,24,86,'#6c7380');r(dx+3,14,18,30,'#7d838d');r(dx+18,50,3,4,'#c9ced6');box(r,dx+6,4,12,5,'#fbf7ee')}
  floorP(r,'#9aa3ad','#6c7380',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#c9ced6'],40)},
 /* the care home roof garden: sky, railing, garden chairs, raised bed; the boss brings a big purple shed */
 roof(r,x,rnd,boss){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,64);for(const[cx,cy]of[[20,14],[120,8],[200,22]] as number[][]){r(cx,cy,34,6,'#fbf7ee');r(cx+8,cy-4,18,4,'#fbf7ee');r(cx,cy+5,34,1,'#c9ced6')}
  skyline(r,rnd,74,'#9aa3ad','#c9ced6',14,.2);r(0,64,256,4,'#c9ced6');for(let i=0;i<256;i+=10)r(i,52,2,14,'#c9ced6');r(0,52,256,2,'#fbf7ee');
  r(0,74,256,22,'#6c7380');
  for(const[px,c]of[[20,'#c8323b'],[70,'#3b6fd1'],[196,'#52a84a']] as [number,string][]){box(r,px,72,18,6,c);r(px+2,78,2,14,'#8a6142');r(px+14,78,2,14,'#8a6142');box(r,px,60,18,12,c)}
  box(r,106,70,40,22,'#8a6142');r(108,66,36,4,'#5e3f28');for(let i=0;i<6;i++){r(110+i*6,58,3,8,'#52a84a');r(110+i*6,56,3,2,['#ee7ab4','#f2c14e'][i%2])}
  if(boss){box(r,166,30,60,62,'#673c92');for(let y=0;y<10;y++)r(162+y,30-y,68-2*y,1,'#5e3f28');box(r,182,52,18,40,'#38215a');r(178,38,24,4,'#f2c14e')}
  floorP(r,'#7d7267','#4f463e',true,128,40,30)}});

/* ---------------- Hafenost (harbour east) ---------------- */
function crate(r:Fill,x:number,y:number,w=14,h=12,c='#b58a62'){box(r,x,y,w,h,c);r(x+2,y+h/2-1,w-4,2,'#cc9450');r(x+w/2-1,y,2,h,shd(c))}
function container(r:Fill,x:number,y:number,w:number,h:number,c:string){box(r,x,y,w,h,c);for(let i=x+3;i<x+w-3;i+=4)r(i,y+3,1,h-6,shd(c))}
function crane(r:Fill,x:number,top:number,arm:number,hook:number){r(x,top,6,96-top,'#f2c14e');for(let y=top+4;y<96;y+=8)r(x+1,y,4,1,'#c49a22');r(x,top,arm,4,'#f2c14e');r(x+arm-10,top+4,1,hook,'#1b1b22');box(r,x+arm-15,top+4+hook,10,6,'#3b6fd1')}
function belt(r:Fill,y:number,col='#34373c'){r(0,y,256,8,col);r(0,y,256,1,'#6c7380');for(let i=0;i<256;i+=10)r(i,y+3,6,2,'#9aa3ad')}
Object.assign(BGW,{
 /* the warehouse gate: corrugated hall, roll-up doors, a crane over the yard, crates by the barrier */
 h_gate(r,x,rnd){bands(r,['#1f3a52','#2f5a7a','#4a7ea6'],0,30);r(0,24,256,72,'#6c7380');for(let i=0;i<256;i+=4)r(i,24,1,72,'#454b54');r(0,24,256,2,'#9aa3ad');
  for(const dx of[14,92,170]){box(r,dx,52,66,44,'#34373c');for(let y=56;y<94;y+=4)r(dx+2,y,62,1,'#262a30');r(dx,50,66,3,'#f2c14e')}crane(r,190,4,60,26);
  for(let i=0;i<7;i++)r(200+i*8,82,8,4,i%2?'#c8323b':'#fbf7ee');crate(r,40,84);crate(r,56,86,12,10);crate(r,46,74,12,10);
  floorP(r,'#454b54','#34373c',false);for(let i=0;i<256;i+=24)r(i,118,12,2,'#f2c14e');speckle(r,rnd,0,BGW_FL+3,256,44,['#6c7380'],50)},
 /* the canteen yard at night: lit canteen windows, a food truck with an awning, picnic benches */
 h_canteen(r,x,rnd){bands(r,['#191c20','#1f3a52','#2f5a7a'],0,50);for(let i=0;i<14;i++)r(fl(rnd()*256),fl(rnd()*30),1,1,'#fbf7ee');
  box(r,0,40,140,56,'#7d7267');for(let i=0;i<5;i++)window4(r,14+i*22,52,16,16,'#4f463e','#faea9c',false);glow(x,70,60,50,'rgba(250,234,156,.05)');box(r,116,62,18,34,'#3e2a1f');
  box(r,160,48,86,40,'#fbf7ee');r(156,42,94,6,'#c8323b');for(let i=156;i<250;i+=12)r(i,48,6,4,'#fbf7ee');r(170,56,40,18,'#1b1b22');r(174,60,32,10,'#f09440');box(r,222,58,16,30,'#9aa3ad');r(168,88,8,8,'#1b1b22');r(228,88,8,8,'#1b1b22');
  floorP(r,'#34373c','#262a30',false);for(const bx of[30,110,190]){box(r,bx,108,44,5,'#8a6142');r(bx+4,113,3,10,'#5e3f28');r(bx+37,113,3,10,'#5e3f28');box(r,bx-2,118,48,3,'#5e3f28')}},
 /* the glass office tower and its car park: bays, a barrier, the boss's car */
 h_office(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff'],0,60);skyline(r,rnd,76,'#6c7380','#a8d6ff',10,.3);
  box(r,60,8,140,72,'#7fb0d0');for(let i=60;i<200;i+=14)r(i,8,1,72,'#4a7ea6');for(let y=8;y<80;y+=12)r(60,y,140,1,'#4a7ea6');r(64,12,4,60,'#bdf2e6');box(r,108,26,44,8,'#f09440');
  r(0,80,256,16,'#454b54');for(let i=0;i<256;i+=34)r(i,80,3,16,'#fbf7ee');
  floorP(r,'#454b54','#34373c',false);for(const k of[-3,-1,1,3]){for(let y=BGW_FL+2;y<144;y++){const X=Math.round(128+k*40*(y-40)/104);if(X>=0&&X<254)r(X,y,2,1,'#fbf7ee')}}
  box(r,200,84,48,14,'#1b2550');r(208,80,30,6,'#2c4ba6');r(210,82,10,3,'#a8d6ff');r(204,96,8,4,'#1b1b22');r(236,96,8,4,'#1b1b22');box(r,10,82,8,8,'#3b6fd1');r(12,84,4,4,'#fbf7ee')},
 /* the picket line at the loading bays: closed doors, a fire barrel, protest boards */
 h_picket(r,x,rnd){bands(r,['#191c20','#262a30'],0,24);r(0,20,256,76,'#6c7380');r(0,20,256,2,'#9aa3ad');
  for(let i=0;i<4;i++){const dx=8+i*62;box(r,dx,38,54,58,'#262a30');for(let y=42;y<94;y+=4)r(dx+2,y,50,1,'#191c20');r(dx,36,54,3,'#f2c14e')}
  for(const[sx,sy]of[[40,62],[150,58],[214,66]] as number[][]){r(sx+9,sy+14,2,22,'#8a6142');box(r,sx,sy,22,16,'#fbf7ee');r(sx+3,sy+5,16,2,'#c8323b');r(sx+3,sy+9,12,2,'#1b1b22')}
  box(r,112,74,18,22,'#474d58');r(112,80,18,2,'#34373c');r(114,66,14,8,'#f09440');r(117,60,8,6,'#f2c14e');glow(x,121,68,30,'rgba(240,148,64,.1)');
  floorP(r,'#34373c','#262a30',false);speckle(r,rnd,0,BGW_FL+3,256,44,['#454b54','#cc9450'],50)},
 /* the cold store: steel shelving to the ceiling packed with boxes, frost, a conveyor and a pallet truck */
 h_coldstore(r,x,rnd){r(0,0,256,96,'#c9ced6');for(let c=0;c<5;c++){const sx=4+c*51;r(sx,0,3,96,'#6c7380');r(sx+46,0,3,96,'#6c7380');for(let y=18;y<96;y+=22){r(sx,y,49,3,'#f09440');for(let i=sx+4;i<sx+44;i+=fl(10+rnd()*4))crate(r,i,y-12,10,12,rnd()<.5?'#b58a62':'#cc9450')}}
  speckle(r,rnd,0,0,256,96,['#fbf7ee','#bdf2e6'],70,2,1);belt(r,88);box(r,196,74,16,14,'#f09440');r(200,78,8,5,'#1b1b22');
  floorP(r,'#9aa3ad','#6c7380',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#bdf2e6'],40)},
 /* the quay at night: dark water, a container ship, a crane, bollards on the edge */
 h_quay(r,x,rnd){bands(r,['#191c20','#1b2550','#1f3a52'],0,46);for(let i=0;i<20;i++)r(fl(rnd()*256),fl(rnd()*40),1,1,'#fbf7ee');
  r(0,46,256,40,'#1f3a52');for(let i=0;i<30;i++)r(fl(rnd()*250),48+fl(rnd()*36),8,1,'#2f5a7a');
  box(r,140,40,106,30,'#c8323b');r(140,66,106,4,'#97242c');for(let i=0;i<4;i++)container(r,146+i*24,28,22,12,['#3b6fd1','#2e7a3e','#f2c14e','#9aa3ad'][i]);box(r,226,14,16,26,'#fbf7ee');r(228,18,12,4,'#2c4ba6');
  crane(r,30,10,90,22);r(196,0,3,40,'#9aa3ad');r(190,0,14,3,'#fbf7ee');
  r(0,86,256,10,'#9aa3ad');r(0,86,256,3,'#f2c14e');for(let i=10;i<256;i+=42)box(r,i,78,10,10,'#262a30');
  floorP(r,'#454b54','#34373c',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#6c7380'],40)},
 /* the sorting centre: dashboards on the wall, chutes, two conveyors with parcels, yellow safety lines */
 h_sort(r,x,rnd){r(0,0,256,96,'#fbf7ee');r(0,36,256,32,'#262a30');for(let i=0;i<256;i+=50)r(i,36,3,32,'#6c7380');
  box(r,20,6,60,28,'#1b1b22');for(let i=0;i<5;i++)r(26+i*10,30-i*4-4,7,i*4+4,['#52a84a','#52a84a','#c8323b','#52a84a','#f2c14e'][i]);box(r,160,6,60,26,'#1b1b22');r(164,10,52,18,'#3b6fd1');r(168,14,30,2,'#a8d6ff');
  for(let i=0;i<5;i++)crate(r,20+i*48,58,14,10);belt(r,70);r(0,80,256,16,'#9aa3ad');r(0,86,256,2,'#f2c14e');for(let i=0;i<6;i++)crate(r,10+i*44,72,12,8,'#cc9450');
  floorP(r,'#9aa3ad','#6c7380',true);r(0,120,256,2,'#f2c14e')},
 /* on deck of the container ship: stacked containers, the bridge tower, sea and sky behind the rail */
 h_ship(r,x,rnd){bands(r,['#2f5a7a','#4a7ea6','#7fb0d0'],0,40);r(0,40,256,22,'#2f5a7a');for(let i=0;i<24;i++)r(fl(rnd()*250),42+fl(rnd()*18),8,1,'#7fb0d0');
  for(const[cx,c]of[[6,'#c8323b'],[50,'#3b6fd1'],[94,'#2e7a3e'],[190,'#f09440'],[230,'#9aa3ad']] as [number,string][]){container(r,cx,30,38,34,c);if(cx<100)container(r,cx,8,38,22,c===('#3b6fd1')?'#f2c14e':shd(c))}
  box(r,140,10,40,54,'#fbf7ee');r(144,16,32,8,'#1b2550');for(let i=146;i<176;i+=8)r(i,18,5,4,'#7fb0d0');r(158,2,4,8,'#c8323b');
  r(0,62,256,4,'#fbf7ee');for(let i=0;i<256;i+=12)r(i,66,2,14,'#fbf7ee');r(0,74,256,2,'#fbf7ee');r(0,80,256,16,'#97242c');
  floorP(r,'#97242c','#5c1a24',false);for(let y=BGW_FL+4;y<144;y+=7)r(0,y,256,1,'#c8323b');for(let i=20;i<256;i+=60)box(r,i,124,14,8,'#474d58')},
 /* the parcel depot: charging bays, delivery vans nose to the wall, charge posts */
 h_depot(r,x,rnd){bands(r,['#191c20','#262a30'],0,20);r(0,16,256,80,'#454b54');for(let i=0;i<4;i++){const dx=6+i*64;box(r,dx,24,58,40,'#34373c');r(dx+6,28,46,4,'#f2c14e')}
  for(let i=0;i<4;i++){const vx=10+i*64;box(r,vx,54,50,36,'#fbf7ee');r(vx,70,50,4,'#2db3a6');r(vx+4,58,16,10,'#7fb0d0');r(vx+6,88,10,6,'#1b1b22');r(vx+34,88,10,6,'#1b1b22')}
  for(let i=0;i<3;i++){const px=64+i*64;box(r,px-4,48,8,40,'#52a84a');r(px-2,52,4,4,'#bdf2e6')}
  floorP(r,'#262a30','#191c20',false);for(const k of[-3,-1,1,3]){for(let y=BGW_FL+2;y<144;y++){const X=Math.round(128+k*40*(y-40)/104);if(X>=0&&X<254)r(X,y,2,1,'#fbf7ee')}}},
 /* the dockers' club: wood panels, a sign, a dart board, the bar with taps and bottles */
 h_club(r,x,rnd){plankWall(r,0,0,256,96,'#5e3f28','#3e2a1f',14);box(r,14,10,56,20,'#c8323b');r(18,14,48,12,'#97242c');for(let i=22;i<62;i+=6)r(i,18,4,4,'#f2c14e');
  box(r,90,12,30,30,'#1b1b22');r(96,18,18,18,'#c8323b');r(100,22,10,10,'#fbf7ee');r(104,26,2,2,'#2e7a3e');
  box(r,150,8,100,14,'#fbf7ee');for(let i=0;i<8;i++){r(156+i*12,22,2,22,'#c49a22');box(r,154+i*12,30,6,12,['#c8323b','#3b6fd1','#2e7a3e','#f2c14e'][i%4])}
  box(r,140,54,116,42,'#a0703a');r(140,54,116,4,'#cc9450');for(let i=0;i<5;i++)r(150+i*20,46,3,8,'#c9ced6');lamp(r,x,60,4,'#c8323b');
  floorP(r,'#8a6142','#5e3f28',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#a0703a'],40)},
 /* the cloud server hall: racks with blinking lights, a cold-blue strip light, a raised floor of grey tiles */
 h_cloud(r,x,rnd){r(0,0,256,96,'#191c20');for(let i=0;i<8;i++){const rx=4+i*32;box(r,rx,6,28,86,'#262a30');for(let y=10;y<88;y+=5){r(rx+3,y,22,3,'#191c20');if(rnd()<.6)r(rx+4+fl(rnd()*18),y+1,2,1,['#52a84a','#f2c14e','#70dcc9','#c8323b'][fl(rnd()*4)])}}
  r(0,0,256,3,'#6fa0f0');glow(x,128,0,80,'rgba(111,160,240,.05)');
  floorP(r,'#9aa3ad','#6c7380',true,128,40,20);for(const px of[40,128,216])box(r,px-6,110,12,5,'#2b2f36')},
 /* the union hall: plaster wall, a long banner, the notice board, a stage with a lectern, rows of chairs */
 h_unionhall(r,x,rnd){r(0,0,256,96,'#d8ccbf');speckle(r,rnd,0,0,256,70,['#a99b8b'],60);r(0,70,256,26,'#8a6142');r(0,70,256,3,'#b58a62');
  box(r,80,8,96,16,'#c8323b');for(let i=86;i<170;i+=8)r(i,14,5,4,'#f2c14e');box(r,14,14,48,34,'#a0703a');for(const[a,b,c]of[[18,18,'#fbf7ee'],[34,20,'#c8323b'],[46,30,'#fbf7ee'],[20,32,'#f2c14e']] as [number,number,string][])box(r,a,b,12,10,c);
  box(r,200,16,40,24,'#1b1b22');r(204,20,32,16,'#fbf7ee');r(208,26,16,4,'#6c7380');box(r,118,40,20,30,'#5e3f28');r(114,38,28,4,'#8a6142');
  floorP(r,'#8a6142','#5e3f28',false);for(let row=0;row<2;row++)for(let i=0;i<9;i++){const cx=14+i*28+row*10,cy=104+row*18;box(r,cx,cy,14,4,'#474d58');r(cx,cy-8,14,8,'#6c7380');r(cx+1,cy+4,2,6,'#34373c');r(cx+11,cy+4,2,6,'#34373c')}},
 /* the dark store: no windows, shelving in black light, neon signs, scooters waiting */
 h_darkstore(r,x,rnd){r(0,0,256,96,'#191c20');for(let c=0;c<6;c++){const sx=6+c*42;r(sx,8,38,88,'#262a30');for(let y=24;y<96;y+=18){r(sx,y,38,2,'#454b54');for(let i=sx+3;i<sx+34;i+=8)if(rnd()<.8)r(i,y-8,6,8,['#f09440','#cc9450','#c8323b'][fl(rnd()*3)])}}
  box(r,170,4,76,12,'#262a30');r(174,8,68,4,'#ee7ab4');glow(x,208,10,40,'rgba(238,122,180,.07)');r(10,4,60,3,'#70dcc9');
  for(const sx of[30,200]){box(r,sx,104,30,12,'#c8323b');r(sx+4,100,20,4,'#97242c');r(sx+2,116,6,6,'#1b1b22');r(sx+22,116,6,6,'#1b1b22')}
  floorP(r,'#262a30','#191c20',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#f09440'],12,3,2)}});

/* ---------------- trade grounds (tip, depths, back rooms, compost heap, vault) ---------------- */
function junkPile(r:Fill,rnd:()=>number,x0:number,w:number,y:number,h:number,cols:string[]){for(let i=0;i<w;i++){const t=i/w,hh=Math.round(h*Math.sin(t*Math.PI)*(.8+rnd()*.2));r(x0+i,y-hh,1,hh,'#4f463e')}
 for(let k=0;k<w*h/18;k++){const t=rnd(),hh=h*Math.sin(t*Math.PI);r(x0+fl(t*w),y-fl(rnd()*hh),2+fl(rnd()*3),2,cols[fl(rnd()*cols.length)])}}
function sewerWall(r:Fill,rnd:()=>number,top:string,low:string){brickWall(r,0,0,256,96,top,'#191c20',14,6);for(let y=60;y<96;y++)if(y%6)r(0,y,256,1,low);speckle(r,rnd,0,56,256,6,['#3d6b34','#5a8a44'],50,2,2)}
function water(r:Fill,rnd:()=>number,y0:number,base:string,ripple:string){r(0,y0,256,144-y0,base);for(let i=0;i<70;i++)r(fl(rnd()*250),y0+2+fl(rnd()*(140-y0)),6+fl(rnd()*6),1,ripple)}
function depositWall(r:Fill,x0:number,w:number,y0:number,y1:number){r(x0,y0,w,y1-y0,'#6c7380');for(let y=y0+2;y<y1-6;y+=9)for(let i=x0+2;i<x0+w-12;i+=13){box(r,i,y,12,8,'#9aa3ad');r(i+5,y+3,3,2,'#c49a22')}}
Object.assign(BGW,{
 /* the tip, day 1: grey sky, the site cabin, a mountain of junk, coloured skips on the gravel */
 t_tip1(r,x,rnd){bands(r,['#6c7380','#9aa3ad','#c9ced6'],0,60);r(0,60,256,36,'#7d7267');
  box(r,10,46,40,30,'#474d58');r(14,52,12,10,'#a8d6ff');r(32,56,10,20,'#262a30');r(8,44,44,3,'#34373c');
  junkPile(r,rnd,70,170,86,46,['#9a6dcf','#fbf7ee','#c8323b','#3b6fd1','#cc9450','#52a84a','#9aa3ad']);box(r,130,52,24,16,'#9a6dcf');box(r,180,40,12,20,'#fbf7ee');
  for(const[cx,c]of[[150,'#f2c14e'],[200,'#2e7a3e']] as [number,string][]){x.fillStyle=palSnap(c);x.beginPath();x.moveTo(cx,78);x.lineTo(cx+46,78);x.lineTo(cx+40,96);x.lineTo(cx+6,96);x.fill();r(cx,78,46,2,lit(c))}
  floorP(r,'#7d7267','#4f463e',false);speckle(r,rnd,0,BGW_FL+2,256,46,['#a99b8b','#4f463e'],120,2,1)},
 /* the recycling hall: corrugated wall, skylights, sorted bins, a baler */
 t_tip2(r,x,rnd){r(0,0,256,96,'#6c7380');for(let i=0;i<256;i+=4)r(i,0,1,96,'#454b54');r(0,4,256,10,'#262a30');for(let i=20;i<256;i+=64)r(i,5,40,8,'#c9ced6');r(0,16,256,3,'#f2c14e');
  for(const[bx,c]of[[10,'#2e7a3e'],[62,'#3b6fd1'],[114,'#f2c14e'],[166,'#c8323b']] as [number,string][]){box(r,bx,58,46,38,c);r(bx,54,46,6,shd(c));r(bx+6,64,34,6,'#fbf7ee')}
  box(r,218,34,34,62,'#474d58');r(222,40,26,20,'#262a30');for(let y=66;y<94;y+=6)box(r,222,y,26,5,'#b58a62');
  belt(r,88,'#262a30');floorP(r,'#6c7380','#454b54',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#f2c14e','#9aa3ad'],40)},
 /* the landfill top: open sky with gulls, the gas flare, the slope of rubbish; the boss lurks under a heap of bags */
 t_tip3(r,x,rnd,boss){bands(r,['#7fb0d0','#a8d6ff','#c9ced6','#fbf7ee'],0,70);for(let i=0;i<8;i++){const gx=fl(rnd()*240),gy=8+fl(rnd()*30);r(gx,gy,3,1,'#fbf7ee');r(gx+4,gy,3,1,'#fbf7ee');r(gx+3,gy+1,1,1,'#6c7380')}
  r(30,20,4,76,'#6c7380');r(28,12,8,8,'#f09440');r(30,6,4,6,'#f2c14e');glow(x,32,12,16,'rgba(240,148,64,.12)');
  for(let i=0;i<256;i++){const h=Math.round(20+i*.28+Math.sin(i/9)*3);r(i,96-h,1,h,'#4f463e')}speckle(r,rnd,60,40,196,56,['#c8323b','#9a6dcf','#fbf7ee','#3b6fd1','#52a84a','#f2c14e'],260,3,2);
  box(r,218,22,3,24,'#9aa3ad');r(221,22,12,8,'#c8323b');
  if(boss){for(let y=0;y<40;y++){const w=fl(Math.sqrt(Math.max(0,400-(y-20)*(y-20)))*1.6);r(160-w,50+y,w*2,1,y<6?'#454b54':'#262a30')}r(150,62,6,3,'#c8323b');r(166,62,6,3,'#c8323b')}
  floorP(r,'#7d7267','#4f463e',false);speckle(r,rnd,0,BGW_FL+2,256,46,['#a99b8b','#c8323b','#fbf7ee'],100,2,1)},
 /* the sewer, first level: dark bricks, a hatch light, moss line, black water underfoot */
 t_depths1(r,x,rnd){sewerWall(r,rnd,'#262a30','#191c20');box(r,110,0,36,6,'#c9ced6');r(127,6,2,40,'#6c7380');box(r,118,46,20,10,'#7d7267');glow(x,128,4,50,'rgba(250,234,156,.05)');
  for(const px of[30,200]){box(r,px,20,22,22,'#34373c');r(px+4,24,14,14,'#191c20');r(px+6,40,10,24,'#2f5a7a')}
  water(r,rnd,BGW_FL,'#191c20','#26331f');speckle(r,rnd,0,BGW_FL+2,256,46,['#f2c14e'],14,1,1)},
 /* the sewer, second level: a ledge walk beside the canal, a crate washed up, rusty pipes */
 t_depths2(r,x,rnd){sewerWall(r,rnd,'#34373c','#262a30');for(let i=0;i<4;i++)r(0,20+i*6,256,3,['#8a6142','#5e3f28'][i%2]);r(40,20,3,40,'#5e3f28');
  box(r,196,30,40,30,'#5e3f28');for(let y=34;y<58;y+=6)r(198,y,36,1,'#3e2a1f');r(80,10,6,6,'#f2c14e');
  r(0,62,256,34,'#191c20');for(let i=0;i<30;i++)r(fl(rnd()*250),66+fl(rnd()*28),6,1,'#1f3a52');
  floorP(r,'#454b54','#34373c',true);r(0,BGW_FL,256,3,'#6c7380')},
 /* the old harbour canal: quay wall with crates, warehouses, a red crane; the boss surfaces in the water */
 t_depths3(r,x,rnd,boss){bands(r,['#6c7380','#9aa3ad','#c9ced6'],0,30);r(0,30,256,26,'#9aa3ad');for(let i=0;i<5;i++){const wx=i*54+10;box(r,wx,32,44,24,'#454b54');r(wx+6,40,10,6,'#f2c14e')}
  r(210,6,4,50,'#c8323b');r(210,6,46,4,'#c8323b');for(let i=214;i<256;i+=6)r(i,10,1,4,'#c8323b');r(236,10,1,18,'#1b1b22');
  water(r,rnd,56,'#1f3a52','#2f5a7a');if(boss){box(r,150,66,60,12,'#191c20');r(156,64,8,4,'#2e4a2b');r(160,68,3,2,'#fbf7ee');r(196,62,6,6,'#191c20')}
  x.fillStyle=palSnap('#4f463e');x.beginPath();x.moveTo(0,56);x.lineTo(70,56);x.lineTo(110,144);x.lineTo(0,144);x.fill();r(0,56,70,3,'#7d7267');for(let i=0;i<3;i++)crate(r,8+i*18,44,14,12,'#cc6526');
  for(let i=0;i<20;i++)r(fl(rnd()*256),BGW_FL+fl(rnd()*46),6,1,'#2f5a7a')},
 /* the back room of the kitchen: tiled wall, steel shelves of boxes, the fire door */
 t_back1(r,x,rnd){r(0,0,256,96,'#fbf7ee');for(let i=0;i<256;i+=10)r(i,0,1,96,'#c9ced6');for(let y=0;y<96;y+=10)r(0,y,256,1,'#c9ced6');
  for(const sx of[10,190]){r(sx,10,56,86,'#9aa3ad');for(let y=26;y<96;y+=22){r(sx,y,56,3,'#6c7380');for(let i=sx+4;i<sx+50;i+=13)crate(r,i,y-12,12,12,rnd()<.5?'#b58a62':'#cc9450')}}
  box(r,98,22,60,74,'#9aa3ad');r(102,26,52,68,'#c9ced6');box(r,116,34,24,6,'#2e7a3e');r(142,56,4,10,'#474d58');r(0,92,256,4,'#f2c14e');for(let i=0;i<256;i+=12)r(i,92,6,4,'#1b1b22');
  floorP(r,'#474d58','#34373c',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#7fb0d0','#cc9450'],40)},
 /* the cold rooms: white panels, three heavy doors with portholes, a frosty floor */
 t_back2(r,x,rnd){r(0,0,256,96,'#c9ced6');for(let y=0;y<96;y+=8)r(0,y,256,1,'#9aa3ad');r(20,6,216,2,'#fbf7ee');
  for(let i=0;i<3;i++){const dx=14+i*82;box(r,dx,14,64,82,'#fbf7ee');box(r,dx+24,26,16,12,'#2c4ba6');r(dx+27,29,4,2,'#a8d6ff');r(dx+48,46,8,4,'#474d58');r(dx,88,64,4,'#c8323b')}
  floorP(r,'#c9ced6','#9aa3ad',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#fbf7ee'],60)},
 /* the kitchen line: hoods, a row of gas burners, the pass with tickets; the boss chef looms by the hood */
 t_back3(r,x,rnd,boss){r(0,0,256,96,'#fbf7ee');for(let i=0;i<256;i+=8)r(i,0,1,60,'#c9ced6');box(r,0,6,256,16,'#9aa3ad');for(let i=0;i<256;i+=24)r(i+4,10,16,2,'#6c7380');
  for(let i=0;i<12;i++){r(10+i*20,24,2,6,'#6c7380');box(r,6+i*20,30,10,4,'#fbf7ee')}
  box(r,0,56,256,40,'#9aa3ad');r(0,56,256,4,'#c9ced6');for(let i=0;i<10;i++){r(12+i*25,52,14,4,'#262a30');r(15+i*25,49,8,3,'#f09440')}glow(x,128,50,70,'rgba(240,148,64,.07)');
  if(boss){box(r,150,6,40,50,'#fbf7ee');r(156,0,28,10,'#fbf7ee');r(160,22,4,3,'#1b1b22');r(176,22,4,3,'#1b1b22');r(162,32,16,3,'#c8323b');r(190,6,3,40,'#cc9450')}
  floorP(r,'#c9ced6','#9aa3ad',true);r(0,BGW_FL+20,256,2,'#fbf7ee')},
 /* the compost heap, outside: blue sky, sunflowers, fence, the steaming heap and the garden shed */
 t_heap1(r,x,rnd){bands(r,['#3b6fd1','#6fa0f0','#a8d6ff'],0,50);r(0,50,256,46,'#3d6b34');plankWall(r,0,58,256,20,'#cc9450','#8a6142',8);
  for(const fx of[16,40,210]){r(fx,24,2,40,'#2e7a3e');box(r,fx-5,18,12,10,'#f2c14e');r(fx-1,22,4,3,'#5e3f28')}
  for(let y=0;y<44;y++){const w=fl(Math.sqrt(Math.max(0,1936-(y-44)*(y-44)))*1.7);r(128-w,96-44+y,w*2,1,y<4?'#8a6142':'#5e3f28')}speckle(r,rnd,60,56,136,40,['#94d26a','#f09440','#cc9450'],80,2,1);
  for(let i=0;i<3;i++)r(110+i*16,36-i*2,2,10,'#c9ced6');box(r,196,40,50,40,'#8a6142');r(192,36,58,5,'#5e3f28');r(224,48,10,8,'#a8d6ff');r(206,56,12,24,'#3e2a1f');
  floorP(r,'#3e2a1f','#26331f',false);speckle(r,rnd,0,BGW_FL+2,256,46,['#5a8a44','#f6a5a8','#5e3f28'],110,2,1)},
 /* inside the heap: tunnels propped with beams like a mine, roots, a dangling lamp, a warning board */
 t_heap2(r,x,rnd){r(0,0,256,96,'#3e2a1f');speckle(r,rnd,0,0,256,96,['#5e3f28','#26331f','#f6a5a8'],180,3,1);for(let i=0;i<14;i++){const rx=fl(rnd()*256);r(rx,0,1,8+fl(rnd()*14),'#cc9450')}
  for(const tx of[20,148]){box(r,tx,14,90,8,'#8a6142');box(r,tx,22,8,74,'#8a6142');box(r,tx+82,22,8,74,'#8a6142');r(tx+8,22,74,74,'#191c20')}
  r(65,22,1,12,'#1b1b22');r(62,34,7,6,'#f2c14e');glow(x,65,40,26,'rgba(242,193,78,.08)');box(r,176,46,28,18,'#cc9450');r(180,52,20,2,'#5e3f28');r(189,64,2,22,'#5e3f28');
  floorP(r,'#5e3f28','#3e2a1f',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#f6a5a8','#8a6142'],60)},
 /* the compost field: dull sky, a long fence, the green bin, a pumpkin; the boss is a tower of rotting bags */
 t_heap3(r,x,rnd,boss){bands(r,['#6c7380','#9aa3ad','#a99b8b'],0,40);r(0,40,256,56,'#5e3f28');for(let i=0;i<256;i+=16){r(i,30,3,26,'#8a6142')}r(0,36,256,3,'#8a6142');r(0,46,256,3,'#8a6142');
  box(r,130,26,30,34,'#2e7a3e');r(144,32,2,20,'#1d4a30');r(126,24,38,4,'#1d4a30');box(r,40,50,16,12,'#f09440');r(46,46,4,4,'#2e7a3e');
  if(boss){for(let y=0;y<56;y++){const w=fl(22+Math.sin(y/5)*4);r(200-w,40+y,w*2,1,y%10<2?'#262a30':'#474d58')}r(190,54,5,3,'#f2c14e');r(206,54,5,3,'#f2c14e')}
  speckle(r,rnd,0,56,256,40,['#3e2a1f','#8a6142'],120,3,1);floorP(r,'#3e2a1f','#26331f',false);speckle(r,rnd,0,BGW_FL+2,256,46,['#8a6142','#5a8a44'],110,2,1)},
 /* the bank cellar: brick, barred window, alarm box, the vault door ajar, deposit boxes */
 t_vault1(r,x,rnd){brickWall(r,0,0,256,96,'#4f463e','#262a30',14,6);box(r,20,14,40,22,'#191c20');for(let i=24;i<58;i+=6)r(i,14,2,22,'#6c7380');box(r,80,16,14,16,'#c8323b');r(84,20,6,6,'#f2c14e');
  box(r,110,18,90,78,'#6c7380');r(114,22,82,74,'#454b54');box(r,140,44,20,20,'#9aa3ad');r(146,50,8,8,'#6c7380');box(r,190,18,16,78,'#c8323b');
  depositWall(r,214,40,40,90);floorP(r,'#262a30','#191c20',true);speckle(r,rnd,0,BGW_FL+3,256,44,['#c8323b'],14,3,1)},
 /* the bank hall: counters behind glass, clocks for three cities, a rope barrier, the revolving door */
 t_vault2(r,x,rnd){r(0,0,256,96,'#d8ccbf');for(let i=0;i<256;i+=32)r(i,0,2,96,'#a99b8b');r(0,0,256,4,'#c49a22');
  for(let i=0;i<4;i++)clockW(r,40+i*44,18);r(10,30,180,26,'#a8d6ff');for(let i=10;i<190;i+=30)r(i,30,2,26,'#9aa3ad');box(r,6,56,190,40,'#8a6142');r(6,56,190,4,'#cc9450');
  box(r,206,24,44,72,'#c49a22');r(210,28,36,68,'#a8d6ff');r(227,28,2,68,'#c49a22');
  checkerP(r,'#fbf7ee','#262a30');for(const px of[40,110,180]){box(r,px,100,5,22,'#c49a22');r(px-1,98,7,3,'#f2c14e')}for(const[a,b]of[[45,110],[115,180]])for(let i=a;i<b;i++)r(i,104+Math.round(Math.sin((i-a)/(b-a)*Math.PI)*5),1,2,'#c8323b')},
 /* the vault: deposit boxes floor to ceiling, a keypad, gold bars on the floor; the boss's robot guard stands by */
 t_vault3(r,x,rnd,boss){depositWall(r,0,256,0,96);box(r,16,24,40,32,'#f6a5a8');r(20,28,32,8,'#1d4a30');r(22,30,4,4,'#52a84a');for(let i=0;i<3;i++)r(22+i*10,42,6,6,['#c8323b','#f2c14e','#3b6fd1'][i]);
  if(boss){box(r,170,22,30,24,'#4a7ea6');r(170,22,30,3,'#7fb0d0');r(180,30,8,4,'#c8323b');box(r,174,46,22,40,'#2f5a7a')}
  floorP(r,'#34373c','#262a30',true);for(let i=0;i<7;i++){const gx=20+fl(rnd()*210),gy=BGW_FL+6+fl(rnd()*36);box(r,gx,gy,12,5,'#f2c14e')}}});

/* ---------------- the Pruitt flat (Kumpfmühler Base) in full size (Paket 5: the last scene still drawn in CSS) ----------------
   Tired wallpaper, a kitchen corner with the balcony door on the left (satellite dishes outside), the TV in the middle, Dale's
   sofa on the right, your mattress on the floor. Sharon sits behind the kitchen table and Dale on the sofa: homeScene() lays
   the table top and the sofa seat in front of them, like the shop counter */
Object.assign(BGW,{
 flat(r,x,rnd){r(0,0,256,96,'#d8ccbf');for(let i=0;i<256;i+=12){r(i,0,4,96,'#c9b8a4');r(i+5,0,1,96,'#e8dccb')}   /* faded stripes */
  for(let i=0;i<14;i++)r(fl(rnd()*250),10+fl(rnd()*60),5+fl(rnd()*6),3+fl(rnd()*4),'#c4b29c');   /* damp spots */
  r(0,0,256,5,'#a99b8b');r(0,88,256,8,'#8a6142');r(0,88,256,1,'#b58a62');   /* ceiling edge, skirting board */
  /* kitchen corner: wall cupboards, cooker with a pan, the balcony door with the dishes outside */
  box(r,0,14,58,20,'#f4efe6');r(28,16,1,16,'#c9ced6');r(24,22,2,4,'#7d7267');r(32,22,2,4,'#7d7267');
  box(r,0,56,58,32,'#f4efe6');r(0,56,58,3,'#9aa3ad');r(28,60,1,26,'#c9ced6');box(r,6,48,16,8,'#474d58');r(8,46,12,2,'#2b2f36');
  box(r,64,12,38,74,'#fbf7ee');r(68,16,30,46,'#6fa0f0');r(68,16,30,14,'#a8d6ff');r(82,16,2,46,'#fbf7ee');
  r(68,52,30,10,'#9aa3ad');for(let i=68;i<98;i+=4)r(i,52,1,10,'#6c7380');   /* balcony rail */
  for(const[dx,dy]of[[71,34],[88,40]] as [number,number][]){r(dx,dy,8,8,'#c9ced6');r(dx+1,dy+1,6,6,'#fbf7ee');r(dx+3,dy+3,2,2,'#474d58');r(dx+4,dy+8,1,6,'#6c7380')}
  r(97,48,2,4,'#c49a22');
  /* the wall: a calendar from the council, a clock, the lanyard on its nail, a framed photo of Dale and Sharon (no third person) */
  box(r,112,14,18,22,'#fbf7ee');r(112,14,18,6,'#c8323b');for(let k=24;k<34;k+=3)for(let i=114;i<128;i+=4)r(i,k,2,1,'#a99b8b');
  clockW(r,146,22);
  r(166,16,1,2,'#474d58');r(162,18,9,1,'#3b6fd1');r(162,18,1,12,'#3b6fd1');r(170,18,1,12,'#3b6fd1');box(r,162,30,9,6,'#fbf7ee');
  box(r,186,12,28,22,'#c49a22');r(189,15,22,16,'#a8d6ff');r(193,20,5,11,'#cc9450');r(201,19,5,12,'#9a6a4c');r(194,17,3,3,'#f6d8bc');r(202,16,3,3,'#f6d8bc');
  /* the TV on a cabinet, screen glowing (its picture flickers as a scene animation) */
  box(r,126,66,46,22,'#5e3f28');r(130,72,16,1,'#3e2a1f');r(152,72,16,1,'#3e2a1f');
  box(r,128,38,42,28,'#1b1b22');r(131,41,36,22,'#2c4ba6');r(133,43,8,2,'#6fa0f0');r(146,66,6,2,'#2b2f36');r(162,64,4,2,'#c8323b');
  glow(x,149,52,30,'rgba(111,160,240,.07)');
  /* Dale's sofa: back and armrests (the seat is laid over him), a standard lamp, a pile of satellite catalogues */
  box(r,178,62,74,30,'#97242c');for(let i=182;i<250;i+=12)r(i,66,1,22,'#5c1a24');box(r,174,72,10,24,'#97242c');box(r,246,72,10,24,'#97242c');
  r(240,8,2,54,'#474d58');box(r,232,4,18,10,'#f2c14e');glow(x,241,16,24,'rgba(250,234,156,.08)');
  for(let k=0;k<4;k++)box(r,104+k%2,80-k*3,12,3,['#fbf7ee','#f2c14e','#6fa0f0','#fbf7ee'][k]);
  /* the floor: worn laminate, a rug, your mattress with a crumpled blanket, the broom against the wall */
  floorP(r,'#a0703a','#6e4a24',true);speckle(r,rnd,0,BGW_FL+4,256,44,['#b58a62'],30);
  r(112,106,62,18,'#2e7a3e');r(114,108,58,14,'#52a84a');for(let i=116;i<170;i+=6)r(i,110,3,10,'#2e7a3e');
  box(r,86,124,76,14,'#f4efe6');r(88,126,30,8,'#fbf7ee');r(120,126,40,10,'#3b6fd1');r(122,127,36,1,'#6fa0f0');for(let i=124;i<158;i+=7)r(i,130,4,4,'#2c4ba6');
  r(60,50,2,42,'#a0703a');for(let i=0;i<6;i++)r(56+i,92,2,4,'#f2c14e')}});
/* ---------------- Stadtalt (R2, 21.12.2026) ---------------- */
/* a narrow old-town house: plaster front, a stepped gable, small windows in rows, a door with a key box beside it */
function gableHouse(r:Fill,x:number,w:number,top:number,c:string,roof:string){box(r,x,top,w,96-top,c);
 for(let k=0;k<4;k++)r(x+k*3,top-4-k*4,w-k*6,4,k%2?c:lit(c));r(x+w/2-2,top-22,4,6,roof);
 for(let y=top+6;y<80;y+=12)for(let wx=x+4;wx<x+w-8;wx+=10)window4(r,wx,y,6,7,shd(c),'#2c4ba6',false);
 box(r,x+w/2-5,80,10,16,'#5e3f28');r(x+w/2+7,84,3,4,'#34373c')}
Object.assign(BGW,{
 /* Cathedral Square: the twin spires of the cathedral behind, old-town gables on both sides, a souvenir stand, tour umbrellas, cobbles */
 s_dom(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,60);for(const[cx,cy]of[[24,10],[200,16]] as [number,number][]){r(cx,cy,28,5,'#fbf7ee');r(cx+6,cy-4,14,4,'#fbf7ee')}
  /* the cathedral: a grey sandstone front, two openwork spires, a rose window and a big portal */
  for(const sx of[86,150]){box(r,sx,18,20,78,'#9aa3ad');for(let k=0;k<8;k++)r(sx+2+k,18-k*2,16-k*2,2,k%2?'#9aa3ad':'#c9ced6');r(sx+9,0,2,4,'#6c7380');for(let y=26;y<90;y+=10)r(sx+7,y,6,6,'#454b54')}
  box(r,104,34,48,62,'#9aa3ad');for(let k=0;k<6;k++)r(104+k*4,34-k*3,48-k*8,3,'#c9ced6');
  r(120,40,16,16,'#454b54');r(122,42,12,12,'#c8323b');r(127,42,2,12,'#f2c14e');r(122,47,12,2,'#f2c14e');r(124,44,8,8,'#3b6fd1');r(127,47,2,2,'#f2c14e');
  box(r,116,66,24,30,'#6c7380');r(120,70,16,26,'#2b2f36');r(127,70,2,26,'#454b54');
  /* old-town houses left and right, plaster in warm colours */
  gableHouse(r,0,40,40,'#f09440','#97242c');gableHouse(r,40,40,46,'#faea9c','#97242c');gableHouse(r,176,40,44,'#f29aa8','#97242c');gableHouse(r,216,40,38,'#bdf2e6','#97242c');
  /* the souvenir stand: a striped awning, postcards, little gargoyles on the counter */
  box(r,184,64,56,32,'#8a6142');r(180,58,64,6,'#c8323b');for(let i=180;i<244;i+=8)r(i,58,4,6,'#fbf7ee');
  for(let i=0;i<5;i++)r(188+i*10,68,8,10,['#f2c14e','#6fa0f0','#fbf7ee','#52a84a','#f29aa8'][i]);for(const gx of[192,212,228])box(r,gx,82,7,8,'#6c7380');
  /* the cobbled square in perspective: rows of stones getting bigger toward the front, a drain, two tour umbrellas */
  floorP(r,'#7d7267','#4f463e',true,128,40,18);for(let i=0;i<180;i++){const y=BGW_FL+2+fl(rnd()*46),w=2+fl((y-BGW_FL)/10);r(fl(rnd()*256),y,w,1,i%3?'#a99b8b':'#5e544c')}
  r(124,120,12,4,'#34373c');for(let i=125;i<136;i+=3)r(i,121,1,2,'#7d7267');
  for(const[ux,uc]of[[24,'#c8323b'],[60,'#2c4ba6']] as [number,string][]){r(ux+7,70,2,30,'#34373c');r(ux,64,16,4,uc);r(ux+3,61,10,3,lit(uc));r(ux+7,58,2,3,'#34373c')}}});
/* R2 part 2 (21.12.2026): the two Stadtalt faction areas */
Object.assign(BGW,{
 /* the Old Town Museum courtyard in late afternoon: a sandstone arcade, banners of the Heritage Society, an empty glass case, a gas lamp, a hedge and a bench */
 s_museum(r,x,rnd){bands(r,['#e8a868','#f0c080','#f4d8a0','#f8e8c0'],0,40);
  box(r,0,22,256,74,'#d8c8a8');r(0,22,256,4,'#b8a888');for(let i=0;i<256;i+=8)r(i,26,1,4,'#a89878');
  for(let i=0;i<6;i++){const ax=6+i*42;box(r,ax,40,30,56,'#5e544c');r(ax+2,38,26,4,'#5e544c');r(ax+5,35,20,3,'#5e544c');r(ax+4,44,22,52,'#4f463e');box(r,ax+30,34,12,62,'#e8dcc0')}
  for(const bx of[52,178]){box(r,bx,8,18,28,'#2e7a3e');r(bx+3,12,12,2,'#f2c14e');r(bx+6,16,6,6,'#fbf7ee');r(bx,36,18,3,'#1f5a2a')}
  box(r,100,58,44,34,'#5e3f28');r(103,60,38,26,'#a8d6ff');r(105,62,10,20,'#bdf2e6');r(118,70,10,14,'#9aa3ad');r(116,84,14,2,'#c49a22');r(104,88,36,4,'#3e2a1f');
  box(r,214,40,4,56,'#34373c');box(r,208,34,16,8,'#34373c');r(210,36,12,5,'#faea9c');glow(x,216,40,22,'rgba(250,234,156,.06)');
  floorP(r,'#8e8378','#5e544c',true,128,40,20);speckle(r,rnd,0,BGW_FL+3,256,44,['#a99b8b'],60);
  r(0,98,256,10,'#2e4a2b');for(let i=0;i<256;i+=12)r(i,96,10,4,'#3d6b3a');box(r,24,112,48,5,'#8a6142');r(28,117,3,10,'#5e3f28');r(65,117,3,10,'#5e3f28');box(r,22,104,52,3,'#5e3f28')},
 /* Key Box Alley at night: narrow pastel holiday-let houses, a key box beside every door, lit windows with ring lights, wheelie cases left on the cobbles */
 s_keybox(r,x,rnd){bands(r,['#1b1b2e','#2c2a48','#3a3a60'],0,40);for(let i=0;i<12;i++)r(fl(rnd()*256),fl(rnd()*24),1,1,'#fbf7ee');
  const cols=['#f29aa8','#faea9c','#bdf2e6','#f09440','#d9b8f0','#a8d6ff'];
  for(let i=0;i<6;i++){const hx=i*43,c=cols[i],top=18+(i%3)*6;gableHouse(r,hx,43,top,c,'#5c1a24');box(r,hx+29,84,6,7,'#34373c');r(hx+30,86,4,3,i%2?'#52a84a':'#c8323b');if(i%2)glow(x,hx+12,top+12,10,'rgba(250,234,156,.05)')}
  floorP(r,'#5e544c','#3e3832',true,128,40,18);for(let i=0;i<160;i++){const y=BGW_FL+2+fl(rnd()*46),w=2+fl((y-BGW_FL)/10);r(fl(rnd()*256),y,w,1,i%3?'#6e6258':'#3e3832')}
  for(const[cx,cy,c]of[[60,108,'#8a5aa8'],[150,114,'#c8323b'],[200,104,'#2c4ba6']] as [number,number,string][]){box(r,cx,cy,16,20,c);r(cx+6,cy-6,4,6,'#34373c');r(cx+2,cy+20,3,2,'#1b1b22');r(cx+11,cy+20,3,2,'#1b1b22')}}});
/* R2 part 3 (21.12.2026): the two Stadtalt faction second areas */
Object.assign(BGW,{
 /* the Stone Bridge on a bright morning: the cathedral spires and red roofs over the far bank, the river, the bridge's stone parapet hung with love locks, scaffolding on the bridge tower */
 s_bridge(r,x,rnd){bands(r,['#9fc8e8','#b0d4ee','#c4e0f2','#d8ecf6'],0,30);
  for(let i=0;i<14;i++){const hx=i*19,top=24+fl(rnd()*8);box(r,hx,top,19,46-top,['#e8dcc0','#d8c8a8','#f0e0c8'][i%3]);r(hx,top-4,19,4,'#9a4a32')}
  box(r,176,2,12,44,'#8a8a92');box(r,196,2,12,44,'#8a8a92');r(179,0,6,2,'#a0a0aa');r(199,0,6,2,'#a0a0aa');for(const sx of[180,200])r(sx,10,4,6,'#5a5a62');
  r(0,46,256,16,'#2f5a7a');for(let i=0;i<60;i++)r(fl(rnd()*256),48+fl(rnd()*12),4+fl(rnd()*6),1,i%2?'#5f8fb0':'#3d6a8a');
  box(r,20,30,24,34,'#8a8070');for(let y=32;y<64;y+=6)r(20,y,24,1,'#a09888');for(let y=30;y<64;y+=8){r(16,y,1,8,'#c49a22');r(46,y,1,8,'#c49a22')}r(16,30,31,1,'#c49a22');
  box(r,0,62,256,34,'#8a8070');r(0,62,256,4,'#a09888');for(let i=0;i<256;i+=16)r(i,66,1,30,'#6e6258');
  for(let i=4;i<256;i+=6){const c=['#c49a22','#c8323b','#9aa3ad','#3b6fd1'][fl(rnd()*4)];r(i,64,1,4,'#5e544c');r(i-1,68,3,3,c)}
  floorP(r,'#8e8378','#5e544c',true,128,40,20);speckle(r,rnd,0,BGW_FL+3,256,44,['#a99b8b'],60);
  box(r,200,104,30,18,'#3e2a1f');r(204,108,4,2,'#f2c14e');r(212,108,4,2,'#f2c14e');r(220,110,4,2,'#f2c14e')},
 /* the Old Market Hall: an iron and glass roof, a big price board over the middle, striped pop-up stalls along the back and a long communal table */
 s_markthall(r,x,rnd){bands(r,['#3a4a5a','#4a5a6a','#5a6a7a'],0,30);
  for(let i=0;i<256;i+=32){r(i,0,3,44,'#2b3440');for(let y=4;y<26;y+=10)r(i+5,y,22,8,'#9fd3ff')}r(0,26,256,3,'#2b3440');r(0,42,256,3,'#2b3440');
  box(r,0,44,256,52,'#7d6a5a');
  box(r,92,8,72,30,'#1b1b22');for(let y=12;y<26;y+=8)for(let i=98;i<158;i+=14)r(i,y,10,5,'#f2c14e');r(98,30,58,2,'#52a84a');glow(x,128,22,30,'rgba(242,193,78,.05)');
  for(const[sx,c]of[[4,'#c8323b'],[66,'#52a84a'],[134,'#8a5aa8'],[196,'#f09440']] as [number,string][]){r(sx,52,56,8,c);for(let i=sx;i<sx+56;i+=10)r(i,52,5,8,'#f4efe6');box(r,sx+3,60,50,18,'#b58a62');box(r,sx+6,78,44,18,'#8a6142');for(let i=sx+8;i<sx+48;i+=9)r(i,72,6,5,['#f2c14e','#e9e3c8','#c8323b','#52a84a'][fl(rnd()*4)])}
  floorP(r,'#a8a090','#8e8378',true,128,40,22);
  box(r,50,112,156,8,'#8a6142');r(56,120,3,10,'#5e3f28');r(196,120,3,10,'#5e3f28');for(const cx of[70,110,150,186])r(cx,108,6,4,'#fbf7ee')}});
/* R2 part 5 (21.12.2026): the Stadtalt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Old Salt Store: a long timber loft under the roof, a slide show on a white screen, salt sacks from 1620 stacked along the wall */
 s_saltstore(r,x,rnd){r(0,0,256,96,'#5e3f28');for(let i=0;i<256;i+=32){r(i,0,5,70,'#3e2a1f');r(i+5,12,4,4,'#3e2a1f')}r(0,10,256,4,'#3e2a1f');r(0,40,256,4,'#3e2a1f');
  for(let i=0;i<256;i+=64){r(i+6,14,26,2,'#3e2a1f');r(i+32,14,26,2,'#3e2a1f')}
  box(r,150,18,80,42,'#f4efe6');r(156,24,68,30,'#faea9c');r(164,30,22,16,'#c49a22');r(192,34,16,12,'#2e7a3e');glow(x,190,40,46,'rgba(250,234,156,.08)');
  for(const[sx,sy]of[[8,50],[34,50],[60,50],[86,50],[20,32],[48,32],[74,32]] as [number,number][]){box(r,sx,sy,24,20,'#c8a878');r(sx+8,sy-3,8,4,'#5e3f28');r(sx+3,sy+12,18,2,'#c8323b')}
  box(r,0,70,256,26,'#8a6142');floorP(r,'#8a6142','#5e3f28',false,128,40,20);speckle(r,rnd,0,BGW_FL,256,48,['#f4efe6'],80)},
 /* Stag Party Lane at night: tall narrow houses with a key box at every door, fairy lights across the lane, a hot tub steaming on a roof */
 s_stag(r,x,rnd){bands(r,['#141a32','#1a213c','#212a48'],0,30);for(let i=0;i<24;i++)r(fl(rnd()*256),fl(rnd()*24),1,1,'#d7ded9');
  for(let i=0;i<256;i+=43){const c=['#e8dcc0','#d8c8a8','#c8b090','#e0c8b0'][fl(i/43)%4],top=14+fl(rnd()*10);box(r,i,top,42,84-top,c);r(i,top-5,42,5,'#9a4a32');
   for(let y=top+6;y<70;y+=16){r(i+6,y,10,10,(fl(rnd()*3)?'#f2c14e':'#2b3440'));r(i+26,y,10,10,(fl(rnd()*3)?'#2b3440':'#f2c14e'))}r(i+16,74,10,22,'#5e3f28');box(r,i+28,78,6,7,'#2b2f35');r(i+30,80,2,1,'#6fb7ff')}
  box(r,92,4,40,8,'#8a6142');r(94,2,36,3,'#6fb7ff');for(let k=0;k<6;k++)r(96+k*6,fl(rnd()*2),1,1,'#e9ecef');
  for(let i=0;i<256;i+=8)r(i,20+Math.round(Math.sin(i/20)*3),2,2,['#f2c14e','#f29aa8','#6fb7ff'][(i/8)%3]);
  floorP(r,'#5e544c','#3e3630',true,128,40,20);r(60,BGW_FL+10,12,8,'#f29aa8');r(180,BGW_FL+16,14,5,'#c49a22');r(120,BGW_FL+20,6,6,'#2e7a3e')}});
/* R2 part 6 (21.12.2026): the second Stadtalt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Patrician Tower: a stone room high up, a spiral stair winding up on the left, cold light through an arrow slit, the listed fireplace that may not be lit */
 s_tower(r,x,rnd){r(0,0,256,96,'#a89c8a');for(let y=0;y<96;y+=12)for(let i=(y/12%2)*16;i<256;i+=32)r(i,y,1,12,'#7d7267');for(let y=12;y<96;y+=12)r(0,y,256,1,'#7d7267');
  box(r,18,6,40,90,'#c8bca8');for(let y=10;y<92;y+=12)r(22+((y/12)%2?16:0),y,18,6,'#a89c8a');
  r(84,14,8,46,'#3e3630');r(76,30,24,8,'#3e3630');r(86,16,4,42,'#9fd3ff');glow(x,88,40,26,'rgba(159,211,255,.10)');
  box(r,140,20,96,8,'#7d7267');box(r,146,28,84,68,'#a89c8a');r(162,46,52,50,'#2b2f35');box(r,176,32,24,12,'#2e7a3e');r(186,36,4,4,'#f2c14e');box(r,208,32,16,8,'#c8323b');
  floorP(r,'#5e3f28','#3e2a1f',false,128,40,20);r(170,BGW_FL+10,40,14,'#c8323b');r(174,BGW_FL+12,32,10,'#a0262f')},
 /* the Turnover Laundry: a vaulted cellar under the old town, a row of washing machines going full spin, steam and stacks of folded sheets */
 s_laundry(r,x,rnd){r(0,0,256,96,'#6e6258');for(let i=0;i<256;i+=64){for(let k=0;k<8;k++)r(i+k*4,0,64-k*8,3,'#5e544c');r(i,0,4,96,'#3e3630')}
  for(let i=10;i<256;i+=48){box(r,i,46,40,50,'#f4efe6');r(i,46,40,6,'#d8ccbf');r(i+10,58,20,20,'#6c7380');r(i+13,61,14,14,'#9fd3ff');r(i+32,48,3,3,'#c8323b')}
  speckle(r,rnd,0,0,256,40,['#e9ecef','#d7ded9'],40,3,2);
  floorP(r,'#8a8070','#6e6258',true,128,40,24);box(r,30,BGW_FL+8,40,10,'#f4efe6');box(r,34,BGW_FL+2,32,6,'#e9e3c8');box(r,180,BGW_FL+16,36,10,'#f4efe6')}});
/* R2 part 8 (21.12.2026): the third Stadtalt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Masons' Lodge: blue sky, the cathedral's flank behind a web of scaffolding, a rose window, the masons' lean-to with blocks waiting to be carved */
 s_lodge(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,40);box(r,30,4,150,92,'#a89c8a');for(let y=10;y<96;y+=10)r(30,y,150,1,'#7d7267');
  r(84,14,40,40,'#2b2f35');r(88,18,32,32,'#3b6fd1');r(103,18,2,32,'#2b2f35');r(88,33,32,2,'#2b2f35');r(96,24,16,6,'#c8323b');r(98,40,12,6,'#f2c14e');glow(x,104,34,20,'rgba(244,239,230,.08)');
  for(let i=24;i<190;i+=30)r(i,2,3,94,'#9aa3ad');for(let y=14;y<96;y+=18)r(20,y,174,3,'#9aa3ad');r(20,50,174,3,'#8a6142');r(20,86,174,3,'#8a6142');
  box(r,196,30,56,66,'#8a6142');r(196,30,56,8,'#5e3f28');box(r,204,64,18,14,'#c8bca8');box(r,226,70,20,10,'#c8bca8');
  floorP(r,'#8a8070','#6e6258',true,128,40,20);box(r,40,BGW_FL+8,30,14,'#c8bca8');box(r,150,BGW_FL+16,24,10,'#c8bca8');speckle(r,rnd,0,BGW_FL,256,48,['#e9e3c8','#c8bca8'],30,2,1)},
 /* the Booking Office: a deconsecrated chapel, a gothic window in purple light, rows of screens on trestle tables, a red "live" light above the altar */
 s_backoffice(r,x,rnd){r(0,0,256,96,'#3e3630');for(let i=0;i<256;i+=32)r(i,0,3,96,'#2b2420');
  r(104,0,48,96,'#2b2f35');r(112,6,32,52,'#5e544c');r(116,10,24,46,'#8a5aa8');r(127,10,2,46,'#5e544c');r(116,30,24,2,'#5e544c');glow(x,128,34,30,'rgba(138,90,168,.12)');r(124,64,8,6,'#c8323b');
  for(const sx of[8,52,164,208]){box(r,sx,34,40,30,'#1b1b22');r(sx+3,37,34,24,['#6fb7ff','#52a84a','#f2c14e','#f29aa8'][(sx/52|0)%4]);for(let k=0;k<4;k++)r(sx+6,40+k*5,10+fl(rnd()*18),2,'#1b1b22');r(sx+17,64,6,8,'#34373c')}
  floorP(r,'#5e544c','#3e3630',true,128,40,22);for(const tx of[4,160])box(r,tx,BGW_FL+2,92,8,'#8a6142');r(120,BGW_FL+18,16,4,'#c8323b')}});
/* R2 part 9 (21.12.2026): the fourth Stadtalt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Founder's Crypt: low round vaults on squat pillars, votive candles along the wall, the founder's plinth in the middle (empty once you have met him), stone tombs on the right */
 s_crypt(r,x,rnd){r(0,0,256,96,'#3e3630');for(let i=0;i<256;i+=64){box(r,i,0,10,96,'#5e544c');r(i+10,0,54,8,'#4a423a');r(i+14,8,46,6,'#4a423a');r(i+20,14,34,4,'#4a423a')}
  box(r,104,46,48,50,'#7d7267');r(106,48,44,6,'#a89c8a');box(r,114,26,28,20,'#2b2f35');r(120,30,16,12,'#1b1b22');
  for(let i=18;i<256;i+=58){r(i,62,6,14,'#f4efe6');r(i+2,58,2,4,'#f2c14e');glow(x,i+3,58,10,'rgba(242,193,78,.12)')}
  box(r,190,60,58,36,'#a89c8a');r(190,58,58,4,'#c8bca8');box(r,202,70,34,14,'#7d7267');
  floorP(r,'#5e544c','#3e3630',true,128,40,22);speckle(r,rnd,0,BGW_FL,256,48,['#7d7267','#4a423a'],40,2,1)},
 /* Listing HQ: a timbered merchant's attic, a pink neon sign, a standing desk, a beanbag and the rack in the corner with its blinking lights */
 s_hq(r,x,rnd){r(0,0,256,96,'#c8b090');for(let i=0;i<256;i+=52){r(i,0,5,96,'#5e3f28');r(i,40,52,4,'#5e3f28')}r(0,0,256,8,'#5e3f28');r(0,0,128,3,'#3e2a1f');
  box(r,76,12,104,14,'#1b1b22');r(82,16,92,6,'#f29aa8');glow(x,128,19,34,'rgba(242,154,168,.12)');
  box(r,190,24,44,72,'#2b2f35');for(let y=30;y<92;y+=8){r(194,y,36,5,'#474d58');r(197,y+2,2,1,rnd()<.5?'#52a84a':'#6fb7ff');r(201,y+2,2,1,rnd()<.3?'#c8323b':'#52a84a')}
  box(r,14,52,60,6,'#8a6142');r(20,58,3,38,'#9aa3ad');r(66,58,3,38,'#9aa3ad');box(r,24,30,40,22,'#2b2f35');r(28,34,32,14,'#6fb7ff');
  floorP(r,'#8a6142','#5e3f28',false,128,40,14);box(r,100,BGW_FL+6,40,18,'#8a5aa8');r(104,BGW_FL+4,32,4,'#a87ac8')}});
/* ---------------- Hofamstadt (R3, 21.12.2026) ---------------- */
Object.assign(BGW,{
 /* the Swan Meadow: the old bridge and the north bank's little houses across the river, swans on the water, an ice cream van, flood barriers left standing in the grass */
 o_swan(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,48);for(const[cx,cy]of[[30,8],[150,14]] as [number,number][]){r(cx,cy,30,5,'#fbf7ee');r(cx+7,cy-4,15,4,'#fbf7ee')}
  /* the far bank: small plaster houses with red roofs, a church tower with a green cap, chestnut trees of the beer garden */
  for(let i=0;i<11;i++){const hx=66+i*17,top=30+fl(rnd()*7);box(r,hx,top,17,54-top,['#faea9c','#f9c486','#f6a5a8','#bdf2e6','#d8ccbf'][i%5]);for(let k=0;k<3;k++)r(hx+k*2,top-2-k*2,17-k*4,2,k%2?'#c8323b':'#97242c');r(hx+4,top+5,3,4,'#2c4ba6');r(hx+10,top+5,3,4,'#2c4ba6');r(hx+4,top+13,3,4,'#2c4ba6')}
  box(r,150,14,12,40,'#f4efe6');r(149,10,14,4,'#177d7d');r(152,5,8,5,'#2db3a6');r(155,0,2,5,'#c49a22');r(154,20,4,6,'#2b2f36');
  for(let i=0;i<5;i++){const tx=i*13;r(tx+5,44,3,10,'#5e3f28');r(tx,32,13,13,'#2e4a2b');r(tx+2,29,9,5,'#3d6b34');r(tx+3,30,4,2,'#5a8a44')}
  for(let i=2;i<66;i+=8)r(i,48+(i/8%2),2,2,'#f2c14e');
  /* the river with ripples and the old bridge coming in from the right */
  r(0,54,256,42,'#2f5a7a');r(0,54,256,2,'#1f3a52');for(let i=0;i<110;i++){const y=57+fl(rnd()*36);r(fl(rnd()*256),y,3+fl((y-54)/5),1,i%3?'#4a7ea6':'#7fb0d0')}
  for(let k=0;k<3;k++){const bx=190+k*24;box(r,bx,56,24,14,'#a99b8b');r(bx+5,62,14,8,'#1f3a52');r(bx+7,60,10,2,'#1f3a52')}r(188,53,68,4,'#d8ccbf');for(let i=190;i<256;i+=6)r(i,57,1,3,'#7d7267');
  /* swans on the water, keeping an eye on you */
  for(const[sx,sy,f]of[[84,72,1],[116,80,-1],[150,74,1]] as [number,number,number][]){r(sx,sy,16,6,'#fbf7ee');r(sx+2,sy-2,10,2,'#f4efe6');r(sx,sy+5,16,2,'#d8ccbf');const nx=f>0?sx+14:sx-1;r(nx,sy-9,3,11,'#fbf7ee');r(nx+(f>0?1:-2),sy-10,4,4,'#fbf7ee');r(nx+(f>0?5:-4),sy-8,3,2,'#f09440');r(nx+(f>0?3:-1),sy-9,1,1,'#1b1b22');r(sx-3,sy+8,22,1,'#a8d6ff')}
  /* the meadow: a reed edge, grass in tufts, daisies */
  r(0,BGW_FL-3,256,3,'#2e4a2b');for(let i=0;i<256;i+=5)r(i,BGW_FL-5-fl(rnd()*5),1,8,i%2?'#3d6b34':'#5a8a44');
  r(0,BGW_FL,256,48,'#52a84a');for(let i=0;i<150;i++){const y=BGW_FL+2+fl(rnd()*44);r(fl(rnd()*256),y,2+fl((y-BGW_FL)/16),1,i%3?'#3d6b34':'#94d26a')}for(let i=0;i<22;i++){const dx=fl(rnd()*254),dy=BGW_FL+6+fl(rnd()*38);r(dx,dy,2,2,'#fbf7ee');r(dx,dy,1,1,'#f2c14e')}
  r(0,128,256,16,'#a99b8b');r(0,128,256,1,'#d8ccbf');speckle(r,rnd,0,130,256,14,['#7d7267','#d8ccbf'],60);
  /* a section of flood barrier nobody came back for */
  for(let k=0;k<4;k++)box(r,8,72+k*7,54,7,k%2?'#c9ced6':'#9aa3ad');box(r,4,68,5,34,'#474d58');box(r,61,68,5,34,'#474d58');r(10,95,50,1,'#4a7ea6');for(const bx of[0,14,28,44,58]){r(bx,99,14,6,'#b58a62');r(bx+2,98,10,1,'#e8c088');r(bx,104,14,1,'#6e4a24')}
  /* the ice cream van with its striped awning and a giant cone on the roof */
  box(r,186,68,60,34,'#fbf7ee');r(186,90,60,5,'#ee7ab4');box(r,194,74,32,13,'#34373c');r(196,76,28,9,'#6e4a24');for(const[k,c]of[[0,'#ee7ab4'],[1,'#94d26a'],[2,'#faea9c'],[3,'#a8d6ff']] as [number,string][])r(198+k*7,81,5,4,c);
  for(let i=190;i<230;i+=8){r(i,69,4,5,'#ee7ab4');r(i+4,69,4,5,'#fbf7ee')}r(232,74,11,10,'#a8d6ff');r(233,75,4,2,'#fbf7ee');
  for(const wx of[194,230]){r(wx,98,10,9,'#1b1b22');r(wx+3,101,4,3,'#9aa3ad')}
  for(let k=0;k<4;k++)r(208+k,58+k*3,10-k*2,3,'#cc9450');r(206,52,14,6,'#ee7ab4');r(208,48,10,4,'#f9c2dc');r(212,46,3,2,'#c8323b')}});
/* R3 part 2 (21.12.2026): the two Hofamstadt faction areas */
Object.assign(BGW,{
 /* the beer garden on a warm evening: the inn with its lit windows, chestnut trees, a string of lamps, long tables with mugs and the reserved one at the end */
 o_beer(r,x,rnd){bands(r,['#e8a868','#f0c080','#f4d8a0','#f8e8c0'],0,60);
  box(r,84,34,92,62,'#e8dcc0');for(let k=0;k<7;k++)r(78+k*3,32-k*3,104-k*6,3,k%2?'#a85a3a':'#8a3a2a');r(78,34,104,2,'#5e3f28');box(r,150,6,9,14,'#8a6142');
  for(const wx of[92,150])for(const wy of[42]){window4(r,wx,wy,16,14,'#5e3f28','#faea9c');r(wx-6,wy-2,4,18,'#2e7a3e');r(wx+18,wy-2,4,18,'#2e7a3e');r(wx-2,wy+16,20,3,'#c8323b');glow(x,wx+8,wy+8,16,'rgba(250,234,156,.10)')}
  box(r,119,58,22,38,'#5e3f28');r(122,62,16,14,'#3e2a1f');r(136,78,2,3,'#c49a22');box(r,112,44,36,9,'#2e7a3e');r(116,47,28,2,'#f2c14e');r(148,42,14,2,'#34373c');
  /* chestnut trees on both sides */
  for(const[tx,ty]of[[-8,8],[34,16],[180,14],[218,6]] as [number,number][]){r(tx+20,ty+40,7,48-ty+8,'#5e3f28');r(tx+20,ty+40,2,48-ty+8,'#8a6142');r(tx,ty+8,48,32,'#2e4a2b');r(tx+6,ty,36,46,'#2e4a2b');r(tx+6,ty+4,30,20,'#3d6b34');r(tx+10,ty+4,18,8,'#5a8a44');for(let k=0;k<9;k++)r(tx+4+fl(rnd()*40),ty+6+fl(rnd()*32),3,2,k%3?'#5a8a44':'#fbf7ee')}
  /* the hedge at the back and the gravel */
  r(0,86,84,10,'#2e4a2b');r(176,86,80,10,'#2e4a2b');for(let i=0;i<256;i+=9)if(i<78||i>176)r(i,84,7,4,'#3d6b34');
  floorP(r,'#a99b8b','#8e8378',false);speckle(r,rnd,0,BGW_FL+1,256,46,['#d8ccbf','#7d7267','#8e8378'],150);
  /* the lamps on their wire, sagging between the trees */
  for(let i=0;i<256;i+=2){const y=30+Math.round(7*Math.sin((i%86)/86*Math.PI));r(i,y,2,1,'#2b2f36');if(i%14===0){r(i,y+1,3,4,i%28?'#faea9c':'#f09440');glow(x,i+1,y+3,8,'rgba(250,234,156,.10)')}}
  /* long tables: two at the back, the reserved one in front on the left */
  const table=(tx:number,ty:number,w:number)=>{for(const lx of[tx+5,tx+w-8]){r(lx,ty+4,3,12,'#2e7a3e')}box(r,tx,ty,w,5,'#cc9450');box(r,tx-3,ty+11,w+6,4,'#b58a62');for(let k=8;k<w-8;k+=17){r(tx+k,ty-7,5,7,'#f2c14e');r(tx+k,ty-9,5,3,'#fbf7ee');r(tx+k+5,ty-5,2,3,'#c9ced6')}};
  table(8,102,62);table(186,102,62);table(16,126,76);box(r,48,115,16,9,'#fbf7ee');r(50,118,12,1,'#c8323b');r(50,121,9,1,'#6c7380')},
 /* the show flat: a glass front with the river and the crane, a white sofa, a designer lamp, a kitchen island nobody has cooked on, plastic grass on the balcony */
 o_flat(r,x,rnd){r(0,0,256,96,'#fbf7ee');r(0,0,256,5,'#d8ccbf');for(let i=20;i<256;i+=44){r(i,5,10,2,'#faea9c');glow(x,i+5,10,14,'rgba(250,234,156,.10)')}
  bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],14,54);r(0,14,14,82,'#fbf7ee');r(176,14,80,82,'#fbf7ee');
  /* outside: the far bank, the beer garden's trees and lamps, the river, the crane */
  for(let i=0;i<7;i++){const hx=16+i*23,h=9+(i*5)%7;r(hx,56-h,17,h,['#d8ccbf','#f0c080','#f6a5a8'][i%3]);r(hx-1,54-h,19,3,'#9a4a32');r(hx+4,59-h,3,3,'#2c4ba6');r(hx+10,59-h,3,3,'#2c4ba6')}
  for(let i=0;i<4;i++){r(18+i*12,44,11,12,'#2e4a2b');r(20+i*12,43,7,4,'#3d6b34')}
  r(14,56,162,28,'#2f5a7a');for(let i=0;i<46;i++){const y=58+fl(rnd()*24);r(14+fl(rnd()*154),y,4+fl((y-56)/6),1,i%3?'#4a7ea6':'#7fb0d0')}
  r(142,20,4,58,'#f2c14e');for(let y=22;y<78;y+=5)r(142,y,4,1,'#c49a22');r(96,20,74,4,'#f2c14e');for(let i=98;i<168;i+=6)r(i,21,1,3,'#c49a22');box(r,160,24,9,7,'#6c7380');r(104,24,1,20,'#34373c');box(r,99,44,11,7,'#c8323b');
  /* the balcony: glass rail and plastic grass */
  r(14,84,162,12,'#52a84a');for(let i=14;i<176;i+=3)r(i,83,1,4,i%2?'#94d26a':'#3d6b34');r(14,72,162,1,'#d8ccbf');
  for(const wx of[12,66,120,174]){box(r,wx,10,4,86,'#34373c')}r(12,10,166,4,'#34373c');for(const wx of[24,78,132]){x.fillStyle='rgba(251,247,238,.16)';x.beginPath();x.moveTo(wx+16,14);x.lineTo(wx+26,14);x.lineTo(wx+6,94);x.lineTo(wx-4,94);x.fill()}
  /* the wall on the right: a poster of the lofts and the kitchen island */
  box(r,192,18,50,32,'#2db3a6');r(196,22,42,24,'#bdf2e6');box(r,202,30,9,16,'#fbf7ee');box(r,214,26,9,20,'#fbf7ee');box(r,226,32,8,14,'#fbf7ee');r(196,46,42,2,'#177d7d');
  box(r,186,70,66,26,'#d8ccbf');box(r,183,66,72,5,'#474d58');box(r,206,56,14,10,'#9aa3ad');r(209,59,8,4,'#1b1b22');r(234,60,8,6,'#94d26a');r(236,57,4,3,'#c8323b');
  floorP(r,'#d8ccbf','#b8a888',false);for(let i=0;i<256;i+=32)for(const[y,h]of[[97,7],[111,8],[129,12]] as [number,number][])r((i+y*7)%256,y,1,h,'#b8a888');
  /* a white rug, the white sofa, the lamp, the price tag on everything */
  box(r,84,120,92,18,'#f4efe6');r(88,124,84,1,'#2db3a6');r(88,133,84,1,'#2db3a6');
  box(r,16,86,60,14,'#f4efe6');box(r,12,92,8,20,'#d8ccbf');box(r,72,92,8,20,'#d8ccbf');box(r,20,100,52,10,'#fbf7ee');r(45,100,1,10,'#d8ccbf');box(r,24,90,12,10,'#2db3a6');box(r,56,90,12,10,'#c49a22');r(16,112,3,3,'#2b2f36');r(73,112,3,3,'#2b2f36');
  r(4,60,2,48,'#2b2f36');r(0,107,11,3,'#2b2f36');box(r,0,48,13,13,'#faea9c');glow(x,6,58,26,'rgba(250,234,156,.10)');r(76,96,7,9,'#c8323b');r(78,98,3,1,'#fbf7ee');r(78,101,3,1,'#fbf7ee')}});
/* R3 part 3 (21.12.2026): the two Hofamstadt faction second areas */
Object.assign(BGW,{
 /* the Old High Street on a bright morning: four narrow shops with striped awnings (baker, outfitter, buttons, the endless sale), the little church at the end, cobbles */
 o_street(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,40);for(const[cx,cy]of[[96,6],[150,12]] as [number,number][]){r(cx,cy,24,4,'#fbf7ee');r(cx+6,cy-3,12,3,'#fbf7ee')}
  /* the church where the street ends */
  box(r,121,22,14,74,'#f4efe6');for(let k=0;k<5;k++)r(121+k,20-k*3,14-k*2,3,k%2?'#2db3a6':'#177d7d');r(127,2,2,5,'#c49a22');r(125,28,6,8,'#454b54');box(r,124,42,8,8,'#fbf7ee');r(127,43,1,4,'#1b1b22');r(127,46,3,1,'#1b1b22');
  const shop=(sx:number,w:number,top:number,c:string,aw:string,sign:string)=>{box(r,sx,top,w,96-top,c);for(let k=0;k<5;k++)r(sx+k*4,top-3-k*3,w-k*8,3,k%2?'#a85a3a':'#8a3a2a');r(sx+w/2-3,top-13,6,7,'#2c4ba6');
   for(let wx=sx+7;wx<sx+w-9;wx+=17){window4(r,wx,top+7,9,12,'#fbf7ee','#2c4ba6',false);r(wx-2,top+22,13,3,'#8a6142');for(let i=0;i<4;i++)r(wx-1+i*3,top+20,2,2,i%2?'#c8323b':'#94d26a')}
   box(r,sx+4,51,w-8,7,sign);for(let i=sx+10;i<sx+w-12;i+=6)r(i,53,4,2,'#fbf7ee');
   for(let i=0;i<w;i+=8){r(sx+i,59,4,7,aw);r(sx+i+4,59,4,7,'#fbf7ee');r(sx+i,66,4,2,shd(aw))}
   box(r,sx+5,70,w-26,20,'#5e3f28');r(sx+7,72,w-30,16,'#faea9c');glow(x,sx+w/2-8,80,14,'rgba(250,234,156,.10)');box(r,sx+w-18,69,13,27,'#3e2a1f');r(sx+w-16,72,9,9,'#a8d6ff');r(sx+w-8,84,2,2,'#f2c14e')};
  shop(0,60,24,'#f9c486','#c8323b','#5e3f28');shop(60,61,18,'#bdd8c0','#2e7a3e','#1d4a30');shop(135,60,22,'#e8dcc0','#3b6fd1','#1b2550');shop(195,61,26,'#f6a5a8','#c8323b','#97242c');
  /* in the windows: loaves, a dummy and hats, jars of buttons, red price tags */
  for(let i=0;i<4;i++){r(9+i*7,82,6,4,'#cc9450');r(10+i*7,81,4,1,'#e8c088')}r(8,86,29,1,'#8a6142');
  r(72,75,5,5,'#e8c088');r(70,80,9,7,'#8a6142');for(let i=0;i<2;i++){r(83+i*7,82,6,2,'#474d58');r(84+i*7,79,4,3,'#474d58')}
  for(let i=0;i<4;i++){r(144+i*7,78,5,9,'#a8d6ff');r(145+i*7,82,3,4,['#c8323b','#f2c14e','#52a84a','#9a6dcf'][i])}
  for(let i=0;i<3;i++){box(r,203+i*10,75,8,10,'#c8323b');r(205+i*10,78,4,1,'#fbf7ee');r(205+i*10,81,3,1,'#fbf7ee')}
  floorP(r,'#8e8378','#7d7267',false);for(let y=BGW_FL+2;y<144;y+=6)for(let i=(y/6%2|0)*7;i<256;i+=14){r(i,y,12,4,(i*7+y*3)%5?'#a99b8b':'#8a8070');r(i,y,12,1,'#d8ccbf')}
  r(0,BGW_FL,256,2,'#d8ccbf');
  /* the bakery's bench and sign, a lamp post, a bicycle rack nobody took home */
  box(r,14,100,34,4,'#8a6142');r(17,104,3,8,'#5e3f28');r(42,104,3,8,'#5e3f28');box(r,54,94,13,18,'#5e3f28');r(56,96,9,12,'#2b2f36');r(58,98,5,1,'#fbf7ee');r(58,101,4,1,'#f2c14e');r(58,104,5,1,'#fbf7ee');
  box(r,190,52,4,58,'#34373c');box(r,185,42,14,11,'#34373c');r(187,44,10,7,'#faea9c');box(r,186,108,12,4,'#34373c')},
 /* the courtyard of Phase One: two white cubes with glass balconies, all lights on and nobody home, the river between them, plastic hedges and the shared kayak on its stand */
 o_phase(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,50);r(110,10,26,4,'#fbf7ee');r(116,7,14,3,'#fbf7ee');
  /* the far bank and the river */
  for(let i=0;i<6;i++){const hx=88+i*14,h=9+(i*5)%7;r(hx,54-h,14,h,['#f0c080','#d8ccbf','#f6a5a8'][i%3]);r(hx-1,52-h,16,3,'#9a4a32');r(hx+3,57-h,3,3,'#2c4ba6');r(hx+9,57-h,3,3,'#2c4ba6')}
  r(80,54,96,34,'#2f5a7a');r(80,54,96,1,'#1f3a52');for(let i=0;i<44;i++){const y=57+fl(rnd()*29);r(80+fl(rnd()*92),y,3+fl((y-54)/6),1,i%3?'#4a7ea6':'#7fb0d0')}
  /* the cubes */
  for(const[bx,w,t]of[[-6,92,12],[170,92,4]] as [number,number,number][]){box(r,bx,t,w,96-t,'#fbf7ee');r(bx,t,w,3,'#d8ccbf');
   for(let y=t+8;y<84;y+=26){for(const wx of[bx+8,bx+50]){box(r,wx,y,34,17,'#474d58');r(wx+2,y+2,30,13,'#faea9c');r(wx+17,y+2,1,13,'#474d58');r(wx+4,y+9,9,4,'#f4efe6');r(wx+23,y+4,1,9,'#474d58');r(wx+21,y+3,5,3,'#fbf7ee');glow(x,wx+17,y+8,14,'rgba(250,234,156,.08)');
     r(wx-3,y+17,40,3,'#9aa3ad');x.fillStyle='rgba(168,214,255,.45)';x.fillRect(wx-3,y+9,40,8);r(wx-3,y+8,40,1,'#c9ced6')}}}
  /* a sign on the left cube, a camera on the right one */
  box(r,58,16,24,9,'#2db3a6');r(61,19,18,1,'#fbf7ee');r(61,22,12,1,'#fbf7ee');box(r,172,56,7,4,'#2b2f36');r(172,57,2,2,'#c8323b');
  /* glass rail to the river, plastic hedges in white boxes */
  x.fillStyle='rgba(189,242,230,.35)';x.fillRect(86,76,84,18);r(86,75,84,1,'#fbf7ee');for(const gx of[86,113,141,168])r(gx,75,2,20,'#9aa3ad');
  floorP(r,'#d8ccbf','#b8a888',true,128,40,26);
  for(const hx of[4,46,176,218]){box(r,hx,92,34,10,'#f4efe6');r(hx+1,83,32,9,'#2e7a3e');r(hx+1,83,32,2,'#52a84a');for(let i=0;i<8;i++)r(hx+3+i*4,86+(i%2)*3,2,1,'#94d26a')}
  /* the one shared kayak on its stand, with a booking calendar */
  r(98,108,3,10,'#474d58');r(154,108,3,10,'#474d58');r(92,103,72,6,'#f09440');r(86,104,84,3,'#f09440');r(92,108,72,1,'#cc6526');r(94,103,68,1,'#f9c486');box(r,118,102,20,4,'#34373c');box(r,122,110,13,11,'#fbf7ee');r(122,110,13,3,'#c8323b');for(let i=0;i<6;i++)r(124+(i%3)*4,115+fl(i/3)*3,2,1,'#6c7380')}});
/* R3 part 5 (21.12.2026): the Hofamstadt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Boathouse from inside: black timber, the big doors open to the river and the far bank, two rowing boats on racks, oars, nets, the smoker's corner and a workbench of things nearly repaired */
 o_boat(r,x,rnd){plankWall(r,0,0,256,96,'#5e3f28','#3e2a1f',12);r(0,0,256,7,'#3e2a1f');
  for(let k=0;k<4;k++){r(20+k*70,7,6,89,'#3e2a1f');r(20+k*70,7,1,89,'#8a6142')}for(let k=0;k<16;k++){r(26+k,22-k,3,3,'#3e2a1f');r(246-k,22-k,3,3,'#3e2a1f')}
  /* the open doors: sky, far bank, river with light on it, a jetty */
  box(r,82,14,92,82,'#2e7a3e');r(86,18,84,78,'#a8d6ff');r(86,18,84,10,'#7fb0d0');r(100,24,20,3,'#fbf7ee');r(106,22,9,2,'#fbf7ee');
  for(let i=0;i<7;i++){const h=6+(i*5)%6;r(86+i*12,46-h,12,h,['#3d6b34','#5a8a44','#2e4a2b'][i%3])}r(130,34,10,12,'#f4efe6');r(129,31,12,3,'#9a4a32');r(133,38,3,4,'#2c4ba6');
  r(86,46,84,50,'#2f5a7a');for(let i=0;i<46;i++){const y=48+fl(rnd()*44),w=3+fl((y-46)/8);r(86+fl(rnd()*(84-w)),y,w,1,i%3?'#4a7ea6':'#7fb0d0')}
  r(118,60,22,36,'#8a6142');r(118,60,1,36,'#b58a62');for(let y=63;y<96;y+=5)r(118,y,22,1,'#5e3f28');for(const px of[116,140]){r(px,56,3,12,'#3e2a1f');r(px,78,3,16,'#3e2a1f')}
  box(r,74,14,8,82,'#1d4a30');box(r,174,14,8,82,'#1d4a30');
  /* two boats on the rack to the left, one of them without a bottom */
  for(const[y,c]of[[24,'#c8323b'],[50,'#3b6fd1']] as [number,string][]){r(2,y,68,3,lit(c));r(4,y+3,64,5,c);r(9,y+8,54,3,shd(c));r(16,y+11,40,1,shd(c));r(8,y+5,30,1,'#fbf7ee');r(8,y+12,3,6,'#8a6142');r(60,y+12,3,6,'#8a6142');r(0,y+17,72,3,'#8a6142');r(0,y+17,72,1,'#b58a62')}
  r(40,56,9,4,'#1b1b22');
  /* the workbench under the boats */
  box(r,2,80,66,5,'#a0703a');r(6,85,4,11,'#5e3f28');r(60,85,4,11,'#5e3f28');r(12,74,9,6,'#474d58');r(26,76,5,4,'#c8323b');r(36,73,3,7,'#2e7a3e');r(44,77,12,3,'#9aa3ad');
  /* oars, a net and the smoker with its red corner on the right */
  for(const ox of[188,196]){r(ox,16,2,60,'#b58a62');r(ox-2,64,6,16,'#e8c088');r(ox-2,64,6,3,'#c8323b')}
  for(let k=0;k<6;k++){r(206+k*6,12,1,20-(k%3)*3,'#94d26a');r(204,14+k*3,38-k*3,1,'#94d26a')}for(const[cx,cy]of[[206,33],[222,29],[238,25]] as [number,number][])r(cx,cy,4,4,'#f09440');
  r(230,0,8,46,'#474d58');r(230,0,1,46,'#6c7380');box(r,214,46,38,46,'#474d58');box(r,219,66,28,18,'#2b2f36');r(221,74,24,8,'#8a3d16');for(let i=0;i<6;i++)r(222+i*4,72-(i%2)*3,2,9,'#f09440');glow(x,233,76,26,'rgba(240,148,64,.10)');r(222,52,22,3,'#9aa3ad');
  floorP(r,'#8a6142','#5e3f28',false,128,40,20);for(let y=BGW_FL+3,k=0;y<144;y+=8,k++)for(let i=(k%2)*20;i<256;i+=46)r(i,y,1,7,'#5e3f28');
  x.fillStyle='rgba(168,214,255,.14)';x.beginPath();x.moveTo(86,96);x.lineTo(170,96);x.lineTo(206,144);x.lineTo(50,144);x.fill();
  /* a coil of rope, a bait bucket and the puddle that has been reported */
  r(20,118,20,3,'#e8c088');r(18,121,24,3,'#cc9450');r(20,124,20,2,'#a0703a');box(r,214,112,14,14,'#6c7380');r(215,112,12,3,'#94d26a');r(98,132,34,3,'#4a7ea6');r(104,131,20,1,'#a8d6ff')},
 /* the Infinity Pool at sunset: the church tower, the roofs and the river behind an edge of water, loungers with towels in a row, a small bar, string lights */
 o_pool(r,x,rnd){bands(r,['#673c92','#bf3f85','#e8636d','#f09440','#f9c486'],0,54);r(176,34,20,20,'#faea9c');r(180,31,12,3,'#faea9c');glow(x,186,44,40,'rgba(250,234,156,.10)');
  for(const[cx,cy,w]of[[60,12,34],[120,22,26],[214,14,30]] as [number,number,number][]){r(cx,cy,w,2,'#f6a5a8');r(cx+5,cy-2,w-14,2,'#f9c2dc')}
  /* old roofs and the church right next door */
  for(let i=0;i<20;i++){const h=5+(i*7)%9;r(i*13,56-h,13,h,['#4f463e','#38215a','#5c1a24'][i%3]);if(i%2)r(i*13+4,56-h+3,2,2,'#f2c14e')}
  box(r,22,18,18,40,'#7d7267');for(let k=0;k<5;k++)r(22+k*2,16-k*3,18-k*4,3,k%2?'#2db3a6':'#177d7d');r(30,0,2,4,'#c49a22');box(r,27,26,8,8,'#f4efe6');r(30,28,1,4,'#1b1b22');r(30,31,3,1,'#1b1b22');
  /* the river, then the edge of the pool that pretends to run into it */
  r(0,55,256,9,'#2f5a7a');for(let i=0;i<26;i++)r(fl(rnd()*250),56+fl(rnd()*7),5,1,i%2?'#f09440':'#f9c486');
  r(0,64,256,32,'#177d7d');r(0,66,256,30,'#2db3a6');r(0,64,256,1,'#bdf2e6');for(let i=0;i<60;i++){const y=67+fl(rnd()*27),w=6+fl((y-64)/3);r(fl(rnd()*(256-w)),y,w,1,i%4?'#70dcc9':'#f9c486')}
  /* a no-swimming sign in the swimming pool, steps with a steel rail */
  r(104,58,2,26,'#c9ced6');box(r,95,46,20,14,'#fbf7ee');r(98,49,14,2,'#c8323b');r(98,53,10,1,'#6c7380');r(98,56,12,1,'#6c7380');
  for(const px of[150,162]){r(px,76,2,20,'#c9ced6');r(px,74,6,2,'#c9ced6')}
  /* the bar under a straw roof on the right, with bottles and two stools */
  box(r,204,60,50,36,'#8a6142');for(let i=206;i<252;i+=6)r(i,64,1,30,'#5e3f28');r(201,57,55,4,'#e8c088');r(206,24,3,34,'#b58a62');r(248,24,3,34,'#b58a62');for(let k=0;k<5;k++)r(196+k*3,24-k*3,64-k*4,4,k%2?'#cc9450':'#e8c088');
  for(let i=0;i<5;i++){r(212+i*7,48,4,9,['#52a84a','#c8323b','#3b6fd1','#f2c14e','#ee7ab4'][i]);r(213+i*7,45,2,3,'#c9ced6')}
  /* string lights from the church to the bar */
  for(let i=40;i<200;i+=10){const y=16+Math.round(Math.sin((i-40)/160*Math.PI)*12);r(i,y-1,10,1,'#38215a');r(i+4,y,3,3,(i/10)%2?'#faea9c':'#f9c486')}
  floorP(r,'#d8ccbf','#a99b8b',true,128,40,24);r(0,BGW_FL,256,3,'#fbf7ee');r(0,BGW_FL+3,256,1,'#7d7267');
  /* loungers with a towel each and nobody on them */
  for(const lx of[6,50,192]){r(lx,108,38,3,'#b58a62');r(lx+2,111,2,7,'#8a6142');r(lx+32,111,2,7,'#8a6142');for(let k=0;k<7;k++)r(lx+30+k,107-k*2,6,3,'#b58a62');r(lx+3,106,26,2,'#fbf7ee');for(let k=0;k<4;k++)r(lx+5+k*6,106,3,2,['#2db3a6','#c8323b','#3b6fd1'][lx%3])}
  r(112,120,12,4,'#ee7ab4');r(110,118,3,3,'#f9c2dc');r(128,134,16,1,'#a8d6ff')}});
/* R3 part 6 (21.12.2026): the second Hofamstadt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Old Brewery: a brick ice cellar with vaults, barrels stacked on the left, the copper kettle in the middle, river ice under straw on the right and the bell at the far end */
 o_brew(r,x,rnd){r(0,0,256,96,'#5e3f28');for(let y=0;y<96;y+=6)for(let i=-((y/6)%2)*7;i<256;i+=14)r(i,y,13,5,['#6e4632','#6e4a24','#7a4030'][fl(rnd()*3)]);
  /* two arches: darkness further in, the bell on its rope in the left one */
  for(const ax of[86,172]){r(ax,24,40,72,'#191c20');r(ax+4,18,32,6,'#191c20');r(ax+10,14,20,4,'#191c20');for(let k=0;k<9;k++){r(ax-5,26+k*8,5,7,k%2?'#a99b8b':'#7d7267');r(ax+40,26+k*8,5,7,k%2?'#7d7267':'#a99b8b')}r(ax-3,18,7,7,'#a99b8b');r(ax+36,18,7,7,'#7d7267');r(ax+4,12,8,6,'#7d7267');r(ax+28,12,8,6,'#a99b8b');r(ax+12,9,16,5,'#d8ccbf')}
  /* barrels, three below and two on top */
  const barrel=(px:number,py:number)=>{box(r,px,py,24,24,'#a0703a');r(px-1,py+4,26,16,'#a0703a');r(px+2,py+2,20,20,'#8a6142');for(let k=5;k<20;k+=5)r(px+k,py+2,1,20,'#5e3f28');r(px,py+5,24,2,'#9aa3ad');r(px,py+17,24,2,'#6c7380');r(px+9,py+10,6,5,'#3e2a1f');r(px+11,py+11,2,2,'#c49a22')};
  for(const px of[0,26,52])barrel(px,72);for(const px of[13,39])barrel(px,47);barrel(26,22);r(0,95,80,1,'#3e2a1f');
  /* the copper kettle with its chimney and the fire door */
  r(146,0,8,34,'#cc6526');r(147,0,2,34,'#f09440');for(let k=0;k<10;k++)r(144-k*2,32+k*2,12+k*4,2,'#cc6526');r(124,52,52,28,'#cc6526');r(126,52,3,28,'#f09440');r(172,52,4,28,'#8a3d16');r(122,54,56,3,'#f2c14e');for(let k=126;k<176;k+=8)r(k,55,1,1,'#806418');box(r,126,80,48,16,'#474d58');r(138,84,24,9,'#8a3d16');for(let k=0;k<6;k++)r(139+k*4,88-(k%2)*3,2,5+(k%2)*3,k%2?'#f2c14e':'#f09440');glow(x,150,88,26,'rgba(240,148,64,.10)');
  /* the bell */
  r(105,14,2,20,'#e8c088');r(100,34,12,3,'#f2c14e');r(98,37,16,9,'#c49a22');r(96,46,20,4,'#f2c14e');r(104,50,4,3,'#806418');r(100,37,2,9,'#faea9c');
  /* river ice under straw */
  for(const[px,py]of[[196,74],[220,74],[208,54],[232,56]] as [number,number][]){box(r,px,py,23,21,'#a8d6ff');r(px,py,23,4,'#bdf2e6');r(px+4,py+8,1,7,'#f4efe6');r(px+16,py+10,4,1,'#6fa0f0')}
  for(let i=0;i<26;i++)r(194+fl(rnd()*58),50+fl(rnd()*45),5,1,i%2?'#e8c088':'#cc9450');glow(x,224,72,32,'rgba(168,214,255,.08)');
  /* a lamp on a chain */
  r(63,0,1,12,'#474d58');r(59,12,9,3,'#474d58');r(61,15,5,3,'#faea9c');glow(x,63,18,24,'rgba(250,234,156,.09)');
  floorP(r,'#4f463e','#2b2f36',true,128,40,24);for(let i=0;i<30;i++)r(fl(rnd()*250),BGW_FL+3+fl(rnd()*40),6,1,i%3?'#5e544c':'#e8c088');
  /* the drain, a puddle and two caps nobody picked up */
  box(r,112,124,32,6,'#34373c');for(let k=0;k<7;k++)r(115+k*4,125,2,4,'#1b1b22');r(196,112,40,4,'#4a7ea6');r(202,111,24,1,'#a8d6ff');r(40,118,3,2,'#f2c14e');r(74,132,3,2,'#c8323b')},
 /* the Quiet Lounge: a glass pavilion on the river, linen curtains, a teal wall that says nothing at length, pale sofas, a paper lamp, a rug and a gong */
 o_lounge(r,x,rnd){bands(r,['#a8d6ff','#bdf2e6','#fbf7ee'],0,44);for(let i=0;i<22;i++){const h=5+(i*5)%8;r(i*12,46-h,12,h,['#5a8a44','#3d6b34','#7fb0d0'][i%3])}
  r(0,46,256,22,'#4a7ea6');for(let i=0;i<34;i++)r(fl(rnd()*246),48+fl(rnd()*18),7,1,i%3?'#7fb0d0':'#a8d6ff');r(0,68,256,28,'#5a8a44');for(let i=0;i<40;i++)r(fl(rnd()*254),70+fl(rnd()*24),2,1,'#94d26a');
  /* the steel frame and light on the glass */
  r(0,0,256,7,'#474d58');r(0,7,256,1,'#9aa3ad');for(let i=0;i<=256;i+=51){r(i-2,0,4,96,'#474d58');r(i-2,0,1,96,'#9aa3ad')}for(const gx of[62,164])for(let k=0;k<26;k++){r(gx+k,40-k,3,1,'#fbf7ee');r(gx+k+6,42-k,1,1,'#fbf7ee')}
  /* curtains */
  for(const px of[0,228]){r(px,7,28,89,'#fbf7ee');for(let k=4;k<28;k+=6){r(px+k,7,2,89,'#d8ccbf');r(px+k+2,7,1,89,'#f4efe6')}r(px,60,28,3,'#2db3a6')}
  /* the sign: a mouth, crossed out, and three lines of rules */
  box(r,98,14,60,24,'#177d7d');r(104,20,14,12,'#fbf7ee');r(107,25,8,2,'#1b1b22');for(let k=0;k<12;k++)r(105+k,20+k,2,1,'#c8323b');for(let k=0;k<3;k++)r(123,20+k*5,[28,22,26][k],2,'#bdf2e6');
  /* sofas left and right, cushions, a low table */
  for(const[sx,d]of[[34,1],[174,-1]] as [number,number][]){box(r,sx,72,48,16,'#d8ccbf');box(r,sx,58,48,16,'#f4efe6');r(sx+23,59,1,14,'#d8ccbf');box(r,d>0?sx-5:sx+45,66,8,24,'#d8ccbf');r(sx+3,90,4,5,'#8a6142');r(sx+41,90,4,5,'#8a6142');box(r,sx+(d>0?6:30),63,12,10,d>0?'#2db3a6':'#cdb2f0')}
  /* the gong nobody may ring */
  r(108,48,3,48,'#8a6142');r(145,48,3,48,'#8a6142');r(105,46,46,3,'#a0703a');r(118,49,1,6,'#e8c088');r(137,49,1,6,'#e8c088');x.fillStyle='#c49a22';x.beginPath();x.arc(128,66,13,0,7);x.fill();x.fillStyle='#f2c14e';x.beginPath();x.arc(127,65,10,0,7);x.fill();x.fillStyle='#c49a22';x.beginPath();x.arc(128,66,4,0,7);x.fill();
  /* paper lamps */
  for(const lx of[56,216]){r(lx,8,1,14,'#474d58');r(lx-8,22,17,13,'#faea9c');r(lx-6,20,13,17,'#faea9c');for(let k=0;k<4;k++)r(lx-8,23+k*3,17,1,'#e8c088');glow(x,lx,28,24,'rgba(250,234,156,.12)')}
  floorP(r,'#b58a62','#8a6142',false,128,40,20);
  /* a rug in quiet lilac, and slippers in a row by the door */
  r(64,108,128,24,'#9a6dcf');r(67,110,122,20,'#cdb2f0');r(74,114,108,12,'#9a6dcf');r(77,116,102,8,'#cdb2f0');for(let k=0;k<4;k++){r(12+k*11,104,4,7,['#fbf7ee','#2db3a6','#fbf7ee','#ee7ab4'][k]);r(17+k*11,104,4,7,['#fbf7ee','#2db3a6','#fbf7ee','#ee7ab4'][k])}}});

/* R3 part 8 (22.12.2026): the third Hofamstadt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Allotments: evening over the river, a hedge, three sheds (flood marks on the middle one), bean poles, a greenhouse, and beds in front with everything in rows */
 o_plots(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#f9c486'],0,44);for(const[cx,cy]of[[24,9],[118,15],[196,7]] as [number,number][]){r(cx,cy,28,4,'#fbf7ee');r(cx+6,cy-3,14,3,'#fbf7ee');r(cx,cy+4,28,1,'#d8ccbf')}
  /* the roofs of the old quarter far off and the brewery chimney */
  for(let i=0;i<14;i++){const h=5+(i*7)%9;r(i*19,46-h,17,h+4,['#6e4632','#7a4030','#5e3f28'][i%3]);r(i*19+4,48-h,2,2,'#f2c14e')}r(226,20,6,28,'#7a4030');r(226,20,6,2,'#d8ccbf');
  /* the hedge, cut with a ruler */
  r(0,46,256,50,'#2e4a2b');r(0,46,256,2,'#5a8a44');for(let i=0;i<150;i++)r(fl(rnd()*254),49+fl(rnd()*44),3,2,i%3?'#3d6b34':'#26331f');
  /* sheds: boards, a pitched roof, a door, a window */
  const shed=(px:number,w:number,c:string,seam:string,roof:string)=>{r(px,46,w,50,c);for(let k=0;k<w;k+=6)r(px+k,46,1,50,seam);r(px,46,1,50,lit(c));r(px+w-2,46,2,50,shd(c));for(let k=0;k<12;k++)r(px-5+k*(w+10)/26,45-k,(w+10)-2*k*(w+10)/26,1,roof);r(px-5,45,w+10,2,shd(roof))};
  shed(12,44,'#8a6142','#5e3f28','#97242c');box(r,18,60,16,36,'#5e3f28');r(31,78,2,2,'#f2c14e');window4(r,40,60,10,12,'#d8ccbf','#a8d6ff');
  shed(98,50,'#2e7a3e','#1d4a30','#5e3f28');box(r,126,58,16,38,'#1d4a30');r(129,77,2,2,'#f2c14e');
  /* the flood marks: one line per flood, the years as little scratches; the top one is the highest thing on the wall */
  for(const[y,w]of[[51,20],[62,14],[70,16],[79,10],[86,12]] as [number,number][]){r(101,y,w,1,'#fbf7ee');r(101+w+1,y-1,2,3,'#fbf7ee');r(101+w+4,y-1,1,3,'#fbf7ee')}r(101,52,20,2,'#4a7ea6');
  /* the greenhouse */
  r(192,54,58,42,'#bdf2e6');for(let k=0;k<10;k++)r(192+k*3,53-k,58-k*6,1,'#a8d6ff');for(let k=0;k<=58;k+=14)r(192+k-(k===56?0:0),54,2,42,'#f4efe6');r(192,72,58,2,'#f4efe6');for(let i=0;i<9;i++){r(195+i*6,82-(i*5)%9,3,14,'#5a8a44');r(195+i*6,86-(i*5)%9,2,2,'#c8323b')}for(let k=0;k<10;k++)r(200+k,66-k,2,1,'#fbf7ee');
  /* bean poles in a wigwam */
  for(const cx of[76,170])for(let k=0;k<44;k++){const d=k*.26;r(cx-d,52+k,1,1,'#b58a62');r(cx+d,52+k,1,1,'#b58a62');r(cx,52+k,1,1,'#cc9450');if(k%6===3){r(cx-d-2,52+k,4,3,'#52a84a');r(cx+d-1,54+k,4,3,'#5a8a44');r(cx-1,53+k,3,2,k%4?'#c8323b':'#94d26a')}}
  /* the beds in front, a gravel path up the middle */
  floorP(r,'#5e3f28','#3e2a1f',false);for(const[y,h]of[[99,3],[107,4],[118,5],[131,6]] as [number,number][]){r(0,y+h,256,1,'#3e2a1f');for(let i=0;i<256;i+=h*3){const c=['#52a84a','#94d26a','#2e7a3e','#5a8a44'][fl(rnd()*4)];r(i+h,y,h+1,h,c);r(i+h+1,y-1,h-1,1,lit(c));if(c==='#2e7a3e')r(i+h+1,y+h-1,h-1,1,'#e8636d')}}
  for(let y=BGW_FL;y<144;y++){const w=26+(y-BGW_FL)*1.1;r(128-w/2,y,w,1,'#a99b8b');r(128-w/2,y,1,1,'#7d7267');r(128+w/2,y,1,1,'#7d7267')}for(let i=0;i<34;i++){const y=98+fl(rnd()*44);r(120+fl(rnd()*18),y,2,1,i%2?'#d8ccbf':'#7d7267')}
  /* a watering can and the sign: rule 1 of 214 */
  box(r,60,116,14,11,'#9aa3ad');r(74,117,6,2,'#9aa3ad');r(79,114,2,4,'#9aa3ad');r(62,112,9,2,'#6c7380');r(206,104,2,18,'#8a6142');box(r,194,96,27,13,'#fbf7ee');r(197,99,12,1,'#c8323b');r(197,102,20,1,'#7d7267');r(197,105,16,1,'#7d7267')},
 /* the Gallery: a white cube in the old ironmonger's; three big pictures, a nail with a price, a plinth, the neon word, a row of tiny old drawers they kept as "texture", a polished concrete floor */
 o_gallery(r,x,rnd){r(0,0,256,96,'#fbf7ee');r(0,60,256,36,'#f4efe6');r(0,92,256,4,'#d8ccbf');
  /* the ceiling with a track of spots and their light on the wall */
  r(0,0,256,9,'#474d58');r(0,8,256,1,'#2b2f36');for(let i=14;i<256;i+=38){r(i,9,2,3,'#2b2f36');box(r,i-3,12,8,6,'#2b2f36');r(i-2,18,6,1,'#faea9c');for(let k=0;k<4;k++){x.fillStyle='rgba(250,234,156,.10)';x.beginPath();x.moveTo(i-2,19);x.lineTo(i+4,19);x.lineTo(i+10+k*3,70);x.lineTo(i-8-k*3,70);x.fill()}}
  /* picture one: a red square that is worried about something */
  box(r,12,26,50,44,'#1b1b22');r(15,29,44,38,'#f2c14e');r(24,34,24,24,'#c8323b');r(26,36,20,20,'#e8636d');r(18,61,30,3,'#806418');r(66,64,8,5,'#d8ccbf');r(76,65,3,3,'#c8323b');
  /* picture two: blue, all of it */
  box(r,88,22,34,54,'#1b1b22');r(91,25,28,48,'#2c4ba6');r(91,25,28,14,'#3b6fd1');for(let k=0;k<6;k++)r(93+k*4,46+(k%3)*3,6,2,'#a8d6ff');r(125,70,8,5,'#d8ccbf');r(135,71,3,3,'#c8323b');
  /* the nail and its price */
  r(150,40,2,2,'#474d58');r(151,42,1,2,'#a99b8b');r(146,58,11,6,'#d8ccbf');r(148,60,7,1,'#474d58');
  /* the neon word */
  for(const[px,w]of[[166,10],[180,16],[200,8]] as [number,number][]){r(px,28,w,2,'#ee7ab4');r(px,28,2,12,'#ee7ab4');r(px+w-2,28,2,12,'#bf3f85');r(px,38,w,2,'#ee7ab4');r(px+1,29,w-2,1,'#f9c2dc')}glow(x,188,34,30,'rgba(238,122,180,.10)');r(212,34,8,1,'#474d58');
  /* the ironmonger's drawers, kept as texture */
  box(r,216,40,40,56,'#8a6142');for(let y=43;y<94;y+=9)for(let i=219;i<254;i+=9){box(r,i,y,8,8,'#a0703a');r(i+3,y+3,2,2,'#f2c14e')}
  /* a plinth with a bolt on a cushion under glass */
  box(r,168,66,24,30,'#fbf7ee');r(168,66,24,2,'#d8ccbf');r(172,61,16,5,'#673c92');r(178,55,4,6,'#9aa3ad');r(176,53,8,3,'#c9ced6');r(170,48,1,18,'#a8d6ff');r(189,48,1,18,'#a8d6ff');r(170,48,20,1,'#a8d6ff');
  floorP(r,'#a99b8b','#7d7267',true,128,40,40);for(const px of[30,104,180])for(let k=0;k<14;k++)r(px-k/2,100+k*2,14+k,1,'#d8ccbf');
  /* the bench nobody is sure about, and a red rope on two brass posts */
  box(r,82,118,72,8,'#2b2f36');r(88,126,4,9,'#474d58');r(144,126,4,9,'#474d58');for(const px of[14,58]){r(px,104,3,20,'#c49a22');r(px-1,102,5,3,'#f2c14e');r(px-3,123,9,2,'#806418')}for(let k=0;k<42;k++)r(17+k,108+Math.round(6*Math.sin(k/41*Math.PI)),1,2,'#c8323b')}});

/* R3 part 9 (22.12.2026): the fourth Hofamstadt grounds against the beaten faction */
Object.assign(BGW,{
 /* the Pump House: a brick engine hall with the river outside the arched windows, the plastered wall of flood marks, a green engine with a flywheel, pipes, sandbags and a floor that is no longer dry */
 o_pump(r,x,rnd){r(0,0,256,96,'#97242c');for(let y=0;y<96;y+=6){r(0,y,256,1,'#5c1a24');for(let i=(y/6%2)*7;i<256;i+=14)r(i,y,1,6,'#5c1a24')}for(let i=0;i<46;i++)r(fl(rnd()*18)*14+1,fl(rnd()*16)*6+1,12,4,i%2?'#a83a34':'#7a2028');
  /* iron roof beams and two lamps */
  r(0,0,256,7,'#474d58');r(0,6,256,1,'#2b2f36');for(let i=8;i<256;i+=24)r(i,2,2,2,'#9aa3ad');for(const px of[88,200]){r(px,7,1,9,'#2b2f36');r(px-6,16,13,3,'#2e7a3e');r(px-3,19,7,2,'#faea9c');glow(x,px,22,26,'rgba(250,234,156,.13)')}
  /* arched windows: the river stands higher than it should */
  for(const px of[8,206]){for(let k=0;k<8;k++)r(px+7-k,18+k,28+2*k,1,'#d8ccbf');r(px,26,42,44,'#d8ccbf');for(let k=0;k<6;k++)r(px+9-k,21+k,24+2*k,1,'#7fb0d0');r(px+4,27,34,40,'#7fb0d0');r(px+4,34,34,3,'#fbf7ee');r(px+4,44,34,23,'#2f5a7a');for(let k=0;k<7;k++)r(px+5+(k*11)%28,46+k*3,7,1,'#7fb0d0');r(px+20,21,2,46,'#d8ccbf');r(px+4,42,34,2,'#d8ccbf');r(px-2,70,46,3,'#a99b8b')}
  /* the wall of flood marks: a plastered strip, one line per flood, the years as scratches; the top one is wet and has no year */
  r(58,7,46,89,'#d8ccbf');r(58,7,2,89,'#f4efe6');r(102,7,2,89,'#a99b8b');for(const[y,w]of[[30,30],[41,18],[50,26],[58,14],[65,22],[73,16],[80,24],[88,12]] as [number,number][]){r(61,y,w,1,'#2c4ba6');r(61+w+2,y-2,1,4,'#7d7267');r(61+w+4,y-2,2,4,'#7d7267');r(61+w+7,y-2,1,4,'#7d7267')}
  r(58,7,46,9,'#4a7ea6');r(58,15,46,2,'#2f5a7a');for(let i=0;i<9;i++)r(60+i*5,17,2,2+(i*5)%9,'#4a7ea6');
  /* the engine: green, oiled, with a red flywheel and a brass gauge */
  box(r,120,56,62,36,'#2e7a3e');box(r,126,44,30,12,'#2e7a3e');r(116,90,72,6,'#474d58');for(let k=0;k<5;k++)r(124+k*7,62,4,18,'#1d4a30');r(124,84,54,2,'#52a84a');
  x.fillStyle='#97242c';x.beginPath();x.arc(178,58,21,0,7);x.fill();x.fillStyle='#c8323b';x.beginPath();x.arc(177,57,19,0,7);x.fill();x.fillStyle='#5c1a24';x.beginPath();x.arc(178,58,14,0,7);x.fill();r(176,40,4,36,'#c8323b');r(160,56,36,4,'#c8323b');r(173,53,10,10,'#c49a22');r(175,55,5,5,'#f2c14e');
  box(r,132,34,12,11,'#c49a22');r(134,36,8,7,'#fbf7ee');r(138,37,1,4,'#c8323b');
  /* pipes to the river, with a red valve */
  r(104,70,18,7,'#6c7380');r(104,70,18,2,'#9aa3ad');r(196,76,60,8,'#6c7380');r(196,76,60,2,'#9aa3ad');r(214,73,4,14,'#474d58');r(238,73,4,14,'#474d58');r(225,66,2,10,'#474d58');r(219,63,14,4,'#c8323b');
  floorP(r,'#6c7380','#474d58',true,128,40,24);
  /* puddles with the lamps in them, and the sandbags along the wall */
  for(const[px,y,w]of[[20,112,84],[118,124,104],[60,136,62]] as [number,number,number][]){r(px+6,y-1,w-12,1,'#4a7ea6');r(px,y,w,4,'#4a7ea6');r(px+5,y+4,w-14,2,'#2f5a7a');r(px+12,y+1,w/3,1,'#a8d6ff')}r(82,113,9,1,'#faea9c');r(190,125,9,1,'#faea9c');
  for(const[px,y]of[[6,92],[24,92],[42,92],[14,84],[33,84],[24,76]] as [number,number][]){box(r,px,y,18,8,'#cc9450');r(px+2,y+1,13,1,'#e8c088');r(px+15,y+2,2,4,'#8a6142')}},
 /* the Penthouse: evening through a glass front, the old roofs and a church below, a white sofa nobody may sit on, the hob on its island and the wall that says WELCOME HOME */
 o_pent(r,x,rnd){bands(r,['#38215a','#673c92','#bf3f85','#e8636d','#f09440','#f9c486'],0,72);for(let i=0;i<18;i++)r(fl(rnd()*170),10+fl(rnd()*18),1,1,'#fbf7ee');r(140,44,14,10,'#faea9c');r(138,46,18,6,'#faea9c');glow(x,147,49,34,'rgba(250,234,156,.20)');
  /* the quarter below: roofs, chimneys, a small church */
  for(let i=0;i<11;i++){const h=10+(i*7)%13,px=i*17-4;for(let k=0;k<6;k++)r(px+6-k,76-h-6+k,5+2*k,1,['#5c1a24','#6e4632','#5e3f28'][i%3]);r(px,76-h,17,h+20,['#6e4632','#5e3f28','#6e4a24'][i%3]);for(let k=0;k<3;k++)if((i+k)%2)r(px+3+k*5,80-h,2,3,'#f2c14e');if(i%3===0)r(px+12,66-h,3,8,'#3e2a1f')}
  r(60,44,8,40,'#7d7267');for(let k=0;k<12;k++)r(64-k/3,32+k,k*2/3+1,1,'#177d7d');r(62,50,3,4,'#f2c14e');
  /* the glass front: thin steel, a reflection or two */
  for(const i of[0,44,88,132])r(i,8,2,88,'#c9ced6');r(0,84,176,2,'#c9ced6');r(0,8,176,2,'#9aa3ad');for(const px of[12,60,108])for(let k=0;k<26;k++){x.fillStyle='rgba(255,255,255,.12)';x.fillRect(px+22-k*.6,14+k*2,5,2)}
  r(0,86,176,10,'#d8ccbf');
  /* the ceiling with a strip of light */
  r(0,0,256,8,'#fbf7ee');r(0,7,256,1,'#d8ccbf');r(10,3,150,2,'#70dcc9');
  /* the smart wall: a big screen with a smile, forty switches, a camera */
  r(176,8,80,88,'#fbf7ee');r(176,8,2,88,'#d8ccbf');box(r,186,18,62,34,'#2b2f36');r(189,21,56,28,'#1b2550');glow(x,217,35,40,'rgba(112,220,201,.14)');
  r(201,26,5,6,'#70dcc9');r(228,26,5,6,'#70dcc9');r(203,38,28,2,'#70dcc9');r(201,36,2,2,'#70dcc9');r(231,36,2,2,'#70dcc9');r(196,44,8,1,'#fbf7ee');r(206,44,12,1,'#fbf7ee');r(221,44,16,1,'#fbf7ee');
  for(let i=0;i<40;i++){const px=188+(i%10)*6,y=58+fl(i/10)*6;r(px,y,4,4,'#d8ccbf');r(px+1,y+1,2,2,i%7===3?'#c8323b':i%3?'#94d26a':'#a99b8b')}r(215,12,5,3,'#474d58');r(217,13,1,1,'#c8323b');
  /* a kitchen island, the rings already on, and a bowl of plastic lemons */
  box(r,190,84,66,14,'#d8ccbf');r(186,82,70,3,'#2b2f36');for(const px of[194,212])r(px,82,11,1,'#c8323b');r(236,78,14,4,'#2db3a6');for(let k=0;k<3;k++)r(238+k*4,75,3,3,'#f2c14e');
  floorP(r,'#d8ccbf','#a99b8b',false,128,40,34);
  /* the white sofa with its ribbon, on a teal rug */
  r(16,110,124,20,'#177d7d');r(19,112,118,16,'#2db3a6');for(let i=24;i<134;i+=14)r(i,119,7,2,'#70dcc9');
  box(r,34,80,84,20,'#fbf7ee');box(r,28,88,12,24,'#f4efe6');box(r,112,88,12,24,'#f4efe6');box(r,40,96,72,14,'#f4efe6');r(75,97,1,13,'#d8ccbf');r(40,109,72,2,'#a99b8b');r(32,112,4,3,'#474d58');r(116,112,4,3,'#474d58');
  r(28,99,96,3,'#c8323b');r(70,95,12,10,'#c8323b');r(73,98,6,4,'#fbf7ee')}});
/* ---------------- Berggalgen (R4, 22.12.2026) ---------------- */
Object.assign(BGW,{
 /* the Campus Hill Stop: the concrete university on its hill, dorm towers with towels on the left, the labs' green smoke on the right,
    the notice board with its tear-off strips, the owl's empty plinth, the bus shelter; a slab forecourt with a hopscotch of formulas */
 b_campus(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#bdf2e6'],0,56);for(const[cx,cy]of[[70,8],[196,5]] as [number,number][]){r(cx,cy,30,5,'#fbf7ee');r(cx+7,cy-4,15,4,'#fbf7ee');r(cx,cy+4,30,1,'#c9ced6')}
  /* the hill */
  for(let i=0;i<256;i++){const h=fl(18*Math.sin((i+10)/88));r(i,50-h,1,50+h,'#5a8a44')}speckle(r,rnd,0,52,256,44,['#3d6b34','#94d26a'],120);
  /* dorm towers: a balcony for every colour of towel */
  for(const[tx,ty]of[[4,18],[34,26]] as [number,number][]){box(r,tx,ty,26,78-ty,'#d8ccbf');r(tx,ty,26,3,'#fbf7ee');for(let y=ty+6;y<72;y+=9)for(let k=0;k<3;k++){r(tx+3+k*8,y,5,4,rnd()<.35?'#f2c14e':'#2c4ba6');r(tx+2+k*8,y+4,7,2,['#c8323b','#2db3a6','#ee7ab4','#f09440','#6fa0f0'][fl(rnd()*5)])}}
  /* a lab on the right with a chimney and a cheerful green cloud */
  box(r,216,38,40,40,'#f4efe6');r(216,38,40,3,'#c9ced6');for(const y of[46,56,66]){r(220,y,36,5,'#177d7d');r(220,y,36,1,'#2db3a6')}box(r,222,18,7,20,'#9aa3ad');r(222,18,7,3,'#c8323b');for(const[sx,sy,w]of[[224,12,8],[229,7,11],[237,3,13]] as number[][]){r(sx,sy,w,5,'#94d26a');r(sx+2,sy-2,w-4,2,'#d2efa6')}
  /* the main building: raw concrete, ribbon windows, a tilted lecture hall on top, wide steps, a banner */
  box(r,74,34,132,56,'#9aa3ad');r(74,34,132,3,'#c9ced6');box(r,92,18,58,17,'#c9ced6');r(96,24,50,5,'#2b2f36');for(let i=100;i<146;i+=9)r(i,24,1,5,'#c9ced6');r(92,33,58,2,'#474d58');
  for(const y of[42,54,66]){r(78,y,124,7,'#2f5a7a');r(78,y,124,1,'#1f3a52');for(let i=78;i<202;i+=10){r(i,y,1,7,'#c9ced6');if(rnd()<.3)r(i+2,y+2,7,4,'#faea9c')}}
  for(let i=80;i<200;i+=17)r(i,38+fl(rnd()*3),1,16+fl(rnd()*30),'#7d7267');
  r(126,72,36,18,'#2b2f36');r(129,74,14,16,'#4a7ea6');r(145,74,14,16,'#4a7ea6');r(131,76,3,5,'#a8d6ff');r(147,76,3,5,'#a8d6ff');
  r(84,46,30,24,'#97242c');r(84,46,30,2,'#c8323b');r(88,52,22,2,'#fbf7ee');r(88,57,16,2,'#fbf7ee');r(88,62,19,2,'#fbf7ee');
  for(let k=0;k<3;k++){r(116-k*6,88+k*3,56+k*12,3,k%2?'#c9ced6':'#d8ccbf');r(116-k*6,90+k*3,56+k*12,1,'#7d7267')}
  /* the forecourt: concrete slabs, weeds in the joints, somebody's formula in chalk */
  floorP(r,'#a99b8b','#7d7267',true,128,30,30);speckle(r,rnd,0,BGW_FL+2,256,46,['#d8ccbf','#7d7267'],90);for(let i=0;i<16;i++){const wx=fl(rnd()*250),wy=BGW_FL+[3,8,14,22,32][i%5];r(wx,wy-2,1,2,'#52a84a');r(wx+2,wy-3,1,3,'#3d6b34')}
  for(const[cx,cy,w]of[[104,124,8],[116,122,3],[116,127,7],[128,125,6],[139,122,2],[139,122,9],[139,128,9],[153,125,5]] as number[][])r(cx,cy,w,1,'#fbf7ee');r(108,120,1,8,'#fbf7ee');r(131,122,1,7,'#fbf7ee');
  /* the notice board: rooms wanted, rooms wanted, one room offered */
  box(r,10,60,58,34,'#5e3f28');r(13,63,52,28,'#cc9450');r(14,94,4,14,'#3e2a1f');r(60,94,4,14,'#3e2a1f');r(8,57,62,4,'#8a6142');
  for(const[nx,ny,c]of[[15,65,'#fbf7ee'],[28,64,'#faea9c'],[41,66,'#fbf7ee'],[53,64,'#a8d6ff'],[21,79,'#f9c2dc'],[46,79,'#fbf7ee']] as [number,number,string][]){r(nx,ny,10,8,c);r(nx+2,ny+2,6,1,'#474d58');r(nx+2,ny+4,4,1,'#474d58');for(let k=0;k<5;k++)if(rnd()<.7)r(nx+k*2,ny+8,1,3,c);r(nx+4,ny-1,2,2,'#c8323b')}
  /* the owl's plinth without its owl, two footprints left in the bronze */
  box(r,196,78,30,28,'#d8ccbf');box(r,192,74,38,5,'#f4efe6');box(r,192,104,38,5,'#a99b8b');r(203,86,16,8,'#c49a22');r(205,88,12,1,'#806418');r(205,91,9,1,'#806418');r(204,73,5,1,'#177d7d');r(213,73,5,1,'#177d7d');
  /* bicycles on the rack */
  for(const bx of[234,246]){r(bx,96,9,1,'#34373c');r(bx-1,97,1,8,'#34373c');r(bx+9,97,1,8,'#34373c');r(bx,105,9,1,'#34373c');r(bx+4,90,1,11,bx<240?'#c8323b':'#2db3a6');r(bx+2,89,6,1,'#1b1b22')}}});
/* R4 part 2 (22.12.2026): the two Berggalgen faction areas */
Object.assign(BGW,{
 /* the shared kitchen in the student dorm: the fridge with its row of padlocks, the washing-up rota, a sink that lost the fight, a window onto the next tower */
 b_kitchen(r,x,rnd){r(0,0,256,96,'#f0c080');r(0,0,256,4,'#cc9450');speckle(r,rnd,0,6,256,46,['#e8c088','#f4d8a0'],50);
  /* tiles behind the worktop, some of them replaced by whatever was there */
  r(74,46,182,50,'#f4efe6');for(let y=46;y<96;y+=9)r(74,y,182,1,'#d8ccbf');for(let i=74;i<256;i+=11)r(i,46,1,50,'#d8ccbf');for(const[i,y,c]of[[107,55,'#2db3a6'],[151,64,'#f6a5a8'],[206,55,'#faea9c'],[239,64,'#2db3a6']] as [number,number,string][])r(i+1,y+1,10,8,c);
  /* the window: the next dorm tower at dusk, a towel on every rail */
  box(r,184,8,54,34,'#fbf7ee');bands(r,['#9a6dcf','#ee7ab4','#f9c486'],11,39);r(0,11,187,28,'#f0c080');r(235,11,21,28,'#f0c080');r(184,8,3,34,'#fbf7ee');r(235,8,3,34,'#d8ccbf');speckle(r,rnd,74,12,106,26,['#e8c088','#f4d8a0'],22);
  r(196,15,30,24,'#6c7380');for(let y=18;y<38;y+=7)for(let k=0;k<4;k++){r(198+k*7,y,5,4,rnd()<.6?'#faea9c':'#2c4ba6');r(198+k*7,y+4,5,1,['#c8323b','#2db3a6','#f2c14e'][(k+y)%3])}r(210,11,2,28,'#fbf7ee');r(182,41,58,3,'#fbf7ee');plant(r,222,30);
  /* the fridge: eleven padlocks, magnets, a note on top of a note */
  box(r,14,10,50,84,'#fbf7ee',2);r(14,38,50,2,'#9aa3ad');r(58,18,3,14,'#6c7380');r(58,46,3,24,'#6c7380');r(16,94,6,3,'#2b2f36');r(56,94,6,3,'#2b2f36');
  for(let i=0;i<11;i++){const px=18+(i%4)*9,py=48+fl(i/4)*13;r(px+1,py,4,3,'#6c7380');r(px+2,py+1,2,2,'#fbf7ee');box(r,px,py+3,6,6,i%3?'#c49a22':'#c8323b')}
  box(r,20,14,15,12,'#faea9c');r(22,17,10,1,'#c8323b');r(22,20,8,1,'#c8323b');r(22,23,10,1,'#c8323b');box(r,38,18,13,14,'#a8d6ff');r(40,21,8,1,'#2c4ba6');r(40,24,6,1,'#2c4ba6');for(const[mx,my,c]of[[27,13,'#2e7a3e'],[44,17,'#ee7ab4'],[24,31,'#f09440'],[50,34,'#2db3a6']] as [number,number,string][])r(mx,my,3,3,c);
  r(20,97,36,2,'#94d26a');r(26,99,20,1,'#94d26a');
  /* the washing-up rota: every box is somebody else's */
  box(r,80,8,46,32,'#cc9450');r(83,11,40,26,'#fbf7ee');for(let k=0;k<6;k++)r(83,14+k*4,40,1,'#9aa3ad');for(let k=0;k<5;k++)r(90+k*7,11,1,26,'#9aa3ad');for(const[c,l]of[[0,1],[1,3],[2,0],[3,4],[4,2]] as [number,number][]){r(92+c*7,16+l*4,4,1,'#c8323b');r(93+c*7,15+l*4,2,3,'#c8323b')}r(101,5,5,4,'#c8323b');
  /* a bulb on its wire; the shade has been borrowed */
  r(152,0,1,16,'#1b1b22');r(150,16,5,3,'#474d58');box(r,149,19,7,7,'#faea9c');glow(x,152,23,40,'rgba(250,234,156,.10)');
  /* worktop, cupboards, cooker */
  box(r,74,74,182,22,'#b58a62');r(72,70,184,5,'#6c7380');r(72,70,184,1,'#c9ced6');for(let i=80;i<250;i+=29){box(r,i,78,25,16,'#cc9450');r(i+20,84,2,5,'#5e3f28')}
  box(r,80,70,34,26,'#c9ced6');r(84,80,26,12,'#2b2f36');r(86,82,22,3,'#f09440');for(let k=0;k<4;k++)r(84+k*7,76,3,2,'#2b2f36');box(r,84,58,24,12,'#474d58');r(81,60,3,3,'#2b2f36');r(108,60,3,3,'#2b2f36');r(88,55,16,3,'#94d26a');r(92,52,7,3,'#94d26a');for(const[sx,sy]of[[90,44],[96,38],[101,46]] as [number,number][])r(sx,sy,2,5,'#d2efa6');
  /* the sink: a tower of plates that has started to lean */
  r(150,62,2,8,'#9aa3ad');r(150,60,10,2,'#9aa3ad');for(let k=0;k<13;k++){const w=26-(k*5)%9;r(162+(k*3)%5+fl(k/3),67-k*3,w,2,['#fbf7ee','#a8d6ff','#fbf7ee','#f9c2dc','#d8ccbf'][k%5]);r(162+(k*3)%5+fl(k/3),69-k*3,w,1,'#7d7267')}r(198,58,9,12,'#c8323b');r(207,61,3,5,'#c8323b');r(200,55,1,5,'#c9ced6');r(203,53,1,6,'#c9ced6');
  box(r,214,60,16,10,'#2db3a6');r(236,56,7,14,'#2e7a3e');r(238,51,3,5,'#2e7a3e');r(245,58,6,12,'#8a6142');r(247,54,2,4,'#8a6142');
  /* lino with a pattern from 1974, a crate of bottles, a wok that sleeps on the floor */
  checkerP(r,'#cc9450','#b58a62');speckle(r,rnd,0,BGW_FL+2,256,45,['#a0703a','#e8c088'],60);
  box(r,4,118,38,18,'#c8323b');for(let k=0;k<5;k++){r(7+k*7,110,4,9,'#2e7a3e');r(8+k*7,107,2,3,'#2e7a3e')}for(let k=0;k<4;k++)r(9+k*8,123,5,8,'#5c1a24');
  r(212,128,34,4,'#474d58');r(216,132,26,4,'#34373c');r(222,136,14,2,'#2b2f36');r(246,128,9,2,'#8a6142');r(219,126,20,2,'#94d26a')},
 /* practical lab 0.12: strip lights, a fume hood with something cheerful in it, benches full of glass, the minus-eighty freezer, a very clean floor */
 b_lab(r,x,rnd){r(0,0,256,96,'#c9ced6');r(0,56,256,40,'#9aa3ad');r(0,55,256,2,'#6c7380');r(0,0,256,7,'#6c7380');for(const i of[18,104,190]){box(r,i,5,50,4,'#fbf7ee');glow(x,i+25,9,26,'rgba(251,247,238,.12)')}
  /* pipes under the ceiling */
  r(0,14,256,3,'#7d7267');r(0,14,256,1,'#a99b8b');r(0,20,256,2,'#2db3a6');for(let i=12;i<256;i+=48){r(i,12,4,12,'#474d58')}r(150,20,2,26,'#2db3a6');
  /* the fume hood: sash half down, green light, one flask that boils without being asked */
  box(r,8,28,72,66,'#fbf7ee',2);r(13,34,62,34,'#0e4650');r(13,34,62,12,'#177d7d');for(let i=17;i<75;i+=12)r(i,34,1,12,'#2db3a6');r(11,45,66,3,'#c9ced6');r(24,31,30,2,'#c8323b');
  r(20,56,10,12,'#94d26a');r(23,49,4,7,'#a8d6ff');r(22,48,6,1,'#fbf7ee');for(const[bx,by]of[[21,46],[26,42],[23,38]] as [number,number][])r(bx,by,3,3,'#d2efa6');r(38,59,14,9,'#ee7ab4');r(43,52,4,7,'#a8d6ff');r(58,50,2,18,'#9aa3ad');r(54,52,10,2,'#9aa3ad');r(60,56,7,8,'#f2c14e');glow(x,42,58,30,'rgba(148,210,106,.10)');
  box(r,12,72,30,20,'#c9ced6');box(r,46,72,30,20,'#c9ced6');r(37,80,2,5,'#474d58');r(49,80,2,5,'#474d58');r(52,75,18,5,'#f2c14e');r(54,77,14,1,'#1b1b22');
  /* rules on the wall: nine of them, the last one added by hand */
  box(r,90,28,30,26,'#fbf7ee');r(92,30,26,4,'#3b6fd1');for(let k=0;k<5;k++)r(93,37+k*3,20-(k*7)%9,1,k===4?'#c8323b':'#6c7380');clockW(r,136,38);
  box(r,160,28,28,18,'#2e7a3e');r(166,32,4,10,'#fbf7ee');r(163,35,10,4,'#fbf7ee');r(177,33,7,3,'#fbf7ee');r(177,38,7,3,'#a8d6ff');
  /* the bench: rack of test tubes, microscope, a maze for the rat with a small desk inside */
  box(r,88,74,98,22,'#fbf7ee');r(86,70,102,5,'#2b2f36');r(86,70,102,1,'#6c7380');for(let i=93;i<180;i+=31){box(r,i,78,27,15,'#c9ced6');r(i+11,81,6,2,'#474d58')}
  box(r,92,62,28,8,'#b58a62');for(let k=0;k<6;k++){r(94+k*4,55,3,12,'#a8d6ff');r(94+k*4,60,3,7,['#94d26a','#f2c14e','#ee7ab4','#2db3a6','#c8323b','#9a6dcf'][k])}
  r(130,67,14,3,'#2b2f36');r(141,52,3,16,'#474d58');r(133,50,5,11,'#474d58');r(134,46,3,4,'#1b1b22');r(136,53,8,3,'#474d58');r(131,62,9,2,'#9aa3ad');
  box(r,152,58,32,12,'#cc9450');for(const[mx,my,w,h]of[[158,58,1,8],[164,62,1,8],[170,58,1,8],[176,62,1,8]] as number[][])r(mx,my,w,h,'#5e3f28');r(166,60,4,3,'#c8323b');
  /* the minus-eighty freezer: display, frost, a chain somebody trusted more than the lock */
  box(r,198,24,50,72,'#fbf7ee',2);r(204,30,38,13,'#1b2550');for(const[dx,w]of[[208,5],[216,6],[225,6]] as [number,number][])r(dx,35,w,3,dx===208?'#c8323b':'#6fa0f0');r(235,33,3,3,'#c8323b');r(198,48,50,2,'#9aa3ad');r(241,56,3,24,'#474d58');
  for(let i=198;i<246;i+=4)r(i,50,3,2+fl(rnd()*7),'#bdf2e6');for(let i=198;i<248;i+=6){r(i,70,4,2,'#6c7380');r(i+4,71,2,1,'#474d58')}box(r,218,68,9,9,'#c49a22');box(r,204,80,24,10,'#faea9c');r(206,83,18,1,'#c8323b');r(206,86,13,1,'#c8323b');
  floorP(r,'#c9ced6','#9aa3ad',true,128,30,32);for(let i=0;i<20;i++)r(fl(rnd()*250),BGW_FL+4+fl(rnd()*40),5,1,'#fbf7ee');
  /* cold air along the floor, a yellow line, small wet paw prints that lead out */
  r(0,110,256,2,'#f2c14e');for(const[fx,fy,w]of[[186,97,60],[196,100,48],[206,103,30]] as number[][])r(fx,fy,w,2,'#bdf2e6');for(let k=0;k<9;k++){r(110-k*13,122+(k%2)*5,3,2,'#6c7380');r(109-k*13,120+(k%2)*5,1,1,'#6c7380');r(112-k*13,120+(k%2)*5,1,1,'#6c7380')}
  box(r,206,120,26,16,'#f2c14e');r(209,124,20,2,'#1b1b22');r(209,129,12,2,'#1b1b22');r(214,117,10,3,'#c49a22')}});
/* R4 part 3 (22.12.2026): the two Berggalgen faction second areas */
Object.assign(BGW,{
 /* Lecture Hall 3 seen from the lectern: seven rows of folding seats going up into the dark, sleeping bags across them, banners nobody has agreed on, one socket with everything in it */
 b_lecture(r,x,rnd){r(0,0,256,96,'#7d7267');r(0,0,256,20,'#4f463e');for(let i=0;i<256;i+=16)r(i,0,1,20,'#2b2f36');for(const lx of[22,100,178]){box(r,lx,3,54,4,'#faea9c');glow(x,lx+27,7,26,'rgba(250,234,156,.10)')}
  /* doors at the top, the projection box between them */
  for(const dx of[12,222]){box(r,dx,14,22,18,'#5e3f28');r(dx+10,16,1,16,'#3e2a1f');box(r,dx+4,9,14,5,'#2e7a3e');r(dx+8,11,6,1,'#fbf7ee')}
  box(r,108,12,40,12,'#2b2f36');r(118,15,8,6,'#a8d6ff');r(131,15,8,6,'#a8d6ff');
  /* the rows, each one wider and lower than the last; an aisle up the middle */
  for(let k=0;k<6;k++){const y=27+k*11,w=10+k*2,h=8+(k>>1);r(0,y+h-2,256,6,k%2?'#5e3f28':'#4f463e');r(0,y+h-2,256,1,'#8a6142');
   for(let s=-1;s<=1;s+=2)for(let i=0;i<14;i++){const sx=s>0?142+k*2+i*(w+2):114-k*2-w-i*(w+2);if(sx>256||sx<-w)continue;const up=rnd()<.7;box(r,sx,y,w,up?h-1:h-4,up?'#cc9450':'#a0703a');r(sx+(w>>1)-1,y+2,2,1,'#5e3f28')}}
  for(let k=0;k<7;k++)r(118-k*2,28+k*10,20+k*4,9,k%2?'#a99b8b':'#8e8378');
  /* sleeping bags over the seats, somebody's head, a laundry line from row to row */
  for(const[sx,sy,w,c]of[[20,40,34,'#3b6fd1'],[176,39,32,'#c8323b'],[60,61,36,'#2db3a6'],[196,62,40,'#9a6dcf'],[8,83,42,'#f09440'],[158,84,40,'#3b6fd1']] as [number,number,number,string][]){box(r,sx,sy,w,8,c);r(sx+3,sy+3,w-6,1,shd(c));r(sx-5,sy+1,6,6,'#e8b48c');r(sx-6,sy,7,2,'#5e3f28')}
  /* two banners: one long and crossed out twice, one that only got as far as the first word */
  box(r,34,20,78,17,'#fbf7ee');for(let i=0;i<9;i++)r(39+i*8,24,5,8,i%4===3?'#fbf7ee':'#c8323b');r(38,27,34,1,'#1b1b22');r(38,30,34,1,'#1b1b22');r(33,16,1,8,'#c9ced6');r(112,16,1,8,'#c9ced6');
  box(r,158,22,58,14,'#faea9c');for(let i=0;i<3;i++)r(163+i*8,25,5,7,'#1b1b22');r(187,31,4,1,'#1b1b22');
  floorP(r,'#b58a62','#8a6142',false);for(let k=-9;k<=9;k++)for(let y=BGW_FL+1;y<144;y++){const X=Math.round(128+k*24*(y-40)/104);if(X>=0&&X<256)r(X,y,1,1,'#8a6142')}speckle(r,rnd,0,BGW_FL+3,256,44,['#a0703a','#cc9450'],50,4,1);
  /* the one socket and everything that hangs on it, handouts on the floor, a crate of mate bottles */
  box(r,6,99,8,8,'#fbf7ee');r(8,102,1,2,'#1b1b22');r(11,102,1,2,'#1b1b22');for(const[cx,cy,w]of[[13,105,30],[42,109,34],[75,113,22]] as number[][])r(cx,cy,w,1,'#1b1b22');for(const[px,py]of[[36,104],[66,108],[92,112]] as [number,number][]){box(r,px,py,16,5,'#fbf7ee');for(let i=0;i<3;i++)r(px+3+i*4,py+2,2,1,'#1b1b22')}
  for(const[hx,hy]of[[120,126],[146,134],[178,124],[60,132],[102,136]] as [number,number][]){r(hx,hy,12,5,'#fbf7ee');r(hx+2,hy+1,7,1,'#9aa3ad');r(hx+2,hy+3,5,1,'#9aa3ad')}
  box(r,212,112,34,18,'#c49a22');for(let i=0;i<5;i++){r(215+i*6,104,4,9,'#8a3d16');r(216+i*6,101,2,3,'#8a3d16');r(215+i*6,107,4,2,'#faea9c')}r(216,119,24,2,'#806418')},
 /* the Glasshouse: white iron ribs and panes with the hill behind, ferns and palms in raised beds, a purple grow lamp, brass labels, mist over the tiles */
 b_glass(r,x,rnd){bands(r,['#7fb0d0','#a8d6ff','#bdf2e6'],0,70);r(0,52,256,44,'#5a8a44');for(let i=0;i<9;i++)r(i*30-6,48+(i*7)%6,26,10,'#3d6b34');box(r,30,32,26,24,'#f4efe6');for(let y=37;y<54;y+=6)r(33,y,20,3,'#2db3a6');
  /* the roof: two slopes that meet in the middle, then the panes of the back wall */
  for(let k=0;k<=8;k++){const bx=k*32;for(let y=0;y<26;y++){const X=Math.round(128+(bx-128)*(.55+y/26*.45));r(X,y,2,1,'#fbf7ee')}r(bx-1,26,3,64,'#fbf7ee');r(bx+1,26,1,64,'#c9ced6')}
  for(const y of[0,12,25,46,68])r(0,y,256,2,y===25?'#f4efe6':'#fbf7ee');r(0,27,256,1,'#c9ced6');for(let i=6;i<250;i+=32){r(i,30,2,10,'#fbf7ee');r(i+3,30,1,6,'#fbf7ee')}
  /* the palms and the ferns behind */
  const palm=(px:number,top:number,c:string)=>{for(let y=top;y<92;y+=4){r(px,y,5,3,'#8a6142');r(px,y+3,5,1,'#5e3f28')}for(const[dx,dy]of[[-1,.5],[1,.5],[-1,.1],[1,.1],[-.6,-.5],[.6,-.5]] as [number,number][])for(let t=0;t<20;t++){const X=Math.round(px+2+dx*t),Y=Math.round(top+dy*t+t*t/42);r(X,Y,2,3,c);if(t%3===0)r(X,Y+3,1,3,shd(c))}};
  palm(66,24,'#2e7a3e');palm(228,18,'#2e7a3e');palm(112,40,'#52a84a');
  const fern=(fx:number,fy:number,c:string)=>{for(let a=-4;a<=4;a++)for(let t=0;t<18;t++){const X=Math.round(fx+a*t*.26),Y=Math.round(fy-t*(1.7-Math.abs(a)*.16)+t*t*.03);r(X,Y,2,1,t%2?c:lit(c))}};
  for(let i=0;i<13;i++)fern(8+i*20,88,i%2?'#2e7a3e':'#52a84a');
  for(const[bx,by,c]of[[26,72,'#ee7ab4'],[92,76,'#f2c14e'],[146,70,'#ee7ab4'],[206,76,'#c8323b'],[134,78,'#fbf7ee']] as [number,number,string][]){r(bx-2,by,7,2,c);r(bx,by-2,3,6,c);r(bx+1,by,1,1,'#faea9c')}
  /* the grow lamp over its own bed */
  r(177,0,1,32,'#2b2f36');r(190,0,1,32,'#2b2f36');box(r,168,32,32,6,'#474d58');r(170,38,28,2,'#ee7ab4');x.fillStyle='rgba(154,109,207,.30)';x.beginPath();x.moveTo(170,40);x.lineTo(198,40);x.lineTo(212,86);x.lineTo(156,86);x.fill();glow(x,184,58,24,'rgba(205,178,240,.14)');
  /* raised beds with brass labels */
  for(const[bx,w]of[[0,84],[90,62],[158,98]] as [number,number][]){box(r,bx,84,w,14,'#8a6142');r(bx+2,84,w-4,3,'#3e2a1f');for(let i=bx+8;i<bx+w-10;i+=22){box(r,i,89,11,5,'#c49a22');r(i+2,91,7,1,'#5e3f28')}}
  floorP(r,'#a99b8b','#7d7267',true,128,40,28);speckle(r,rnd,0,BGW_FL+3,256,44,['#d8ccbf','#8e8378'],50,3,1);
  /* a drain, a puddle, a watering can, a small table with a visitors' book nobody has signed */
  r(116,126,24,4,'#474d58');for(let i=118;i<139;i+=4)r(i,127,2,2,'#1b1b22');r(58,120,34,4,'#7fb0d0');r(64,124,22,2,'#7fb0d0');r(62,121,10,1,'#bdf2e6');
  box(r,20,112,16,14,'#2db3a6');r(36,115,8,2,'#177d7d');r(43,111,3,6,'#177d7d');r(23,107,10,2,'#177d7d');r(23,107,2,6,'#177d7d');
  box(r,212,108,32,4,'#f4efe6');r(215,112,2,18,'#c9ced6');r(239,112,2,18,'#c9ced6');box(r,218,103,16,5,'#97242c');r(219,103,14,2,'#fbf7ee');
  for(const[mx,my,w]of[[10,102,60],[120,105,70],[170,100,60]] as number[][]){x.fillStyle='rgba(251,247,238,.28)';x.fillRect(mx,my,w,3);x.fillRect(mx+10,my+3,w-22,2)}}});
/* R4 part 5 (22.12.2026): the Berggalgen grounds against the beaten faction */
Object.assign(BGW,{
 /* Gallows Hill in the late afternoon: the town with its cathedral and the river far below, three old stone pillars with hammocks between them, tents, a pennant line, a kitchen tent and a fire in a ring of stones */
 b_hill(r,x,rnd){bands(r,['#6fa0f0','#a8d6ff','#f9c2dc','#f9c486'],0,52);r(196,24,16,16,'#faea9c');r(199,21,10,22,'#faea9c');glow(x,204,32,34,'rgba(250,234,156,.12)');
  for(const[cx,cy,w]of[[18,12,40],[92,7,30],[150,18,26]] as [number,number,number][]){r(cx,cy,w,3,'#fbf7ee');r(cx+6,cy-3,w-16,3,'#fbf7ee');r(cx+4,cy+3,w-10,1,'#a8d6ff')}
  /* the town below: a haze of roofs, two cathedral spires, the river */
  r(0,46,256,20,'#7fb0d0');for(let i=0;i<30;i++){const h=4+(i*7)%7;r(i*9-2,58-h,8,h,['#d8ccbf','#e8b48c','#a99b8b'][i%3]);r(i*9-3,56-h,10,2,['#9a6a4c','#c4926a'][i%2])}
  for(const sx of[24,34]){r(sx,36,5,22,'#a99b8b');for(let k=0;k<6;k++)r(sx+(k>>1),35-k*2,5-(k>>1)*2,2,'#7d7267')}r(0,58,256,4,'#4a7ea6');for(let i=0;i<20;i++)r(fl(rnd()*250),59+fl(rnd()*3),5,1,'#a8d6ff');
  /* the hilltop */
  for(let i=0;i<256;i++){const y=68-Math.round(Math.sin(i/256*Math.PI)*8);r(i,y,1,96-y,'#5a8a44');r(i,y,1,2,'#94d26a')}speckle(r,rnd,0,72,256,24,['#3d6b34','#52a84a'],70,2,1);
  /* tents behind the pillars */
  const tent=(tx:number,ty:number,h:number,c:string)=>{for(let k=0;k<h;k++){r(tx-k,ty+k,k,1,c);r(tx,ty+k,k,1,shd(c))}r(tx,ty,1,h,lit(c));for(let k=0;k<h-6;k++)r(tx-10-(k>>2),ty+6+k,2+(k>>1),1,'#1b1b22')};
  tent(34,62,26,'#f09440');tent(232,58,30,'#3b6fd1');tent(66,70,16,'#2db3a6');
  /* the three pillars, each with its cap, moss, and a hole where the beam went */
  for(const[px,top]of[[84,16],[136,12],[188,17]] as number[][]){box(r,px,top,13,82-top,'#d8ccbf');for(let y=top+9;y<80;y+=9){r(px,y,13,1,'#a99b8b');r(px+((y>>1)%7)+2,y-8,1,8,'#a99b8b')}box(r,px-2,top-4,17,5,'#f4efe6');r(px+4,top+4,5,5,'#4f463e');r(px,76,13,6,'#5a8a44');r(px-3,80,19,4,'#3d6b34')}
  /* hammocks: red with somebody's foot out of it, yellow with somebody's book */
  for(const[hx,w,y0,c]of[[97,39,38,'#c8323b'],[149,39,34,'#f2c14e']] as [number,number,number,string][]){for(let i=0;i<w;i++){const s=Math.sin(i/(w-1)*Math.PI),y=y0+Math.round(s*14);r(hx+i,y,1,2+Math.round(s*7),(i>>2)%2?c:lit(c));r(hx+i,y+2+Math.round(s*7),1,1,shd(c))}}
  r(121,42,3,7,'#e8b48c');r(120,40,5,3,'#fbf7ee');box(r,164,38,9,6,'#2c4ba6');r(166,40,5,1,'#fbf7ee');
  /* the pennant line over it all, and a banner that has faded to its first word */
  for(let i=0;i<24;i++){const px=i*11,y=7+Math.round(Math.abs(Math.sin(i*.5))*5);r(px,y,11,1,'#4f463e');r(px+3,y+1,5,2,['#c8323b','#f2c14e','#2db3a6','#ee7ab4'][i%4]);r(px+4,y+3,3,2,['#c8323b','#f2c14e','#2db3a6','#ee7ab4'][i%4])}
  r(6,52,2,44,'#8a6142');box(r,2,50,28,14,'#fbf7ee');for(let i=0;i<3;i++)r(6+i*7,54,5,6,'#c8323b');
  r(0,BGW_FL,256,144-BGW_FL,'#3d6b34');r(0,BGW_FL,256,2,'#5a8a44');speckle(r,rnd,0,BGW_FL+3,256,44,['#5a8a44','#2e4a2b','#52a84a'],130,3,1);
  /* a worn path, the fire in its stones, a crate of bottles, a picnic blanket, guitars nobody asked for */
  for(let y=BGW_FL;y<144;y++){const w=16+((y-BGW_FL)>>1);r(118-(w>>1)+Math.round(Math.sin(y/9)*3),y,w,1,'#a0703a')}speckle(r,rnd,108,BGW_FL+4,24,42,['#cc9450','#6e4a24'],30,2,1);
  for(let i=0;i<7;i++)box(r,182+i*7,122+((i*3)%4),7,5,'#9aa3ad');r(188,118,34,4,'#5e3f28');r(193,108,24,10,'#f09440');r(198,102,13,8,'#f09440');r(200,107,10,11,'#f2c14e');r(203,98,4,6,'#f09440');glow(x,205,112,28,'rgba(240,148,64,.12)');
  box(r,22,110,54,18,'#c8323b');for(let i=0;i<54;i+=12)r(22+i,110,6,18,'#e8636d');for(let y=0;y<18;y+=8)r(22,110+y,54,3,'#f6a5a8');r(32,113,9,5,'#fbf7ee');r(52,117,5,7,'#2e7a3e');r(53,113,3,4,'#2e7a3e');
  crate(r,234,108,18,12,'#c49a22');for(let i=0;i<4;i++)r(236+i*4,102,3,7,'#8a3d16');box(r,82,126,12,9,'#a0703a');r(86,114,3,13,'#5e3f28');r(86,129,4,3,'#1b1b22')},
 /* the Clean Room: white panels and filter lamps, the air shower at the left, a yellow window into the lithography bay, a wet bench, a rack that blinks, a particle counter and a grille floor */
 b_clean(r,x,rnd){r(0,0,256,96,'#f4efe6');for(let i=0;i<256;i+=32){r(i,12,1,84,'#c9ced6');r(i+1,12,1,84,'#fbf7ee')}r(0,54,256,1,'#c9ced6');
  /* the ceiling: filter boxes and lamps in turn */
  r(0,0,256,13,'#9aa3ad');r(0,12,256,1,'#6c7380');for(let i=0;i<8;i++){box(r,i*32+3,2,26,8,i%2?'#c9ced6':'#fbf7ee');if(i%2)for(let k=0;k<6;k++)r(i*32+6+k*4,4,2,4,'#6c7380');else glow(x,i*32+16,10,18,'rgba(251,247,238,.16)')}
  /* the air shower: a glass booth with nozzles and a red light */
  box(r,6,20,42,76,'#9aa3ad');r(10,26,34,70,'#a8d6ff');r(26,26,2,70,'#9aa3ad');for(let y=32;y<92;y+=10){r(10,y,5,3,'#474d58');r(39,y,5,3,'#474d58');r(15,y+1,7,1,'#fbf7ee');r(31,y+1,7,1,'#fbf7ee')}box(r,20,15,14,6,'#474d58');r(22,17,4,2,'#c8323b');r(28,17,4,2,'#1d4a30');for(let k=0;k<12;k++)r(13+k,60-k*2,2,2,'#fbf7ee');
  /* the yellow bay behind glass: machines and a suit that is standing still */
  box(r,58,24,84,46,'#c49a22');r(61,27,78,40,'#faea9c');r(61,27,78,6,'#f2c14e');box(r,66,46,22,21,'#c49a22');r(70,50,14,6,'#806418');box(r,96,38,16,29,'#c49a22');r(99,42,10,8,'#806418');r(102,30,4,8,'#806418');r(121,38,9,9,'#fbf7ee');r(122,40,7,3,'#806418');r(119,47,13,20,'#fbf7ee');r(125,47,1,20,'#f2c14e');r(98,24,2,46,'#c49a22');for(let k=0;k<14;k++)r(63+k,58-k*2,3,2,'#fbf7ee');
  /* the wet bench under it with a sink, beakers and a robot arm */
  box(r,56,76,90,20,'#c9ced6');r(56,76,90,2,'#fbf7ee');for(const bx of[62,90,118]){box(r,bx,82,24,12,'#9aa3ad');r(bx+9,86,6,1,'#474d58')}for(const[bx,c]of[[66,'#2db3a6'],[74,'#ee7ab4'],[82,'#94d26a']] as [number,string][]){r(bx,69,5,7,'#a8d6ff');r(bx,72,5,4,c)}
  r(126,60,4,16,'#474d58');r(112,58,18,4,'#6c7380');r(111,61,3,8,'#9aa3ad');r(112,69,1,3,'#6fa0f0');
  /* the rack, the particle counter with a number it does not like, gas bottles on a chain */
  box(r,154,26,34,70,'#34373c');for(let y=31;y<90;y+=9){r(157,y,28,6,'#191c20');for(let i=0;i<5;i++)r(159+i*5,y+2,2,2,['#94d26a','#94d26a','#f2c14e','#c8323b'][fl(rnd()*4)])}
  box(r,196,22,38,20,'#474d58');r(199,25,32,14,'#0e4650');for(const[nx,h]of[[203,1],[211,1],[219,0]] as number[][]){if(h){r(nx+2,28,2,8,'#e8636d')}else{r(nx,28,6,8,'#e8636d');r(nx+2,30,2,4,'#0e4650')}}
  for(const[gx,c]of[[200,'#177d7d'],[214,'#97242c'],[228,'#177d7d']] as [number,string][]){box(r,gx,54,11,42,c);r(gx+3,48,5,6,'#c9ced6');r(gx+2,62,7,8,'#fbf7ee')}r(196,74,48,1,'#c9ced6');
  floorP(r,'#c9ced6','#9aa3ad',true,128,40,22);for(let i=0;i<120;i++)r(fl(rnd()*254),BGW_FL+4+fl(rnd()*42),2,1,'#9aa3ad');
  /* the sticky blue mat with two honest footprints, a line you may not cross, a bin for gloves */
  box(r,14,104,52,14,'#6fa0f0');r(24,107,9,4,'#3b6fd1');r(42,111,9,4,'#3b6fd1');for(let i=0;i<256;i+=16){r(i,136,8,3,'#f2c14e');r(i+8,136,8,3,'#1b1b22')}
  box(r,216,104,18,18,'#fbf7ee');r(219,107,12,2,'#474d58');r(221,101,6,5,'#6fa0f0');r(226,99,3,6,'#6fa0f0')}});
/* R4 part 6 (22.12.2026): the second Berggalgen grounds against the beaten faction */
Object.assign(BGW,{
 /* the University Canteen: tiled walls, the serving hatch with three pots under heat lamps, a menu board, plates stacked as high as they go, the conveyor for dirty trays, and the rota on the wall */
 b_canteen(r,x,rnd){r(0,0,256,96,'#f4efe6');for(let y=0;y<50;y+=8)for(let i=-((y>>3)%2)*6;i<256;i+=12)r(i,y,11,7,['#bdf2e6','#bdf2e6','#d8ccbf','#70dcc9'][fl(rnd()*4)]);r(0,50,256,3,'#177d7d');r(0,53,256,43,'#f4efe6');for(let i=0;i<256;i+=24)r(i,53,1,43,'#d8ccbf');
  /* strip lights, one of them tired */
  for(const lx of[22,108,194]){r(lx,0,2,5,'#474d58');r(lx+36,0,2,5,'#474d58');box(r,lx-4,5,46,5,lx===194?'#d8ccbf':'#fbf7ee');if(lx!==194)glow(x,lx+19,10,30,'rgba(251,247,238,.16)')}
  /* the hatch: a dark kitchen, shelves, three pots, heat lamps */
  box(r,66,16,112,52,'#9aa3ad');r(70,20,104,44,'#191c20');r(70,34,104,2,'#474d58');for(let i=0;i<9;i++)r(74+i*11,28+(i%3),7,6-(i%3),['#9aa3ad','#6c7380','#cc6526'][i%3]);
  for(const px of[78,110,142]){r(px+10,20,1,14,'#6c7380');r(px+5,38,12,3,'#c8323b');glow(x,px+11,46,14,'rgba(240,148,64,.16)');box(r,px,50,23,14,'#9aa3ad');r(px-2,49,27,2,'#c9ced6');r(px+3,47,17,2,['#cc6526','#94d26a','#f2c14e'][(px-78)/32|0]);r(px+18,40,2,9,'#c9ced6')}
  /* the counter with its tray rail */
  box(r,58,68,128,26,'#cc9450');r(56,66,132,3,'#c9ced6');r(56,74,132,1,'#6c7380');r(56,77,132,1,'#9aa3ad');for(let i=66;i<184;i+=16)r(i,80,1,14,'#a0703a');r(66,83,44,8,'#c8323b');for(let k=0;k<6;k++)r(69+k*7,85,5,4,'#fbf7ee');
  /* the menu: four dishes, three crossed out */
  box(r,190,16,40,32,'#34373c');r(196,20,26,2,'#f2c14e');for(let k=0;k<4;k++){r(195,26+k*5,[24,20,27,16][k],1,'#d8ccbf');if(k<3)r(194,26+k*5+(k%2),29,1,'#c8323b')}
  /* the rota: forty names, one empty column */
  box(r,24,18,32,42,'#fbf7ee');r(27,21,26,3,'#cc6526');for(let y=27;y<57;y+=3){r(27,y,8+(y*7)%8,1,'#7d7267');r(46,y-1,6,2,'#d8ccbf')}r(44,25,1,33,'#9aa3ad');r(39,15,3,4,'#c8323b');
  /* plates, plates, plates */
  const pile=(px:number,by:number,n:number)=>{for(let k=0;k<n;k++){const o=((k*5)%3)-1;r(px+o,by-k*3,19,2,'#fbf7ee');r(px+o+3,by-k*3+2,13,1,'#a99b8b');if(k%4===2)r(px+o+5,by-k*3,6,1,['#cc6526','#52a84a','#c8323b'][k%3])}};
  pile(2,93,15);pile(22,93,9);pile(38,93,6);pile(192,93,11);pile(212,93,14);pile(234,93,17);
  floorP(r,'#d8ccbf','#a99b8b',true,128,40,22);for(let i=0;i<40;i++)r(fl(rnd()*250),BGW_FL+4+fl(rnd()*42),2,1,'#fbf7ee');
  /* two long tables from above, trays left where they were eaten from, a puddle and a sign about it */
  for(const[tx,ty,w]of[[8,112,86],[158,118,90]] as number[][]){box(r,tx,ty,w,12,'#cc9450');r(tx+5,ty+12,4,9,'#474d58');r(tx+w-9,ty+12,4,9,'#474d58');for(let k=0;k<3;k++){box(r,tx+6+k*27,ty+2,19,7,['#cc6526','#2db3a6','#c8323b'][k]);r(tx+11+k*27,ty+3,8,4,'#fbf7ee');r(tx+21+k*27,ty+3,2,3,'#a8d6ff')}}
  r(106,126,40,5,'#a8d6ff');r(112,125,26,1,'#fbf7ee');for(let k=0;k<13;k++)r(126-(k>>1),108+k,1+k,1,'#f2c14e');r(126,112,2,5,'#1b1b22');r(126,118,2,1,'#1b1b22')},
 /* the Excellence Pit: the university above the edge, earth in layers, a crane with nothing on its hook, a digger, steel mats, the sign with the building that is not there, and a red carpet */
 b_pit(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff'],0,34);for(const[cx,cy,w]of[[30,6,36],[150,12,30]] as number[][]){r(cx,cy,w,3,'#fbf7ee');r(cx+6,cy-3,w-15,3,'#fbf7ee')}
  /* labs behind the fence */
  for(const[bx,by,w]of[[104,14,44],[214,10,42]] as number[][]){box(r,bx,by,w,24,'#f4efe6');r(bx,by,w,3,'#c9ced6');for(let y=by+6;y<by+21;y+=6)r(bx+4,y,w-8,3,'#2db3a6')}
  for(let i=0;i<256;i+=10){r(i,28,1,10,'#9aa3ad');r(i,31,10,1,'#c9ced6')}for(let i=0;i<256;i+=16){r(i,35,8,3,'#c8323b');r(i+8,35,8,3,'#fbf7ee')}
  /* the walls of the hole: grass, topsoil, clay, and an old pipe nobody had on the plan */
  r(0,38,256,58,'#8a6142');r(0,38,256,3,'#5a8a44');r(0,41,256,7,'#5e3f28');r(0,62,256,3,'#a0703a');r(0,78,256,18,'#6e4a24');speckle(r,rnd,0,49,256,28,['#b58a62','#6e4a24','#a0703a'],110,3,1);speckle(r,rnd,0,79,256,16,['#8a6142','#5e3f28'],60,3,1);
  for(let i=0;i<256;i+=26){r(i,46,4,50,'#474d58');r(i,46,1,50,'#9aa3ad')}box(r,0,68,34,7,'#9aa3ad');r(34,67,3,9,'#6c7380');r(37,71,2,8,'#7fb0d0');
  /* the crane */
  for(let y=0;y<96;y+=6){r(196,y,8,1,'#c49a22');r(196+((y/6)%2?0:4),y+1,4,5,'#c49a22')}r(195,0,2,96,'#f2c14e');r(203,0,2,96,'#f2c14e');r(120,3,136,3,'#f2c14e');r(120,8,136,1,'#c49a22');for(let i=122;i<254;i+=8)r(i,6,1,2,'#c49a22');r(136,9,1,24,'#474d58');r(133,33,7,3,'#9aa3ad');r(137,36,2,4,'#9aa3ad');r(134,39,4,2,'#9aa3ad');
  /* the sign: eleven storeys of glass, painted, with trees and happy people */
  r(18,56,4,40,'#5e3f28');r(76,56,4,40,'#5e3f28');box(r,8,10,82,48,'#fbf7ee');r(11,13,76,8,'#2c4ba6');for(let k=0;k<9;k++)r(14+k*8,16,6,2,'#fbf7ee');r(11,23,46,31,'#a8d6ff');for(let k=0;k<3;k++){const h=[16,27,21][k];r(16+k*13,54-h,11,h,'#7fb0d0');for(let y=56-h;y<53;y+=3)r(17+k*13,y,9,1,'#fbf7ee')}r(11,51,46,3,'#52a84a');for(let k=0;k<5;k++)r(60,26+k*5,[24,18,22,14,20][k],2,k===4?'#c8323b':'#9aa3ad');
  /* the digger */
  box(r,102,66,38,18,'#f2c14e');box(r,104,52,18,17,'#f2c14e');r(107,55,12,10,'#a8d6ff');r(108,56,3,8,'#fbf7ee');box(r,98,84,46,11,'#34373c');for(let k=0;k<5;k++)r(102+k*8,87,5,5,'#6c7380');for(let k=0;k<20;k++)r(138+k,68-k,5,5,'#c49a22');for(let k=0;k<17;k++)r(157+(k>>1),49+k*2,5,4,'#f2c14e');box(r,157,80,17,11,'#474d58');for(let k=0;k<4;k++)r(157+k*4,91,2,3,'#9aa3ad');
  /* steel mats leaning on the wall */
  for(let k=0;k<7;k++){r(216+k*5,62,1,34,'#9a6a4c');r(214,64+k*5,36,1,'#c4926a')}
  r(0,BGW_FL,256,144-BGW_FL,'#a0703a');r(0,BGW_FL,256,2,'#6e4a24');speckle(r,rnd,0,BGW_FL+3,256,44,['#cc9450','#6e4a24','#8a6142'],150,4,1);
  /* tracks, a puddle, the red carpet from January, the first corner of a foundation, cones */
  for(let i=70;i<200;i+=6){r(i,106,3,3,'#6e4a24');r(i,115,3,3,'#6e4a24')}box(r,18,124,50,7,'#7fb0d0');r(24,125,28,1,'#fbf7ee');
  box(r,92,126,76,12,'#97242c');r(92,128,76,1,'#c8323b');r(92,135,76,1,'#c8323b');for(let i=0;i<9;i++)r(94+fl(rnd()*70),127+fl(rnd()*9),4,2,'#8a6142');
  box(r,202,108,46,8,'#c9ced6');box(r,202,116,9,18,'#c9ced6');for(let k=0;k<6;k++)r(206+k*7,102,1,6,'#9a6a4c');for(const px of[10,178,232]){for(let k=0;k<10;k++)r(px-(k>>1),BGW_FL+26+k,2+k,1,k>3&&k<7?'#fbf7ee':'#cc6526');r(px-6,BGW_FL+36,14,2,'#8a3d16')}}});

/* R4 part 8 (22.12.2026): the third Berggalgen grounds against the beaten faction */
Object.assign(BGW,{
 /* the Floor Party: a dark common room, fairy lights, a banner nobody finished painting, the sofa, a wall of crates with a record player, and in the corner the fridge from the shared kitchen with its eleven padlocks */
 b_party(r,x,rnd){r(0,0,256,96,'#38215a');r(0,0,256,7,'#1b1b22');r(0,60,256,36,'#2c1a48');r(0,59,256,1,'#673c92');for(let i=0;i<256;i+=32)r(i,7,1,52,'#4a2c72');
  /* coloured light from somewhere, going round */
  for(const[cx,cy,c]of[[44,40,'rgba(238,122,180,.16)'],[128,30,'rgba(45,179,166,.14)'],[196,46,'rgba(242,193,78,.14)']] as [number,number,string][])glow(x,cx,cy,44,c);
  /* fairy lights on two loops */
  for(let i=0;i<256;i++){const y=9+Math.round(7*Math.abs(Math.sin(i/41)));r(i,y,1,1,'#1b1b22');if(i%9===4){const c=['#f2c14e','#ee7ab4','#2db3a6','#e8636d'][(i/9|0)%4];r(i-1,y+1,3,3,c);r(i-1,y+1,1,1,'#fbf7ee')}}
  /* the banner: big letters at the start, small ones where the sheet ran out */
  box(r,74,22,96,17,'#fbf7ee');for(let k=0,px=79;k<12;k++){const w=Math.max(3,9-(k>>1)),h=Math.max(4,11-(k>>1));r(px,25,w-1,h,['#c8323b','#cc6526','#3b6fd1','#2e7a3e'][k%4]);r(px+2,28,Math.max(1,w-5),Math.max(1,h-6),'#fbf7ee');px+=w+1}r(72,21,3,2,'#9aa3ad');r(169,21,3,2,'#9aa3ad');
  /* four hundred and six letters about the bass, pinned up as decoration */
  for(let i=0;i<14;i++){const px=8+(i%5)*12,py=28+(i/5|0)*9+(i%3);r(px,py,9,7,i%4?'#f4efe6':'#faea9c');r(px+1,py+2,6,1,'#9aa3ad');r(px+1,py+4,4,1,'#c8323b')}
  /* the sofa */
  box(r,10,62,78,18,'#2db3a6');box(r,6,68,10,26,'#177d7d');box(r,82,68,10,26,'#177d7d');box(r,16,78,66,14,'#2db3a6');r(48,79,1,12,'#177d7d');box(r,22,68,15,11,'#ee7ab4');box(r,60,69,14,10,'#f2c14e');r(8,94,4,3,'#1b1b22');r(86,94,4,3,'#1b1b22');
  /* somebody's feet over the arm of it */
  r(90,71,12,4,'#2c4ba6');r(100,66,4,9,'#fbf7ee');r(100,66,4,2,'#c8323b');
  /* crates with the record player and two speakers */
  for(const px of[112,162]){box(r,px,56,20,40,'#1b1b22');for(const[y,h]of[[60,10],[75,16]] as number[][]){r(px+3,y,14,h,'#474d58');r(px+6,y+(h>>2),8,h>>1,'#9aa3ad');r(px+8,y+(h>>2)+1,3,2,'#2b2f36')}}
  box(r,134,72,26,24,'#a0703a');r(136,80,22,2,'#6e4a24');r(136,88,22,2,'#6e4a24');box(r,135,66,24,6,'#c9ced6');r(138,64,15,3,'#1b1b22');r(144,64,3,1,'#c8323b');for(let k=0;k<6;k++)r(156-k,62+(k>>1),1,2,'#9aa3ad');
  /* the fridge: a tablecloth over the top, eleven padlocks down the side, a crack of cold light where the door is not quite shut */
  glow(x,238,58,34,'rgba(168,214,255,.22)');box(r,200,30,42,66,'#d8ccbf');r(202,32,2,62,'#fbf7ee');r(200,52,42,2,'#7d7267');r(240,33,2,62,'#a8d6ff');r(242,35,3,59,'rgba(168,214,255,.4)');r(205,40,2,9,'#7d7267');r(205,58,2,16,'#7d7267');
  r(197,26,48,8,'#c8323b');for(let i=0;i<48;i+=8)r(197+i,26,4,8,'#fbf7ee');for(let i=0;i<6;i++)r(198+i*8,34,5,2+(i%2)*2,i%2?'#c8323b':'#fbf7ee');
  for(let k=0;k<11;k++){const px=226+(k%2)*6,py=38+k*5;r(px+1,py-1,3,1,'#9aa3ad');r(px,py,5,4,k===7?'#c8323b':'#c49a22');r(px+2,py+1,1,2,'#1b1b22')}
  for(const[px,py,c]of[[210,60,'#faea9c'],[214,70,'#f9c2dc'],[209,82,'#a8d6ff']] as [number,number,string][]){r(px,py,9,7,c);r(px+1,py+2,6,1,'#7d7267');r(px+1,py+4,4,1,'#7d7267')}
  floorP(r,'#5e3f28','#3e2a1f',false,128,40,22);for(let i=0;i<90;i++)r(fl(rnd()*252),BGW_FL+3+fl(rnd()*43),2,1,['#f2c14e','#ee7ab4','#2db3a6','#fbf7ee','#c8323b'][i%5]);
  /* light spots from the disco ball */
  for(let i=0;i<26;i++){x.fillStyle='rgba(251,247,238,.16)';x.fillRect(fl(rnd()*250),BGW_FL+4+fl(rnd()*40),5,2)}
  /* the beer-pong table, cups in a triangle at both ends, and what fell off it */
  box(r,84,112,96,14,'#2e7a3e');r(84,112,96,1,'#52a84a');r(131,112,2,14,'#fbf7ee');r(90,126,4,12,'#2b2f36');r(170,126,4,12,'#2b2f36');for(const[ox,d]of[[89,1],[172,-1]] as number[][])for(let a=0;a<3;a++)for(let b=0;b<3-a;b++){r(ox+d*a*6,112+a*2+b*4,5,4,'#c8323b');r(ox+d*a*6,112+a*2+b*4,5,1,'#fbf7ee')}
  r(120,109,3,3,'#fbf7ee');for(const[px,py]of[[30,118],[52,130],[206,122],[232,112]] as number[][]){r(px,py,9,4,'#c8323b');r(px,py,2,4,'#fbf7ee');r(px+9,py+1,1,2,'#97242c')}r(206,130,26,5,'rgba(242,193,78,.5)')},
 /* the Library: panelling, a gallery with a brass rail, shelves with a rolling ladder, one tall window, green lamps, and one screen at the back that is still working */
 b_library(r,x,rnd){r(0,0,256,96,'#8a6142');r(0,0,256,5,'#5e3f28');r(0,5,256,1,'#b58a62');
  const books=(px:number,py:number,w:number,h:number)=>{r(px,py,w,h,'#3e2a1f');let i=px+1;while(i<px+w-2){const bw=2+fl(rnd()*3),bh=h-2-fl(rnd()*4),c=['#97242c','#2c4ba6','#2e7a3e','#c49a22','#d8ccbf','#673c92','#177d7d','#5e3f28'][fl(rnd()*8)],W2=Math.min(bw,px+w-1-i);r(i,py+h-bh,W2,bh,c);r(i,py+h-bh,1,bh,lit(c));if(W2>2)r(i,py+h-bh+2,W2,1,'#f2c14e');i+=bw+(rnd()<.08?3:0)}};
  /* the upper gallery, four bays, and its floor */
  for(const px of[4,54,164,212]){books(px,9,40,12);books(px,23,40,12)}
  /* the window in the middle: the hill and an evening over the town */
  box(r,100,6,58,58,'#fbf7ee');for(let k=0;k<4;k++){const px=103+k*13;['#4a7ea6','#7fb0d0','#a8d6ff','#f9c486'].forEach((c,i)=>r(px,9+i*13,11,13,c));r(px,52+(k%2)*2,11,9-(k%2)*2,'#3d6b34')}r(100,34,58,2,'#fbf7ee');for(const[px,py]of[[110,54],[126,53],[146,55]] as number[][]){r(px,py,3,5,'#d8ccbf');r(px+1,py+1,1,1,'#f2c14e')}
  r(0,37,98,5,'#a0703a');r(160,37,96,5,'#a0703a');r(0,41,98,1,'#5e3f28');r(160,41,96,1,'#5e3f28');for(const[a,b]of[[0,98],[160,256]] as number[][]){r(a,27,b-a,1,'#f2c14e');for(let i=a+3;i<b;i+=8)r(i,28,1,9,'#c49a22')}
  /* below: more shelves, half of them already chained up */
  for(const px of[4,54,164,212]){for(let k=0;k<4;k++)books(px,45+k*12,40,11);r(px-1,44,1,52,'#5e3f28');r(px+40,44,2,52,'#5e3f28')}
  for(let k=0;k<41;k++){r(212+k,52+k,2,1,k%3?'#9aa3ad':'#6c7380');r(252-k,52+k,2,1,k%3?'#9aa3ad':'#6c7380')}box(r,228,69,9,9,'#c49a22');r(231,65,3,4,'#9aa3ad');r(232,72,1,3,'#1b1b22');
  /* the ladder */
  for(let k=0;k<54;k++){r(60+k*.28,95-k,2,1,'#cc9450');r(74+k*.28,95-k,2,1,'#cc9450');if(k%7===4)r(61+k*.28,95-k,14,2,'#a0703a')}
  /* the desk under the window: the last computer, the form, a cable to nowhere */
  glow(x,129,74,30,'rgba(189,242,230,.24)');box(r,106,82,46,14,'#6e4a24');r(104,80,50,3,'#a0703a');box(r,117,65,24,15,'#2b2f36');r(119,67,20,11,'#bdf2e6');r(120,68,18,2,'#2c4ba6');for(let k=0;k<3;k++)r(121,71+k*2,[14,9,12][k],1,'#177d7d');r(135,76,2,1,'#c8323b');r(126,80,6,1,'#474d58');
  floorP(r,'#a0703a','#6e4a24',false,128,40,22);
  /* a red runner up the middle, two long tables with green lamps, a stack that wants to go home, a trolley */
  for(let y=BGW_FL;y<144;y++){const w=34+(y-BGW_FL)*.9;r(128-w/2,y,w,1,'#97242c');r(128-w/2,y,2,1,'#c49a22');r(126+w/2,y,2,1,'#c49a22')}
  for(const tx of[6,176]){box(r,tx,114,74,12,'#cc9450');r(tx,114,74,1,'#e8c088');r(tx+4,126,4,12,'#6e4a24');r(tx+66,126,4,12,'#6e4a24');for(const d of[14,50]){glow(x,tx+d+5,112,13,'rgba(250,234,156,.22)');r(tx+d+4,106,2,8,'#c49a22');box(r,tx+d,101,11,5,'#2e7a3e');r(tx+d,105,11,1,'#faea9c')}r(tx+28,117,13,6,'#fbf7ee');r(tx+34,117,1,6,'#a99b8b')}
  for(let k=0;k<5;k++)box(r,88+(k%2)*2,132-k*4,18,4,['#97242c','#2c4ba6','#c49a22','#2e7a3e','#673c92'][k]);
  box(r,150,116,20,3,'#9aa3ad');box(r,150,127,20,3,'#9aa3ad');for(let k=0;k<5;k++){r(152+k*3,108+(k%2),3,8,['#2e7a3e','#c8323b','#2c4ba6','#d8ccbf','#c49a22'][k]);r(152+k*3,120,3,7,['#c49a22','#673c92','#97242c','#177d7d','#2c4ba6'][k])}r(152,130,3,3,'#1b1b22');r(166,130,3,3,'#1b1b22')}});

/* R4 part 9 (22.12.2026): the fourth Berggalgen grounds against the beaten faction */
Object.assign(BGW,{
 /* the Endless Plenary: inside a striped marquee, bunting, the agenda with one item, votes on the canvas, a podium, tired benches, and at the back the fridge with one padlock left */
 b_plenary(r,x,rnd){for(let i=0;i<256;i+=16){const o=(i>>4)%2;r(i,0,16,96,o?'#cc6526':'#f4efe6');r(i,0,1,96,o?'#8a3d16':'#d8ccbf');r(i+13,30,3,66,o?'#8a3d16':'#d8ccbf')}
  /* the roof: the stripes run together above the centre pole */
  for(let y=0;y<26;y++){const k=(26-y)/26;for(let i=-9;i<9;i++){const a=128+i*16*(1-k*.55),b=128+(i+1)*16*(1-k*.55);r(Math.round(a),y,Math.ceil(b-a)+1,1,(i&1)?'#97242c':'#c9ced6')}}
  r(0,25,256,2,'#8a3d16');for(let i=0;i<256;i+=12){const c=['#c8323b','#fbf7ee','#2db3a6','#f2c14e'][(i/12)%4];for(let k=0;k<6;k++)r(i+k,27+k,Math.max(1,11-2*k),1,c)}
  box(r,125,10,6,86,'#a0703a');r(124,60,8,2,'#6e4a24');
  /* warm bulbs on a cable */
  for(const px of[30,84,172,226]){r(px,27,1,9,'#1b1b22');r(px-2,36,5,5,'#faea9c');r(px-1,37,2,2,'#fbf7ee');glow(x,px,38,20,'rgba(250,234,156,.16)')}
  /* the agenda: item one, and a lot of room below it */
  box(r,14,42,56,40,'#6e4a24');r(17,45,50,34,'#fbf7ee');r(21,48,24,3,'#1b1b22');r(21,55,3,5,'#c8323b');r(27,56,34,2,'#474d58');r(27,60,22,1,'#a99b8b');for(let k=0;k<4;k++)r(21,65+k*3,4,1,'#d8ccbf');r(54,63,9,9,'#f2c14e');r(56,66,5,1,'#806418');r(20,82,3,14,'#6e4a24');r(61,82,3,14,'#6e4a24');
  /* motions pinned to the canvas, seventy-one tally marks next to them */
  for(let i=0;i<13;i++){const px=78+(i%4)*11,py=46+(i>>2)*10+(i*3)%4;r(px,py,8,7,['#faea9c','#f4efe6','#a8d6ff','#f9c2dc'][i%4]);r(px+1,py+2,5,1,'#7d7267');r(px+1,py+4,3,1,i%3?'#7d7267':'#c8323b')}
  for(let i=0;i<15;i++){const px=140+(i%5)*10,py=44+fl(i/5)*8;for(let k=0;k<(i<14?4:1);k++)r(px+k*2,py,1,5,'#1b1b22');if(i<14)for(let k=0;k<8;k++)r(px-1+k,py+4-(k>>1),1,1,'#c8323b')}
  /* the podium with a microphone and a glass of water nobody dares to drink */
  box(r,142,70,34,26,'#cc9450');r(139,67,40,4,'#e8c088');r(148,76,22,12,'#c8323b');r(156,78,6,8,'#fbf7ee');r(157,79,4,3,'#c8323b');r(158,56,1,11,'#474d58');r(156,53,5,4,'#2b2f36');r(170,62,4,5,'#a8d6ff');
  /* the fridge: a red voting card on top, one padlock left, a line of cold light down the door */
  glow(x,236,62,36,'rgba(168,214,255,.26)');box(r,198,36,42,60,'#d8ccbf');r(200,38,2,56,'#fbf7ee');r(198,57,42,2,'#7d7267');r(238,38,3,58,'#a8d6ff');r(241,40,3,56,'rgba(168,214,255,.4)');r(203,45,2,9,'#7d7267');r(203,63,2,16,'#7d7267');box(r,228,64,10,8,'#c49a22');r(230,60,6,1,'#9aa3ad');r(230,61,1,3,'#9aa3ad');r(235,61,1,3,'#9aa3ad');r(232,67,2,3,'#1b1b22');
  for(let k=0;k<10;k++)r(228+(k%2)*7,75+(k>>1)*4,3,1,'#a99b8b');r(214,22,1,14,'#a0703a');r(207,20,15,10,'#c8323b');r(209,22,11,1,'#e8636d');for(const[px,py,c]of[[208,42,'#faea9c'],[216,48,'#f9c2dc'],[210,68,'#a8d6ff']] as [number,number,string][]){r(px,py,9,7,c);r(px+1,py+2,6,1,'#7d7267')}
  /* the lawn, trodden flat, with boards down the middle */
  r(0,96,256,48,'#3d6b34');r(0,96,256,2,'#2e4a2b');speckle(r,rnd,0,99,254,44,['#5a8a44','#2e4a2b','#52803e','#6e4a24'],190);for(let y=98;y<144;y++){const w=44+(y-98)*1.1;r(128-w/2,y,w,1,(y-98)%8===7?'#6e4a24':'#a0703a')}
  /* benches on both sides: a sleeping bag, thermos flasks, a pile of flyers */
  for(const[px,y,w]of[[4,106,70],[182,106,70],[0,126,66],[190,126,66]] as number[][]){box(r,px,y,w,5,'#cc9450');r(px+5,y+5,3,8,'#6e4a24');r(px+w-8,y+5,3,8,'#6e4a24')}
  box(r,10,100,40,7,'#2db3a6');for(let k=0;k<4;k++)r(18+k*8,101,1,5,'#177d7d');r(10,100,7,6,'#f4efe6');for(const px of[56,192,202]){r(px,99,5,8,'#c8323b');r(px,97,5,2,'#c9ced6')}
  for(let k=0;k<4;k++)r(224+(k%2),104-k*2,14,2,k%2?'#fbf7ee':'#d8ccbf');for(let i=0;i<16;i++)r(fl(rnd()*250),114+fl(rnd()*28),5,2,i%3?'#f4efe6':'#faea9c')},
 /* the Grants Office: strip lights, a wall of filing cabinets, a glass tube running all round the room with a capsule on its way, a projector picture where the overheads grow, and a desk with a very full in-tray */
 b_grants(r,x,rnd){r(0,0,256,96,'#c9ced6');r(0,0,256,9,'#fbf7ee');r(0,9,256,1,'#9aa3ad');r(0,72,256,24,'#9aa3ad');r(0,71,256,1,'#6c7380');for(let i=0;i<256;i+=32)r(i,10,1,61,'#b7bdc7');
  for(const px of[18,104,190]){box(r,px,2,46,5,'#faea9c');glow(x,px+23,6,30,'rgba(250,234,156,.14)')}
  /* the post tube: along the ceiling, down the wall into a wire basket */
  r(0,14,206,7,'#7fb0d0');r(0,15,206,2,'#bdf2e6');r(0,20,206,1,'#4a7ea6');r(200,14,8,48,'#7fb0d0');r(202,14,2,48,'#bdf2e6');r(207,14,1,48,'#4a7ea6');for(const px of[30,86,142])box(r,px,12,5,11,'#c49a22');box(r,198,40,12,5,'#c49a22');
  box(r,104,14,17,7,'#fbf7ee');r(102,14,3,7,'#97242c');r(120,14,3,7,'#97242c');r(92,17,8,1,'#fbf7ee');
  /* the cabinets: one drawer will not shut, one is sealed with red tape */
  for(let i=0;i<4;i++){const px=4+i*19;box(r,px,38,18,58,'#6c7380');for(let k=0;k<4;k++){box(r,px+1,40+k*14,16,12,'#9aa3ad');r(px+5,43+k*14,8,3,'#f4efe6');r(px+6,44+k*14,5,1,'#474d58');r(px+6,48+k*14,6,1,'#474d58')}}
  box(r,21,66,20,13,'#c9ced6');for(let k=0;k<5;k++)r(23+k*3,60+(k%2)*2,3,6,['#f2c14e','#fbf7ee','#52a84a','#fbf7ee','#f09440'][k]);r(27,70,8,3,'#f4efe6');for(let k=0;k<18;k++){r(61+k,44+k*2,2,2,'#c8323b');r(78-k,44+k*2,2,2,'#c8323b')}r(67,60,6,5,'#97242c');
  for(const[px,h]of[[5,6],[24,9],[44,4],[62,8]] as number[][])for(let k=0;k<h;k+=2)r(px+(k%4)/2,36-k,14,2,k%4?'#fbf7ee':'#d8ccbf');
  /* the picture on the wall: four small blue columns and one red one that has left the chart */
  box(r,88,28,78,46,'#474d58');r(91,31,72,40,'#fbf7ee');glow(x,127,50,40,'rgba(250,234,156,.18)');r(96,65,62,1,'#474d58');r(96,35,1,30,'#474d58');for(let k=0;k<4;k++)r(101+k*10,61-k*3,7,4+k*3,'#3b6fd1');r(143,24,9,41,'#c8323b');r(143,24,2,41,'#e8636d');for(let k=0;k<5;k++)r(147-k,19+k,1+2*k,1,'#c8323b');r(101,35,26,2,'#1b1b22');r(101,39,17,1,'#a99b8b');
  /* a shelf of awards for applying */
  r(214,46,38,3,'#6e4a24');for(let k=0;k<4;k++){const px=217+k*9;r(px,36,5,5,'#f2c14e');r(px+2,41,1,3,'#c49a22');r(px,44,5,2,'#806418')}box(r,218,18,28,14,'#fbf7ee');r(222,22,18,1,'#7d7267');r(222,25,12,1,'#7d7267');r(238,26,5,4,'#c8323b');
  /* the desk: the basket under the tube, a tower of forms, a printer that has started by itself */
  box(r,172,76,80,20,'#a0703a');r(168,73,88,4,'#cc9450');r(178,82,20,10,'#6e4a24');r(186,86,5,1,'#c49a22');r(196,64,18,1,'#474d58');for(let k=0;k<5;k++)r(196+k*4,64,1,9,'#474d58');r(196,72,18,1,'#474d58');r(199,66,11,3,'#97242c');
  for(let k=0;k<11;k++)r(177+(k*3)%4,71-k*2,14,2,k%3?'#fbf7ee':'#faea9c');box(r,222,60,28,13,'#474d58');r(226,56,20,5,'#fbf7ee');r(224,68,24,2,'#1b1b22');r(227,69,18,9,'#fbf7ee');r(229,72,12,1,'#7d7267');r(229,75,8,1,'#c8323b');r(244,62,3,2,'#94d26a');
  floorP(r,'#2f5a7a','#1f3a52',true,128,40,26);
  /* everything that has not been filed yet, and a line to queue behind */
  r(0,108,256,3,'#f2c14e');for(let i=0;i<256;i+=16)r(i,108,8,3,'#1b1b22');for(let i=0;i<34;i++){const px=fl(rnd()*246),py=114+fl(rnd()*26);r(px,py,8,4,i%4?'#f4efe6':'#faea9c');r(px+1,py+1,5,1,'#a99b8b');if(i%5===0)r(px+5,py+2,2,1,'#c8323b')}
  box(r,6,114,22,20,'#cc9450');r(6,114,22,3,'#e8c088');for(let k=0;k<4;k++)r(9+k*4,108+(k%2)*2,4,7,['#fbf7ee','#faea9c','#fbf7ee','#f6a5a8'][k])}});

/* ---------------- Weinburging (R5, 22.12.2026) ---------------- */
Object.assign(BGW,{
 /* the Fresh Turf Stop: a row of the same little house with hedges cut to the same line, a show home with flags and a crane behind it on the
    right, a board with the picture of exactly this street, saplings tied to posts and a lawn that is still mostly rolled up */
 w_turf(r,x,rnd){bands(r,['#6fa0f0','#a8d6ff','#bdf2e6','#fbf7ee'],0,62);for(const[cx,cy]of[[28,10],[118,6]] as [number,number][]){r(cx,cy,34,5,'#fbf7ee');r(cx+8,cy-4,16,4,'#fbf7ee');r(cx,cy+4,34,1,'#c9ced6')}
  /* the crane over the next forty houses */
  r(222,4,4,60,'#f2c14e');for(let y=8;y<60;y+=6)r(223,y,2,1,'#806418');r(176,4,78,4,'#f2c14e');r(176,7,78,1,'#c49a22');r(190,8,1,16,'#1b1b22');box(r,184,24,13,5,'#c8323b');
  r(0,58,256,38,'#5a8a44');speckle(r,rnd,0,60,256,30,['#3d6b34','#94d26a'],90);
  /* five houses, one design: only the number is different, and one curtain */
  for(let k=0;k<5;k++){const px=2+k*35;box(r,px,44,30,40,'#f4efe6');for(let i=0;i<15;i++)r(px-3+i,43-i,36-2*i,1,i%4===3?'#97242c':'#c8323b');r(px-3,43,36,2,'#97242c');r(px+22,30,4,9,'#7d7267');
   for(const wx of[4,19]){r(px+wx-1,48,9,9,'#c9ced6');r(px+wx,49,7,7,'#4a7ea6');r(px+wx,49,3,2,'#a8d6ff');r(px+wx+3,49,1,7,'#c9ced6')}if(k===2)r(px+22,49,4,7,'#ee7ab4');
   box(r,px+11,64,9,20,'#5e3f28');r(px+17,74,1,2,'#f2c14e');r(px+13,59,5,4,'#2c4ba6');r(px+14+(k%2),60,1,2,'#fbf7ee');r(px+16,60,1,2,'#fbf7ee');r(px+3,66,6,8,'#7fb0d0');r(px+22,66,6,8,'#7fb0d0')}
  /* the hedges in front, dead level, a taut string along the top */
  for(let k=0;k<5;k++){const px=k*35-2;box(r,px,76,13,20,'#3d6b34');r(px,76,13,2,'#94d26a');box(r,px+24,76,12,20,'#3d6b34');r(px+24,76,12,2,'#94d26a')}speckle(r,rnd,0,80,172,14,['#2e4a2b','#5a8a44'],70);r(0,73,174,1,'#e8636d');
  /* the show home: a white cube that costs more than the row, a purple flag, a red carpet, a balloon at the door */
  box(r,184,40,62,48,'#fbf7ee');box(r,176,40,78,7,'#474d58');r(190,52,34,22,'#2f5a7a');r(190,52,34,1,'#a8d6ff');for(const px of[201,212])r(px,52,1,22,'#c9ced6');r(193,55,4,10,'#7fb0d0');r(204,55,3,8,'#7fb0d0');box(r,230,56,11,32,'#9a6dcf');r(238,72,1,3,'#f2c14e');r(188,78,38,5,'#2db3a6');r(192,80,28,1,'#bdf2e6');
  for(const px of[179,250]){r(px,26,1,64,'#c9ced6');r(px+1,27,px>200?5:10,14,'#9a6dcf');r(px+2,31,px>200?3:6,2,'#fbf7ee')}
  r(244,60,1,16,'#1b1b22');r(241,51,7,9,'#c8323b');r(242,52,2,2,'#f6a5a8');for(let y=88;y<96;y++)r(230-(y-88),y,13+(y-88),1,'#c8323b');
  /* the square: pale slabs, very clean, one of them already replaced */
  floorP(r,'#d8ccbf','#a99b8b',true,128,30,30);speckle(r,rnd,0,BGW_FL+2,256,46,['#f4efe6','#a99b8b'],70);
  /* the board with the picture of this street: the same houses, the same family, a sun that has been added */
  box(r,14,66,52,32,'#a0703a');r(17,69,46,26,'#a8d6ff');r(17,86,46,9,'#94d26a');for(let k=0;k<3;k++){r(20+k*12,79,9,9,'#fbf7ee');r(19+k*12,76,11,3,'#c8323b')}r(56,71,5,5,'#f2c14e');for(let k=0;k<4;k++)r(33+k*4,88+(k>1?2:0),2,5-(k>1?2:0),['#3b6fd1','#ee7ab4','#f2c14e','#2db3a6'][k]);r(20,98,4,10,'#5e3f28');r(56,98,4,10,'#5e3f28');
  /* saplings, held by three posts each */
  for(const px of[92,152]){r(px,62,3,42,'#8a6142');for(const d of[-9,9]){r(px+d,82,3,24,'#cc9450');r(px+d,82,1,24,'#e8c088')}r(px-8,87,20,2,'#5e3f28');r(px-7,50,17,11,'#52a84a');r(px-4,46,11,6,'#94d26a');r(px-10,55,6,5,'#3d6b34');r(px+8,56,6,4,'#3d6b34')}
  /* the lawn: one strip laid, three still rolled up, a label on each */
  r(176,112,80,8,'#52a84a');r(176,112,80,2,'#94d26a');r(176,119,80,2,'#6e4a24');speckle(r,rnd,177,114,76,5,['#3d6b34','#94d26a'],36);
  for(const[px,py]of[[196,98],[214,98],[205,87]] as [number,number][]){box(r,px,py,16,13,'#3d6b34');r(px+1,py,14,2,'#94d26a');r(px+4,py+4,8,6,'#6e4a24');r(px+6,py+6,4,2,'#52a84a')}r(229,103,9,6,'#fbf7ee');r(231,105,5,1,'#474d58')}});
/* R5 part 2 (22.12.2026): the two Weinburging faction areas */
Object.assign(BGW,{
 /* Hedge Close: the lane runs between two hedges cut like walls, the rules on a board, a trampoline net looking over the top, a gravel garden with one round tree */
 w_hedge(r,x,rnd){bands(r,['#7fb0d0','#a8d6ff','#bdf2e6','#fbf7ee'],0,56);for(const[cx,cy]of[[60,8],[196,14]] as [number,number][]){r(cx,cy,30,4,'#fbf7ee');r(cx+7,cy-3,14,3,'#fbf7ee');r(cx,cy+4,30,1,'#c9ced6')}
  /* the roofs behind the hedge: one tile, one chimney, one satellite dish that needed a vote */
  for(let k=0;k<4;k++){const px=k*66-6;box(r,px,34,54,34,'#f4efe6');for(let i=0;i<19;i++)r(px-4+i,33-i,62-2*i,1,i%4===3?'#97242c':'#c8323b');r(px-4,33,62,2,'#97242c');r(px+38,12,6,14,'#7d7267');r(px+37,11,8,2,'#4f463e');for(const wx of[7,34]){r(px+wx-1,39,13,11,'#c9ced6');r(px+wx,40,11,9,'#4a7ea6');r(px+wx,40,5,3,'#a8d6ff');r(px+wx+5,40,1,9,'#c9ced6')}}
  r(80,24,9,7,'#d8ccbf');r(82,26,5,3,'#a99b8b');r(84,31,1,5,'#474d58');r(104,41,5,8,'#ee7ab4');
  /* the trampoline: only its net and one shoe are to be seen */
  for(const px of[196,212,228,244])r(px,30,2,30,'#2b2f36');r(196,30,50,1,'#3b6fd1');for(let y=34;y<58;y+=4)r(197,y,48,1,'#6c7380');box(r,196,54,50,5,'#3b6fd1');r(216,45,6,4,'#f2c14e');
  /* the hedge: dead level, a string along the top, two gates with a letterbox each */
  box(r,0,56,256,40,'#3d6b34');r(0,56,256,3,'#94d26a');speckle(r,rnd,0,60,256,34,['#2e4a2b','#5a8a44','#5a8a44'],210);for(let i=0;i<256;i+=17)r(i,59,1,37,'#2e4a2b');r(0,53,256,1,'#e8636d');for(const px of[1,127,253])r(px,49,2,9,'#a0703a');
  for(const[px,n]of[[26,1],[168,3]] as [number,number][]){r(px,59,28,37,'#d8ccbf');r(px,59,28,2,'#a99b8b');for(let i=0;i<6;i++){r(px+2+i*4,66,3,30,'#fbf7ee');r(px+3+i*4,64,1,2,'#fbf7ee')}r(px+1,72,26,2,'#c9ced6');r(px+1,86,26,2,'#c9ced6');
   box(r,px+33,66,17,12,'#c9ced6');r(px+35,69,13,2,'#2b2f36');r(px+36,73,8,3,'#f2c14e');r(px+40,78,3,18,'#6c7380');box(r,px-12,68,9,9,'#2c4ba6');r(px-10,70,1,5,'#fbf7ee');for(let k=0;k<n;k++)r(px-8+k*2,70+k,1,5-k,'#fbf7ee')}
  /* the rules of the close: eleven of them, the last three underlined */
  box(r,88,60,52,33,'#a0703a');r(91,63,46,27,'#fbf7ee');r(95,65,38,3,'#2e7a3e');for(let k=0;k<6;k++){r(94,71+k*3,2,1,'#c8323b');r(98,71+k*3,35-(k*11)%17,1,k>3?'#c8323b':'#6c7380')}r(94,93,4,9,'#5e3f28');r(130,93,4,9,'#5e3f28');
  /* the lane: grey cobbles in a pattern that was voted on, a chalk line for the parking */
  floorP(r,'#a99b8b','#7d7267',true,128,24,16);speckle(r,rnd,0,BGW_FL+2,256,46,['#d8ccbf','#c9ced6'],80);r(0,97,256,2,'#d8ccbf');for(let i=0;i<256;i+=14)r(i,109,8,1,'#fbf7ee');
  /* a front garden made of gravel: raked, one round tree, one granite ball, a lawn mower's own parking space */
  box(r,0,118,70,22,'#c9ced6');speckle(r,rnd,2,120,66,17,['#9aa3ad','#fbf7ee','#6c7380'],90);r(15,108,3,20,'#8a6142');r(8,94,17,15,'#2e7a3e');r(6,97,21,9,'#2e7a3e');r(9,95,10,5,'#52a84a');box(r,42,115,15,14,'#6c7380');r(45,117,4,3,'#c9ced6');
  box(r,206,120,44,18,'#5a8a44');r(206,120,44,2,'#94d26a');for(let i=210;i<248;i+=8)r(i,122,4,15,'#52a84a');r(222,113,12,8,'#fbf7ee');r(224,115,8,1,'#c8323b');r(224,117,6,1,'#6c7380');r(227,121,2,9,'#a0703a')},
 /* Show Home Park: four houses for four lives, flags, a balloon arch over the path, price signs on everything, the crane of phase three behind it */
 w_show(r,x,rnd){bands(r,['#3b6fd1','#6fa0f0','#a8d6ff','#fbf7ee'],0,60);for(const[cx,cy]of[[14,9],[138,5]] as [number,number][]){r(cx,cy,38,5,'#fbf7ee');r(cx+9,cy-4,17,4,'#fbf7ee');r(cx,cy+5,38,1,'#c9ced6')}
  r(118,2,4,60,'#f2c14e');for(let y=6;y<60;y+=6)r(119,y,2,1,'#806418');r(66,2,84,4,'#f2c14e');r(66,5,84,1,'#c49a22');r(78,6,1,12,'#1b1b22');box(r,73,18,12,5,'#c8323b');
  r(0,58,256,38,'#94d26a');speckle(r,rnd,0,60,256,34,['#52a84a','#d2efa6'],110);
  /* house one: a white cube with a flat roof, for people who own one chair */
  box(r,4,34,52,52,'#fbf7ee');box(r,-2,32,64,7,'#474d58');r(9,44,28,20,'#2f5a7a');r(9,44,28,1,'#a8d6ff');r(18,44,1,20,'#c9ced6');r(28,44,1,20,'#c9ced6');r(11,47,3,8,'#7fb0d0');box(r,42,56,11,30,'#9a6dcf');r(50,71,1,3,'#f2c14e');r(9,70,28,4,'#c9ced6');
  /* house two: the classic, with a painted cat in the window */
  box(r,72,42,46,44,'#faea9c');for(let i=0;i<18;i++)r(67+i,41-i,56-2*i,1,i%4===3?'#1b2550':'#2c4ba6');r(67,41,56,2,'#1b2550');for(const wx of[76,102]){r(wx-1,48,13,12,'#fbf7ee');r(wx,49,11,10,'#4a7ea6');r(wx,49,4,3,'#a8d6ff');r(wx+5,49,1,10,'#fbf7ee')}r(104,54,4,5,'#1b1b22');r(104,53,1,1,'#1b1b22');r(107,53,1,1,'#1b1b22');box(r,90,62,11,24,'#c8323b');r(98,74,1,2,'#f2c14e');
  /* house three: a chalet, forty metres above sea level */
  box(r,136,46,46,40,'#a0703a');for(let y=50;y<86;y+=5)r(136,y,46,1,'#6e4a24');for(let i=0;i<15;i++)r(128+i,45-i,62-2*i,1,i%4===3?'#cc6526':'#f09440');r(128,45,62,2,'#cc6526');box(r,138,58,42,5,'#cc9450');for(let i=140;i<178;i+=5)r(i,58,2,5,'#6e4a24');for(let i=140;i<178;i+=6)r(i,55,4,3,i%4?'#c8323b':'#ee7ab4');r(142,48,10,7,'#a8d6ff');r(166,48,10,7,'#a8d6ff');box(r,153,66,12,20,'#5e3f28');
  /* house four: pink, with two columns that hold nothing up */
  box(r,202,42,50,44,'#f9c2dc');for(let i=0;i<12;i++)r(196+i*2,41-i,62-4*i,1,i%4===3?'#1d4a30':'#2e7a3e');r(196,41,62,2,'#1d4a30');for(const wx of[207,238]){r(wx-1,49,11,14,'#fbf7ee');r(wx,50,9,12,'#4a7ea6');r(wx,50,4,4,'#a8d6ff')}box(r,221,56,13,30,'#fbf7ee');r(223,60,9,26,'#2db3a6');for(const px of[217,235]){r(px,50,4,36,'#fbf7ee');r(px+3,50,1,36,'#d8ccbf');r(px-1,49,6,2,'#f4efe6')}
  /* a flag for each house, a price for each flag */
  ([[62,'#9a6dcf'],[126,'#f2c14e'],[192,'#ee7ab4']] as [number,string][]).forEach(([px,c])=>{r(px,24,1,68,'#c9ced6');r(px+1,25,9,16,c);r(px+3,29,5,2,'#fbf7ee');r(px+3,33,4,1,'#fbf7ee');box(r,px-6,78,14,10,'#fbf7ee');r(px-4,80,10,1,'#c8323b');r(px-4,83,7,1,'#6c7380');r(px,88,1,8,'#6c7380')});
  /* paved ground, a red carpet to every door, confetti from the opening */
  floorP(r,'#f4efe6','#c9ced6',true,128,30,28);for(const[px,w]of[[41,14],[89,13],[152,14],[220,15]] as [number,number][])for(let y=86;y<106;y++){r(px-fl((y-86)*.35),y,w+fl((y-86)*.7),1,y%6===5?'#97242c':'#c8323b')}
  r(0,106,256,2,'#d8ccbf');for(let i=0;i<70;i++)r(fl(rnd()*254),109+fl(rnd()*34),2,1,['#ee7ab4','#f2c14e','#9a6dcf','#2db3a6'][i%4]);
  /* a sales counter that is also a cake, and a bunch of balloons that is waiting for a customer */
  box(r,6,114,44,22,'#9a6dcf');box(r,3,110,50,5,'#fbf7ee');r(12,120,32,3,'#fbf7ee');r(12,126,20,2,'#cdb2f0');for(let k=0;k<4;k++)r(9+k*7,106-k%2,5,4+k%2,['#94d26a','#fbf7ee','#f2c14e','#fbf7ee'][k]);r(41,103,6,7,'#c8323b');
  for(const[px,py,c]of[[228,98,'#ee7ab4'],[238,94,'#f2c14e'],[246,101,'#9a6dcf'],[236,105,'#2db3a6']] as [number,number,string][]){r(px,py,8,9,c);r(px+1,py-1,6,11,c);r(px+2,py+1,2,3,'#fbf7ee')}for(let k=0;k<4;k++)r(239+(k%2),114+k*4,1,4,'#474d58');box(r,234,129,12,7,'#474d58')}});
/* R5 part 3 (22.12.2026): the two Weinburging faction second areas */
Object.assign(BGW,{
 /* the Bin Shed from the inside: larch slats with the evening sun between them, forty numbered bins, the rules once more, chairs for the tenth meeting */
 w_bins(r,x,rnd){r(0,0,256,96,'#faea9c');r(0,0,256,40,'#f9c486');
  for(let i=0;i<256;i+=12){r(i,10,9,86,'#a0703a');r(i,10,2,86,'#cc9450');r(i+8,10,1,86,'#6e4a24')}for(const y of[24,70]){r(0,y,256,4,'#8a6142');r(0,y+4,256,1,'#5e3f28');for(let i=4;i<256;i+=12)r(i,y+1,1,1,'#c9ced6')}
  /* the roof: beams, a skylight, a little of the green roof coming through on purpose */
  r(0,0,256,11,'#5e3f28');r(0,10,256,2,'#3e2a1f');for(let i=10;i<256;i+=40)box(r,i,0,8,16,'#8a6142');box(r,98,0,60,8,'#a8d6ff');for(let i=112;i<158;i+=15)r(i,0,1,8,'#fbf7ee');for(let i=0;i<14;i++){const px=fl(rnd()*92)+(i%2?162:0);r(px,11,2,3+fl(rnd()*6),i%3?'#52a84a':'#94d26a')}
  x.fillStyle='rgba(250,234,156,.16)';x.beginPath();x.moveTo(98,8);x.lineTo(158,8);x.lineTo(196,144);x.lineTo(72,144);x.fill();
  /* the board: which bin goes out when, in four colours, corrected by hand */
  box(r,96,20,64,36,'#fbf7ee');r(96,20,64,6,'#2e7a3e');r(100,22,34,2,'#fbf7ee');for(let y=0;y<4;y++)for(let i=0;i<8;i++)r(100+i*7,29+y*6,5,4,['#52a84a','#3b6fd1','#f2c14e','#c9ced6','#8a6142'][(i*3+y*2)%5]);for(let k=0;k<11;k++){r(121+k,34+k,2,1,'#c8323b');r(132-k,34+k,2,1,'#c8323b')}
  /* photographs of the wrong things in the wrong bins, with a question mark */
  for(const[px,c]of[[22,'#f9c486'],[44,'#a8d6ff'],[194,'#d2efa6'],[216,'#f9c2dc']] as [number,string][]){box(r,px,33,17,20,'#fbf7ee');r(px+2,35,12,10,c);r(px+5,38,5,6,'#474d58');r(px+7,47,2,3,'#c8323b');r(px+8,32,1,2,'#c8323b')}
  /* the bins, one per house, all of them locked; one lid is up */
  for(let k=0;k<8;k++){const px=2+k*32,c=['#2e7a3e','#3b6fd1','#c49a22','#474d58'][k%4];r(px+3,66,22,33,shd(c));box(r,px+1,64,26,31,c);if(k===5){r(px+2,46,24,17,shd(c));r(px+2,46,24,2,lit(c));r(px+3,63,22,3,'#1b1b22');r(px+7,59,8,5,'#e8c088')}else{box(r,px-1,59,30,6,lit(c));r(px+9,57,10,2,'#2b2f36')}
   r(px+8,71,12,11,'#fbf7ee');const n=[2,4,6,8,1,3,5,7][k];for(let i=0;i<n;i++)r(px+10+(i%4)*2,73+fl(i/4)*4,1,3,'#1b1b22');r(px+21,66,5,5,'#f2c14e');r(px+23,68,1,2,'#1b1b22');for(const w of[3,20]){r(px+w,93,6,6,'#1b1b22');r(px+w+2,95,2,2,'#9aa3ad')}}
  floorP(r,'#a99b8b','#7d7267',true,128,34,26);speckle(r,rnd,0,BGW_FL+3,256,44,['#d8ccbf','#8e8378'],60);
  /* stripes of light between the slats, a line nobody may cross with a bin that is not theirs */
  x.fillStyle='rgba(250,234,156,.22)';for(let k=0;k<9;k++){x.beginPath();x.moveTo(k*30,100);x.lineTo(k*30+5,100);x.lineTo(k*30-20,144);x.lineTo(k*30-30,144);x.fill()}r(0,102,256,2,'#f2c14e');for(let i=0;i<256;i+=14)r(i,102,6,2,'#474d58');
  /* chairs in a half circle, a table with the minutes and a very small bell */
  for(const[px,py]of[[10,112],[34,118],[196,118],[222,112]] as [number,number][]){r(px,py-10,2,22,'#d8ccbf');r(px,py-10,14,2,'#fbf7ee');r(px+2,py-7,11,6,'#fbf7ee');box(r,px,py,16,4,'#fbf7ee');r(px+14,py+3,2,10,'#c9ced6');r(px+1,py+11,2,3,'#c9ced6')}
  box(r,102,116,52,5,'#cc9450');r(106,121,3,16,'#8a6142');r(147,121,3,16,'#8a6142');box(r,110,110,18,6,'#fbf7ee');r(112,112,12,1,'#474d58');r(134,111,8,5,'#f2c14e');r(137,109,2,2,'#c49a22');
  for(const[px,py,c]of[[66,130,'#3b6fd1'],[84,137,'#fbf7ee'],[178,134,'#e8c088']] as [number,number,string][]){r(px,py,9,4,c);r(px+2,py+1,4,1,'#474d58')}},
 /* Phase Two: brick shells without roofs behind scaffolding, windows with nothing in them, the crane, a hole with rain water, pallets and a sign with the finished picture */
 w_shell(r,x,rnd){bands(r,['#4a7ea6','#7fb0d0','#a8d6ff','#f4efe6'],0,64);for(const[cx,cy]of[[96,12],[10,24]] as [number,number][]){r(cx,cy,44,5,'#fbf7ee');r(cx+10,cy-4,20,4,'#fbf7ee');r(cx,cy+5,44,1,'#c9ced6')}
  /* the crane, right over everything, with a whole bathroom on the hook */
  for(let y=4;y<70;y+=8){r(206,y,1,8,'#c49a22');for(let k=0;k<8;k++)r(200+k,y+k,1,1,'#806418')}r(199,2,2,70,'#f2c14e');r(207,2,2,70,'#c49a22');r(108,4,146,3,'#f2c14e');r(108,9,146,1,'#c49a22');for(let i=108;i<252;i+=8)r(i,6,1,3,'#c49a22');box(r,198,10,13,11,'#fbf7ee');r(200,12,7,5,'#2f5a7a');box(r,238,10,14,9,'#6c7380');r(126,10,1,14,'#1b1b22');box(r,117,24,20,12,'#fbf7ee');r(119,27,7,6,'#a8d6ff');r(129,30,6,4,'#c9ced6');
  r(0,62,256,34,'#8a6142');speckle(r,rnd,0,64,256,30,['#6e4a24','#a0703a'],120,3,1);
  /* two shells: orange brick, concrete ceiling, openings where the light will be extra */
  for(const[px,w,top]of[[8,82,34],[146,74,44]] as [number,number,number][]){box(r,px,top,w,94-top,'#cc6526');for(let y=top+4;y<92;y+=5)for(let i=(y%2)*4;i<w-3;i+=9)r(px+i,y,8,1,'#8a3d16');r(px-2,top+24,w+4,4,'#c9ced6');r(px-2,top+27,w+4,1,'#6c7380');
   for(const wx of[8,w-26])for(const wy of[top+7,top+33]){if(wy>84)continue;r(px+wx-1,wy-2,20,2,'#d8ccbf');r(px+wx,wy,18,13,'#262a30');r(px+wx+2,wy+2,6,1,'#474d58')}r(px+(w>>1)-6,94-26,13,26,'#262a30');r(px+(w>>1)-8,94-28,17,2,'#d8ccbf');
   for(let i=4;i<w;i+=13){r(px+i,top-7,1,8,'#9aa3ad');r(px+i+1,top-5+(i%3),1,6,'#cc6526')}
   /* scaffolding: poles, boards, a green net on one side */
   for(let i=-4;i<w+5;i+=22){r(px+i,top-6,2,102-top,'#c9ced6');r(px+i+1,top-6,1,102-top,'#6c7380')}for(const y of[top+14,top+40])if(y<92){r(px-5,y,w+10,3,'#cc9450');r(px-5,y+3,w+10,1,'#6e4a24');r(px-5,y-7,w+10,1,'#c9ced6')}}
  x.fillStyle='rgba(46,122,62,.45)';x.fillRect(190,38,34,58);for(let y=40;y<94;y+=4)r(190,y,34,1,'#52a84a');
  /* the board between them: what it is going to look like, and when (corrected) */
  box(r,98,52,38,28,'#fbf7ee');r(101,55,32,14,'#a8d6ff');r(101,65,32,4,'#94d26a');r(110,60,12,7,'#fbf7ee');for(let i=0;i<6;i++)r(108+i,60-i,16-2*i,1,'#c8323b');r(101,72,18,2,'#474d58');r(101,72,18,1,'#c8323b');r(121,72,11,3,'#c8323b');r(103,80,2,16,'#8a6142');r(129,80,2,16,'#8a6142');
  /* the ground: mud, tyre tracks, planks to walk on, a hole full of rain */
  r(0,BGW_FL,256,144-BGW_FL,'#8a6142');r(0,BGW_FL,256,2,'#a0703a');speckle(r,rnd,0,BGW_FL+2,256,46,['#6e4a24','#a0703a','#7d7267'],130,3,1);for(const y of[112,120])for(let i=0;i<256;i+=8){r(i,y,5,2,'#6e4a24');r(i+2,y+2,4,1,'#5e3f28')}
  r(58,128,62,9,'#4a7ea6');r(64,126,48,2,'#4a7ea6');r(66,137,44,2,'#4a7ea6');r(70,129,26,1,'#a8d6ff');r(84,132,20,1,'#7fb0d0');box(r,126,104,74,5,'#cc9450');for(let i=132;i<198;i+=16)r(i,106,8,1,'#a0703a');
  /* a pallet of bricks, cement bags, one helmet nobody has come back for */
  for(let y=0;y<4;y++)for(let i=0;i<5;i++)box(r,212+i*8,102+y*5,8,5,(i+y)%3?'#c8323b':'#97242c');r(210,122,44,3,'#cc9450');for(const px of[212,230,248])r(px,125,4,4,'#a0703a');
  for(const[px,py]of[[8,122],[20,122],[14,115]] as [number,number][]){box(r,px,py,15,7,'#d8ccbf');r(px+4,py+2,7,2,'#2c4ba6')}r(150,126,14,5,'#fbf7ee');r(152,123,10,4,'#fbf7ee');r(148,131,18,2,'#c9ced6')}});
/* R5 part 5 (22.12.2026): the Weinburging grounds against the beaten faction */
Object.assign(BGW,{
 /* the Quiet Playground after five: a low sun, the same red roofs behind the fence, eleven signs, one swing, the slide, the wooden dragon, a sandpit that has been raked */
 w_play(r,x,rnd){bands(r,['#6fa0f0','#a8d6ff','#f9c2dc','#f9c486'],0,60);r(26,30,16,16,'#faea9c');r(29,27,10,22,'#faea9c');glow(x,34,38,36,'rgba(250,234,156,.14)');
  for(const[cx,cy,w]of[[70,10,42],[176,18,34]] as [number,number,number][]){r(cx,cy,w,4,'#fbf7ee');r(cx+7,cy-3,w-18,3,'#fbf7ee');r(cx+3,cy+4,w-8,1,'#f9c2dc')}
  for(let k=0;k<6;k++){const px=4+k*44;r(px,52,30,18,'#f4efe6');for(let i=0;i<10;i++)r(px-3+i,51-i,36-2*i,1,i%3?'#c8323b':'#97242c');r(px+5,56,6,6,'#7fb0d0');r(px+19,56,6,6,'#7fb0d0')}
  /* the hedge at exactly one height, then the fence with its gate */
  r(0,62,256,34,'#3d6b34');r(0,62,256,2,'#94d26a');speckle(r,rnd,0,65,256,30,['#2e4a2b','#5a8a44'],130,2,1);for(let i=0;i<256;i+=7){r(i,68,2,28,'#c9ced6');r(i+2,69,1,27,'#6c7380')}r(0,72,256,2,'#c9ced6');r(0,88,256,2,'#9aa3ad');
  /* signs: a row of them, every one with something crossed out */
  for(const[px,py,c]of[[8,50,'#c8323b'],[34,56,'#3b6fd1'],[104,48,'#c8323b'],[132,55,'#f2c14e'],[236,50,'#c8323b']] as [number,number,string][]){r(px+7,py+14,2,96-py-14,'#6c7380');box(r,px,py,17,15,'#fbf7ee');r(px+2,py+2,13,3,c);r(px+3,py+7,11,1,'#474d58');r(px+3,py+9,8,1,'#474d58');for(let k=0;k<8;k++)r(px+4+k,py+6+(k>>1)+1,1,1,'#c8323b')}
  /* the one swing, moving a little */
  for(let k=0;k<44;k++){r(58-(k>>3),52+k,2,1,'#c8323b');r(96+(k>>3),52+k,2,1,'#97242c')}box(r,56,49,44,4,'#c8323b');for(let k=0;k<30;k++){r(72+(k>>3),53+k,1,1,k%2?'#474d58':'#c9ced6');r(84+(k>>3),53+k,1,1,k%2?'#474d58':'#c9ced6')}box(r,73,83,18,3,'#a0703a');
  /* the slide with its tower */
  for(const px of[156,174]){r(px,44,3,54,'#3b6fd1');r(px+2,44,1,54,'#2c4ba6')}for(let y=52;y<96;y+=8)r(159,y,15,2,'#2c4ba6');for(let i=0;i<9;i++)r(153+i,43-i,27-2*i,1,i%3?'#c8323b':'#e8636d');for(let k=0;k<46;k++){r(152-k,54+k,9,3,'#f2c14e');r(152-k,54+k,2,2,'#f9c486')}r(98,99,18,3,'#f2c14e');
  /* the dragon, wood and old green paint, with the red card on its side */
  box(r,196,70,42,18,'#52a84a');box(r,188,52,20,14,'#52a84a');r(202,64,10,8,'#52a84a');for(let k=0;k<14;k++)r(236+(k>>1),72-k,5,2,'#2e7a3e');for(const px of[200,228])box(r,px,88,6,12,'#8a6142');for(let i=0;i<5;i++){r(206+i*7,66,5,4,'#f09440');r(207+i*7,64,3,2,'#f09440')}r(192,55,5,5,'#fbf7ee');r(192,57,2,3,'#1b1b22');r(188,62,14,2,'#1b1b22');for(let i=0;i<4;i++)r(189+i*3,62,1,2,'#fbf7ee');box(r,212,74,14,10,'#fbf7ee');r(213,74,12,3,'#c8323b');for(const[px,py]of[[200,78],[230,76],[206,84]] as [number,number][])r(px,py,3,3,'#2db3a6');
  /* sand, raked in straight lines by somebody who enjoyed it */
  r(0,BGW_FL,256,144-BGW_FL,'#e8c088');r(0,BGW_FL,256,3,'#b58a62');for(let y=104;y<144;y+=6)for(let i=0;i<256;i+=4)r(i,y+((i>>4)%2),3,1,'#cc9450');speckle(r,rnd,0,BGW_FL+4,256,42,['#f6d8bc','#cc9450'],90,2,1);
  /* a castle with a hedge round it, a bucket, a spade, a lonely glove; a kerb with the opening hours */
  box(r,22,116,30,12,'#cc9450');for(let i=0;i<4;i++)r(23+i*8,112,5,4,'#cc9450');r(34,121,6,7,'#6e4a24');r(36,104,1,9,'#5e3f28');r(37,104,6,4,'#c8323b');r(18,126,38,3,'#5a8a44');
  box(r,206,118,14,12,'#c8323b');r(204,116,18,3,'#e8636d');r(208,112,10,1,'#9aa3ad');for(let k=0;k<14;k++)r(226+k,130-k,2,2,'#3b6fd1');r(224,130,6,6,'#3b6fd1');r(116,132,8,6,'#ee7ab4');r(117,129,1,3,'#ee7ab4');r(120,128,1,4,'#ee7ab4')},
 /* Plots 41 to 96: a field cut up with string, boards that say SOLD, pegs with ribbons, the site office container, the crane and the farm on the horizon */
 w_plots(r,x,rnd){bands(r,['#3b6fd1','#6fa0f0','#a8d6ff','#f4efe6'],0,56);for(const[cx,cy,w]of[[16,14,48],[108,8,36],[196,24,44]] as [number,number,number][]){r(cx,cy,w,4,'#fbf7ee');r(cx+8,cy-4,w-20,4,'#fbf7ee');r(cx+3,cy+4,w-8,1,'#c9ced6')}
  /* the horizon: finished rows, the crane, the last farm with its field */
  for(let k=0;k<7;k++){const px=k*17;r(px,50,13,9,'#f4efe6');for(let i=0;i<5;i++)r(px-1+i,49-i,15-2*i,1,'#c8323b');r(px+3,53,3,3,'#7fb0d0')}
  r(150,10,3,50,'#f2c14e');for(let y=12;y<58;y+=5){r(150,y,3,1,'#806418')}r(112,11,74,3,'#f2c14e');r(178,14,8,6,'#474d58');r(122,14,1,16,'#1b1b22');box(r,117,30,11,6,'#c8323b');
  r(196,50,60,10,'#c49a22');for(let i=196;i<256;i+=4)r(i,50,1,10,'#806418');box(r,210,40,24,12,'#d8ccbf');for(let i=0;i<8;i++)r(207+i,40-i,30-2*i,1,'#5e3f28');box(r,238,36,8,16,'#9aa3ad');
  /* the field itself */
  for(let i=0;i<256;i++){const y=60-Math.round(Math.sin(i/256*Math.PI*1.5)*3);r(i,y,1,96-y,'#5a8a44');r(i,y,1,2,'#94d26a')}speckle(r,rnd,0,66,256,30,['#3d6b34','#52a84a','#8a6142'],120,2,1);
  /* string and pegs, narrower at the back */
  for(const[y,s,h]of[[66,22,5],[76,34,8],[89,48,11]] as number[][]){for(let i=0;i<256;i+=2)r(i,y+((i>>4)%2),2,1,'#fbf7ee');for(let i=(y*5)%s;i<256;i+=s){box(r,i,y-3,2,h,'#b58a62');r(i,y-3,3,2,'#c8323b')}}for(let k=0;k<7;k++)for(let y=66;y<96;y+=2)r(128+Math.round((k*36-108)*(y-30)/48),y,1,1,'#fbf7ee');
  /* the boards */
  for(const[px,py]of[[14,58],[94,64],[196,60]] as [number,number][]){box(r,px+15,py+14,4,24,'#8a6142');box(r,px,py,35,18,'#fbf7ee');r(px+1,py+1,33,4,'#3b6fd1');r(px+1,py+7,33,9,'#c8323b');for(let i=0;i<4;i++){r(px+5+i*7,py+9,5,5,'#fbf7ee');r(px+7+i*7,py+11,2,1,'#c8323b')}}
  /* the site office: a container, a window with a printer that will not stop, a plant */
  box(r,136,60,48,30,'#c9ced6');for(let i=138;i<184;i+=4)r(i,62,1,27,'#9aa3ad');box(r,141,66,18,12,'#faea9c');r(144,71,11,6,'#474d58');r(146,68,7,4,'#fbf7ee');box(r,166,66,12,24,'#2c4ba6');r(175,78,2,2,'#f2c14e');r(136,57,48,3,'#6c7380');r(158,84,5,6,'#cc6526');r(156,77,9,7,'#2e7a3e');for(let i=0;i<5;i++)r(144+i*3,79+i*3,8,4,i%2?'#f4efe6':'#fbf7ee');
  r(0,BGW_FL,256,144-BGW_FL,'#5a8a44');r(0,BGW_FL,256,2,'#94d26a');speckle(r,rnd,0,BGW_FL+3,256,44,['#3d6b34','#52a84a','#94d26a'],130,3,1);
  /* wheel ruts full of rain, the chalk outline of a living room, a sofa mark, the string right at your feet */
  for(let i=0;i<256;i+=2){const y=112+Math.round(Math.sin(i/30)*2);r(i,y,2,4,'#8a6142');r(i,y+9,2,4,'#6e4a24')}r(40,113,30,2,'#7fb0d0');r(168,122,26,2,'#7fb0d0');
  r(84,128,76,1,'#fbf7ee');r(78,140,88,1,'#fbf7ee');for(let y=128;y<141;y++){r(84-((y-128)>>1),y,1,1,'#fbf7ee');r(160+((y-128)>>1),y,1,1,'#fbf7ee')}r(108,131,24,5,'#94d26a');r(110,132,20,3,'#5a8a44');
  for(const px of[18,226]){box(r,px,118,4,18,'#b58a62');r(px,118,5,4,'#c8323b');r(px+5,119,7,2,'#e8636d')}for(let i=22;i<226;i++)r(i,122+Math.round(Math.sin((i-22)/204*Math.PI)*5),1,1,'#fbf7ee')}});
/* R5 part 6 (22.12.2026): the second Weinburging grounds against the beaten faction */
Object.assign(BGW,{
 /* the Community Room, evening: strip lights, notices, a lectern with a microphone nobody stands at, cake and coffee, the cold radiator's place under the window, rows of chairs and one chair turned round */
 w_room(r,x,rnd){r(0,0,256,96,'#f4efe6');for(let i=0;i<256;i+=32)r(i,0,1,60,'#d8ccbf');r(0,60,256,36,'#a99b8b');r(0,59,256,2,'#7d7267');for(let i=6;i<256;i+=16)r(i,64,10,28,'#d8ccbf');
  /* dropped ceiling, strip lights, the last one half dead */
  r(0,0,256,6,'#d8ccbf');for(let i=0;i<256;i+=20)r(i,0,1,6,'#a99b8b');for(const lx of[26,106,186]){box(r,lx,4,44,4,lx===186?'#c9ced6':'#fbf7ee');if(lx!==186)glow(x,lx+22,10,34,'rgba(250,234,156,.18)')}
  /* two windows on the close: hedges at one height, a gnome looking in */
  for(const px of[6,206]){box(r,px,16,44,32,'#6c7380');r(px+3,19,38,26,'#1b2550');for(let i=0;i<3;i++){r(px+5+i*12,28,10,9,'#262a30');r(px+4+i*12,26,12,2,'#5c1a24');r(px+8+i*12,31,3,3,i===1?'#f2c14e':'#34373c')}r(px+3,37,38,8,'#2e4a2b');r(px+3,37,38,1,'#3d6b34');r(px+21,19,2,26,'#6c7380');r(px-2,48,48,3,'#fbf7ee')}
  r(236,31,5,3,'#c8323b');r(237,29,3,2,'#c8323b');r(236,34,5,3,'#e8b48c');r(236,37,5,4,'#3b6fd1');
  /* a banner with a full sentence on it, and the notices */
  box(r,58,12,140,13,'#2e7a3e');for(let i=0,px=64;px<190;i++){const w=[7,4,9,5,11,6][i%6];r(px,16,w,2,'#fbf7ee');r(px,20,Math.max(3,w-2),1,'#94d26a');px+=w+3}
  for(let k=0;k<8;k++){const px=60+k*17,py=30+(k*7)%4;box(r,px,py,13,17,k%3?'#fbf7ee':'#faea9c');r(px+2,py+3,9,2,'#c8323b');for(let y=py+7;y<py+15;y+=2)r(px+2,y,5+(y*3)%5,1,'#7d7267');r(px+6,py,1,2,'#3b6fd1')}
  /* lectern, microphone, one sheet of paper */
  box(r,116,62,24,34,'#8a6142');r(118,66,20,26,'#5e3f28');r(122,70,12,12,'#94d26a');r(124,72,8,8,'#2e7a3e');box(r,112,58,32,5,'#b58a62');r(121,56,13,3,'#fbf7ee');for(let k=0;k<9;k++)r(136-(k>>1),58-k,1,1,'#1b1b22');box(r,129,46,5,5,'#474d58');
  /* cake and coffee on paper cloth */
  box(r,164,68,70,5,'#fbf7ee');for(let i=164;i<234;i+=6)r(i,73,4,5,'#fbf7ee');r(168,78,3,18,'#6c7380');r(228,78,3,18,'#6c7380');box(r,170,60,18,7,'#e8c088');r(172,61,4,3,'#5e3f28');r(180,63,5,2,'#5e3f28');box(r,196,54,12,14,'#9aa3ad');r(198,50,8,4,'#6c7380');r(194,62,2,3,'#1b1b22');for(let k=0;k<4;k++)r(212+k*5,63,4,5,'#fbf7ee');
  /* the coat rack */
  r(14,56,2,40,'#5e3f28');r(8,58,34,2,'#5e3f28');r(38,56,2,40,'#5e3f28');for(const[i,c]of[[10,'#2c4ba6'],[18,'#3d6b34'],[26,'#97242c'],[33,'#7d7267']] as [number,string][]){r(i,60,6,18,c);r(i+1,61,1,16,'#1b1b22')}
  /* parquet in herringbone, chalk marks where every chair belongs */
  r(0,BGW_FL,256,144-BGW_FL,'#cc9450');for(let y=BGW_FL;y<144;y+=6)for(let i=-((y/6|0)%2)*8;i<256;i+=16){r(i,y,15,1,'#a0703a');r(i,y,1,6,'#a0703a')}speckle(r,rnd,0,BGW_FL+2,256,44,['#b58a62','#e8c088'],70,3,1);
  /* the chairs: a full row at the back, two blocks in front, and the one that faces them */
  const chair=(px:number,py:number,c:string)=>{r(px+1,py+9,1,8,'#474d58');r(px+11,py+9,1,8,'#474d58');box(r,px,py,13,6,c);r(px+1,py+1,11,1,'#e8636d');box(r,px,py+8,13,3,c)};
  for(let k=0;k<13;k++)if(k<5||k>7)chair(4+k*19,100,'#97242c');for(let k=0;k<13;k++)if(k<4||k>8)chair(4+k*19,122,'#c8323b');
  box(r,120,106,16,4,'#f2c14e');r(121,110,2,12,'#474d58');r(133,110,2,12,'#474d58');r(120,96,2,11,'#c49a22');r(134,96,2,11,'#c49a22');box(r,119,95,18,7,'#f2c14e');r(122,97,12,2,'#1b1b22');glow(x,128,108,26,'rgba(250,234,156,.18)')},
 /* the Signing Room: two containers with a carpet, a wall-sized family, binders to the ceiling, a desk with a bowl of sweets, and a printer whose paper has crossed the whole room */
 w_sign(r,x,rnd){r(0,0,256,96,'#c9ced6');for(let i=0;i<256;i+=7){r(i,0,2,96,'#9aa3ad');r(i+2,0,1,96,'#f4efe6')}r(0,0,256,5,'#6c7380');r(0,90,256,6,'#474d58');r(126,5,4,85,'#6c7380');
  /* the photograph: a lawn, a sky, four people who are pleased with a key */
  box(r,8,12,80,50,'#5e3f28');r(11,15,74,14,'#6fa0f0');r(11,29,74,14,'#a8d6ff');r(20,18,14,2,'#fbf7ee');r(24,16,7,2,'#fbf7ee');
  r(11,43,74,16,'#94d26a');r(11,43,74,2,'#52a84a');r(60,24,20,19,'#fbf7ee');for(let i=0;i<7;i++)r(58+i,23-i,24-2*i,1,'#c8323b');r(67,33,6,10,'#5e3f28');
  for(const[px,h,c,hc]of[[18,26,'#3b6fd1','#5e3f28'],[29,24,'#ee7ab4','#cc9450'],[40,17,'#f2c14e','#5e3f28'],[49,14,'#2db3a6','#cc9450']] as [number,number,string,string][]){r(px,58-h+8,8,h-8,c);r(px+1,58-h,6,7,'#e8b48c');r(px+1,58-h-2,6,3,hc);r(px+2,58-h+5,4,1,'#fbf7ee')}r(37,38,4,2,'#f2c14e');
  /* a poster with one very large number */
  box(r,136,12,34,26,'#f2c14e');r(140,16,8,3,'#1b1b22');r(145,19,3,3,'#1b1b22');r(141,21,5,2,'#1b1b22');r(145,23,3,4,'#1b1b22');r(140,26,8,3,'#1b1b22');r(152,16,8,3,'#1b1b22');r(152,19,3,3,'#1b1b22');r(152,21,8,2,'#1b1b22');r(157,23,3,4,'#1b1b22');r(152,26,8,3,'#1b1b22');r(140,32,24,2,'#c8323b');
  /* binders */
  box(r,180,10,68,80,'#8a6142');for(let k=0;k<4;k++){r(183,13+k*19,62,16,'#3e2a1f');for(let i=0;i<10;i++){const c=['#2c4ba6','#2c4ba6','#c8323b','#474d58','#2e7a3e'][(i*3+k*2)%5];if(k===2&&i===6)continue;r(184+i*6,14+k*19,5,15,c);r(185+i*6,17+k*19,3,4,'#fbf7ee');r(186+i*6,25+k*19,1,1,'#c9ced6')}}
  /* the desk: contracts in four heights, a lamp, sweets, a pen on a chain */
  box(r,18,72,92,6,'#b58a62');r(20,78,88,3,'#8a6142');r(22,81,5,15,'#5e3f28');r(101,81,5,15,'#5e3f28');box(r,72,81,28,14,'#8a6142');r(84,86,5,2,'#f2c14e');for(const[px,h]of[[24,5],[40,11],[56,8]] as [number,number][])for(let k=0;k<h;k++)r(px+(k%3)-1,71-k,13,1,k%2?'#c9ced6':'#fbf7ee');r(25,68,6,1,'#c8323b');
  box(r,74,66,11,5,'#a8d6ff');for(let k=0;k<4;k++)r(75+k*2,64+(k%2),2,2,['#c8323b','#f2c14e','#52a84a','#ee7ab4'][k]);r(96,56,2,16,'#474d58');r(88,54,14,4,'#2e7a3e');glow(x,94,64,22,'rgba(250,234,156,.24)');r(104,70,6,1,'#1b1b22');
  /* the printer on its trolley */
  box(r,134,60,38,20,'#474d58');r(137,63,32,3,'#6c7380');r(138,70,30,4,'#1b1b22');r(162,66,3,2,'#94d26a');box(r,138,50,28,10,'#fbf7ee');r(136,80,3,14,'#6c7380');r(167,80,3,14,'#6c7380');r(134,86,38,2,'#6c7380');
  /* a carpet in company blue, and the plan: thirty-four years of paper so far */
  r(0,BGW_FL,256,144-BGW_FL,'#2c4ba6');r(0,BGW_FL,256,2,'#1b2550');speckle(r,rnd,0,BGW_FL+3,256,44,['#3b6fd1','#1b2550'],190,2,1);for(let i=12;i<256;i+=48)for(let y=104;y<144;y+=20){r(i,y,6,1,'#f2c14e');r(i+2,y-2,2,5,'#f2c14e')}
  for(let y=74;y<106;y++)r(142+((y>>2)%2),y,22,1,y%5?'#fbf7ee':'#a99b8b');for(let i=0;i<150;i++){const y=106+Math.round(Math.sin(i/14)*5+i/14),px=163-i;r(px,y,1,13,i%16?'#fbf7ee':'#c9ced6');if(i%16>3&&i%16<13){r(px,y+3,1,1,'#7d7267');r(px,y+6,1,1,'#7d7267');if(i%16>8)r(px,y+9,1,1,'#c8323b')}r(px,y+13,1,1,'#1b2550')}
  /* two chairs for buyers, low; a yucca in a bucket */
  for(const px of[176,206]){box(r,px,112,22,10,'#cc6526');box(r,px,124,24,7,'#cc6526');r(px+1,113,20,1,'#f09440');r(px+2,131,2,8,'#1b1b22');r(px+20,131,2,8,'#1b1b22')}box(r,238,118,13,16,'#9aa3ad');for(let k=0;k<7;k++){r(243-k,117-k*3,3,4,'#2e7a3e');r(244+(k>>1),116-k*3,2,4,'#52a84a');r(245+(k%4)*2,112-k*2,3,3,'#3d6b34')}}});
/* R5 part 8 (22.12.2026): the third Weinburging grounds against the beaten faction */
Object.assign(BGW,{
 /* the Neighbourhood Watch: the back gardens at night, one lit window per house with somebody in it, a hedge at exactly one height, the watch shed with eleven screens and thirteen editions of the House Rules, cameras that look at each other */
 w_watch(r,x,rnd){bands(r,['#1b1b22','#1b2550','#1f3a52','#2f5a7a'],0,60);for(let i=0;i<46;i++)r(fl(rnd()*254),fl(rnd()*30),1,1,i%4?'#c9ced6':'#fbf7ee');glow(x,226,14,24,'rgba(250,234,156,.22)');r(221,8,11,11,'#faea9c');r(219,10,15,7,'#faea9c');r(223,6,7,15,'#faea9c');r(225,10,3,2,'#f2c14e');r(222,14,2,2,'#f2c14e');
  /* the back row: the same house six times, each with one window lit and one head in it */
  for(let k=0;k<6;k++){const px=3+k*43,l=k%2;r(px,38,34,26,'#6c7380');r(px,38,2,26,'#9aa3ad');for(let i=0;i<13;i++)r(px-3+i,37-i,40-2*i,1,i%3===2?'#3e2a1f':'#5c1a24');r(px+25,25,4,8,'#474d58');
   for(const[d,on]of[[5,l],[20,1-l]] as number[][]){r(px+d-1,43,11,11,'#474d58');r(px+d,44,9,9,on?'#f2c14e':'#262a30');if(on){glow(x,px+d+4,48,13,'rgba(242,193,78,.22)');r(px+d+3,47,4,3,'#1b1b22');r(px+d+2,50,6,3,'#1b1b22');r(px+d,44,2,9,'#fbf7ee')}else r(px+d+4,44,1,9,'#474d58')}}
  /* the hedge, one metre twenty, not a leaf more; a ruler that says so */
  r(0,60,256,36,'#2e4a2b');r(0,60,256,2,'#3d6b34');speckle(r,rnd,0,63,256,30,['#3d6b34','#26331f','#1d4a30'],210,3,2);box(r,204,57,4,39,'#f2c14e');for(let y=60;y<96;y+=4)r(204,y,y%8?2:4,1,'#1b1b22');
  /* the shed, front open: screens, a map with pins, a shelf of thick books and one gap */
  glow(x,120,62,52,'rgba(168,214,255,.18)');for(let i=0;i<15;i++)r(68+i*3,38-i,104-6*i,1,i%4===3?'#26331f':'#1d4a30');box(r,72,39,96,57,'#5e3f28');for(let i=76;i<168;i+=8)r(i,40,1,55,'#3e2a1f');box(r,78,43,84,44,'#262a30');
  for(let k=0;k<11;k++){const px=81+(k%4)*13,py=45+(k>>2)*11;box(r,px,py,11,9,'#474d58');r(px+1,py+1,9,7,k===6?'#c8323b':'#a8d6ff');if(k===6){r(px+5,py+2,1,3,'#fbf7ee');r(px+5,py+6,1,1,'#fbf7ee')}else{r(px+1,py+5,9,3,'#2e7a3e');r(px+2+(k*3)%6,py+3,2,3,'#1b1b22')}}
  r(135,57,26,2,'#8a6142');r(135,73,26,2,'#8a6142');for(let k=0;k<7;k++)r(136+k*3,57-8-(k>>1),2,8+(k>>1),'#97242c');for(let k=0;k<6;k++)r(136+k*3,73-11-(k>>1),2,11+(k>>1),'#97242c');r(155,61,6,12,'#1b1b22');for(let k=0;k<13;k++)r(k<7?136+k*3:136+(k-7)*3,k<7?51:64,2,1,'#f2c14e');
  box(r,76,79,88,5,'#a0703a');box(r,98,71,6,8,'#177d7d');r(98,69,6,2,'#c9ced6');r(84,76,10,3,'#fbf7ee');r(110,75,7,4,'#c8323b');r(140,77,14,2,'#faea9c');
  /* cameras on poles; the left one watches the shed, the right one watches the left one */
  for(const[px,d]of[[42,1],[190,-1]] as number[][]){box(r,px,30,3,66,'#9aa3ad');box(r,px-6,24,15,7,'#c9ced6');r(d>0?px+9:px-9,25,3,5,'#1b1b22');r(px,26,2,2,'#c8323b');for(let k=0;k<20;k++){x.fillStyle='rgba(232,99,109,.07)';x.fillRect(d>0?px+12+k*2:px-12-k*2,27-(k>>1)+(k>>2),2,3+k)}}
  /* the sign with the eye */
  box(r,14,68,24,17,'#f2c14e');r(18,75,16,3,'#1b1b22');r(21,73,10,7,'#1b1b22');r(22,74,8,5,'#fbf7ee');r(25,74,3,5,'#2c4ba6');r(25,85,2,11,'#8a6142');
  r(0,BGW_FL,256,144-BGW_FL,'#26331f');r(0,BGW_FL,256,2,'#3d6b34');speckle(r,rnd,0,BGW_FL+3,256,44,['#2e4a2b','#3d6b34','#1d4a30'],150,3,1);
  /* light from the screens on the lawn, stepping stones, a camping chair with a blanket, a spotting scope, a gnome with a radio */
  for(let y=BGW_FL;y<134;y++){x.fillStyle='rgba(168,214,255,.08)';x.fillRect(84-(y-BGW_FL),y,72+(y-BGW_FL)*2,1)}for(let k=0;k<7;k++){const y=100+k*6,w=12+k*2;r(120-(w>>1)+((k%2)*10-5),y,w,3,'#7d7267');r(120-(w>>1)+((k%2)*10-5),y,w,1,'#a99b8b')}
  box(r,18,106,20,12,'#2c4ba6');box(r,16,118,24,4,'#3b6fd1');r(18,122,2,10,'#9aa3ad');r(36,122,2,10,'#9aa3ad');r(20,116,18,7,'#c8323b');for(let i=20;i<38;i+=4)r(i,116,1,7,'#f2c14e');
  for(let k=0;k<16;k++){r(222-(k>>1),114+k,1,1,'#9aa3ad');r(224,114+k,1,1,'#c9ced6');r(226+(k>>1),114+k,1,1,'#9aa3ad')}for(let k=0;k<16;k++)r(216+k,112-(k>>1),2,4,'#474d58');r(231,103,4,5,'#a8d6ff');
  box(r,196,120,9,10,'#3b6fd1');r(197,115,7,5,'#e8b48c');for(let i=0;i<6;i++)r(197+(i>>1),114-i,7-i,1,'#c8323b');r(198,119,5,4,'#fbf7ee');box(r,204,121,5,7,'#474d58');r(207,113,1,8,'#c9ced6')},
 /* the Keep-Off Green: the communal lawn at three in the morning. Dark house fronts with one light on, a chain on white posts, more signs than flowers, the sprinkler at work, square prints that stop in the middle */
 w_green(r,x,rnd){bands(r,['#1b1b22','#1b2550','#38215a','#2c4ba6'],0,52);for(let i=0;i<50;i++)r(fl(rnd()*254),fl(rnd()*26),1,1,i%4?'#c9ced6':'#fbf7ee');glow(x,34,15,22,'rgba(250,234,156,.2)');r(29,9,11,13,'#faea9c');r(27,11,15,9,'#faea9c');r(31,12,3,2,'#f2c14e');r(35,17,2,2,'#f2c14e');
  /* the row at the back: six times the same house, one window awake with somebody in it */
  for(let k=0;k<6;k++){const px=3+k*43;r(px,34,34,24,'#6c7380');r(px,34,2,24,'#9aa3ad');for(let i=0;i<13;i++)r(px-3+i,33-i,40-2*i,1,i%3===2?'#3e2a1f':'#5c1a24');r(px+25,21,4,8,'#474d58');for(const d of[5,20]){const on=k===3&&d===20;r(px+d-1,39,11,11,'#474d58');r(px+d,40,9,9,on?'#f2c14e':'#262a30');if(on){glow(x,px+d+4,44,15,'rgba(242,193,78,.25)');r(px+d+3,42,4,4,'#1b1b22');r(px+d+2,46,6,3,'#1b1b22')}else r(px+d+4,40,1,9,'#474d58')}}
  r(0,56,256,10,'#2e4a2b');r(0,56,256,1,'#5a8a44');speckle(r,rnd,0,58,256,7,['#3d6b34','#26331f'],70,3,1);
  /* the lawn, mown in stripes, every blade the same height */
  r(0,66,256,78,'#2e7a3e');for(let y=66,h=3,k=0;y<144;k++){if(k%2===0)r(0,y,256,h,'#3d6b34');y+=h;h=3+(k>>1)}for(let i=0;i<150;i++)r(fl(rnd()*254),70+fl(rnd()*72),1,2,i%3?'#52a84a':'#1d4a30');
  /* the chain on white posts at the far edge */
  for(let px=4;px<256;px+=28){box(r,px,62,3,12,'#f4efe6');for(let i=3;i<28;i++)r(px+i,65+Math.round(Math.sin((i-3)/25*Math.PI)*4),1,1,i%2?'#c9ced6':'#6c7380')}
  /* square prints, coming closer and getting deeper, and the place where something very heavy has been sitting */
  for(const[px,py,w,h]of[[214,71,9,3],[196,76,11,3],[206,81,13,4],[182,86,15,4]] as number[][]){r(px,py,w,h,'#1d4a30');r(px,py,w,1,'#26331f');r(px,py+h,w,1,'#52a84a')}
  r(118,92,64,16,'#1d4a30');r(121,94,58,12,'#26331f');r(118,108,64,1,'#52a84a');r(149,94,2,12,'#1b1b22');for(let k=0;k<4;k++){r(125,96+k*3,20,1,'#1d4a30');r(155,96+k*3,20,1,'#1d4a30')}for(let k=0;k<17;k++){r(114-(k%2),92+k,3,1,'#52a84a');r(183+(k%2),92+k,3,1,'#52a84a')}
  /* signs: no balls, no dogs, no rugs, no signs */
  for(const[px,py,s,k]of[[16,48,1,0],[56,54,0,1],[96,50,0,2],[236,47,1,3]] as number[][]){const w=s?26:20;box(r,px+(w>>1)-1,py+w-6,3,s?26:18,'#9aa3ad');box(r,px,py,w,w-4,'#c8323b');r(px+3,py+3,w-6,w-10,'#fbf7ee');const cx=px+(w>>1),cy=py+(w>>1)-3;
   if(k===0){r(cx-3,cy-3,7,7,'#2c4ba6');r(cx-1,cy-1,2,2,'#fbf7ee')}else if(k===1){r(cx-4,cy-1,8,3,'#1b1b22');r(cx+3,cy-3,3,3,'#1b1b22');r(cx-4,cy+2,1,2,'#1b1b22');r(cx+3,cy+2,1,2,'#1b1b22')}else if(k===2){r(cx-4,cy-1,9,4,'#9a6dcf')}else{r(cx-3,cy-4,7,5,'#c8323b');r(cx,cy+1,1,3,'#474d58')}for(let i=-5;i<6;i++)r(cx+i,cy+Math.round(i*.7),2,1,'#c8323b')}
  /* the sprinkler and its two arcs */
  box(r,78,96,5,12,'#c49a22');box(r,72,93,17,4,'#f2c14e');for(let k=0;k<34;k++){const y=94-Math.round(Math.sin(k/33*Math.PI)*22);if(k%3!==2){r(90+k*2,y,2,2,k%2?'#a8d6ff':'#6fa0f0');r(70-k*2,y,2,2,k%2?'#a8d6ff':'#6fa0f0')}}
  /* in front: a pair of shoes and socks left at the edge, a ruler standing in the grass, the plank of the man who mows, daisies in a cage */
  box(r,18,124,14,6,'#5e3f28');box(r,34,126,14,6,'#5e3f28');r(20,121,7,4,'#1b1b22');r(36,123,7,4,'#1b1b22');r(23,118,5,5,'#ee7ab4');box(r,204,104,4,28,'#f2c14e');for(let y=107;y<132;y+=4)r(204,y,y%8?2:4,1,'#1b1b22');
  box(r,96,130,78,5,'#b58a62');for(const px of[108,132,156])r(px,132,6,1,'#8a6142');box(r,222,118,26,18,'#1d4a30');for(let px=223;px<248;px+=4)r(px,114,1,22,'#c9ced6');r(222,114,26,1,'#fbf7ee');r(222,125,26,1,'#c9ced6');for(const[px,py]of[[227,121],[235,129],[241,120]] as number[][]){r(px-1,py,3,1,'#fbf7ee');r(px,py-1,1,3,'#fbf7ee');r(px,py,1,1,'#f2c14e')}},
 /* the Last Field: the wheat of the last farm at dusk, with a sales lounge in it. The farm behind, the crane reaching over everything, a glass lift without a building, hay bales with cushions, a red carpet */
 w_field(r,x,rnd){bands(r,['#38215a','#673c92','#bf3f85','#e8636d','#f09440','#f9c486'],0,60);glow(x,196,56,44,'rgba(250,234,156,.32)');for(const[cx,cy,w]of[[20,16,48],[96,26,40],[176,32,52]] as number[][]){r(cx,cy,w,3,'#9a6dcf');r(cx+7,cy-2,w-18,2,'#cdb2f0')}
  /* the hill line and the estate, already on three sides */
  r(0,54,256,12,'#3d6b34');for(let k=0;k<13;k++){if(k>1&&k<6)continue;r(4+k*20,50,13,8,'#d8ccbf');for(let i=0;i<4;i++)r(2+k*20+i,49-i,17-2*i,1,'#97242c');r(7+k*20,52,3,3,k%3?'#474d58':'#f2c14e')}
  /* the farm: brown roof, one lit window, the silo, a chicken on the ridge */
  box(r,40,36,52,28,'#d8ccbf');for(let i=0;i<16;i++)r(34+i,35-i,64-2*i,1,i%3===2?'#3e2a1f':'#5e3f28');box(r,78,18,6,12,'#97242c');box(r,58,46,14,18,'#3e2a1f');r(64,46,1,18,'#8a6142');glow(x,49,48,12,'rgba(242,193,78,.28)');r(45,44,9,8,'#f2c14e');r(49,44,1,8,'#5e3f28');r(78,44,9,8,'#262a30');box(r,98,28,13,36,'#9aa3ad');r(99,25,11,3,'#c9ced6');for(let y=34;y<62;y+=6)r(98,y,13,1,'#6c7380');r(62,17,5,3,'#fbf7ee');r(66,15,2,3,'#fbf7ee');r(67,14,1,1,'#c8323b');
  /* the crane: mast on the right, the arm over the whole field, the hook right above the farm */
  for(let y=0;y<80;y+=8){r(241,y,12,1,'#806418');for(let k=0;k<8;k++){r(242+k,y+k,2,1,'#c49a22');r(251-k,y+k,1,1,'#806418')}}r(240,0,2,82,'#f2c14e');r(252,0,2,82,'#f2c14e');r(30,2,226,2,'#f2c14e');r(30,8,226,2,'#f2c14e');for(let i=32;i<240;i+=8)for(let k=0;k<5;k++)r(i+k,3+k,1,1,'#c49a22');box(r,227,10,14,13,'#f2c14e');r(229,12,8,7,'#1b2550');r(230,13,3,2,'#6fa0f0');r(68,10,1,4,'#1b1b22');box(r,65,9,8,3,'#474d58');r(69,12,2,2,'#c9ced6');
  /* wheat, still standing at the back */
  r(0,62,256,34,'#c49a22');for(let i=0;i<256;i+=2){const h=5+fl(rnd()*5);r(i,64-h,1,h+30,i%6?'#f2c14e':'#806418');r(i-1,64-h,2,2,'#faea9c')}speckle(r,rnd,0,72,256,22,['#806418','#f2c14e','#faea9c'],140,1,3);
  /* the glass lift in the middle of it, lit, with an arrow that knows one direction */
  glow(x,164,62,40,'rgba(168,214,255,.2)');r(162,0,1,28,'#474d58');r(166,0,1,28,'#474d58');box(r,144,28,42,62,'#9aa3ad');r(148,36,16,50,'#a8d6ff');r(167,36,15,50,'#a8d6ff');r(164,36,3,50,'#474d58');for(let k=0;k<12;k++){r(150+k,58-k*2,1,3,'#fbf7ee');r(169+k,80-k*2,1,3,'#fbf7ee')}box(r,155,29,20,6,'#1b1b22');for(let k=0;k<4;k++)r(164-k,30+k,2+2*k,1,'#94d26a');box(r,138,88,54,8,'#6c7380');box(r,188,60,5,12,'#474d58');r(190,62,1,2,'#f2c14e');r(190,66,1,2,'#f2c14e');
  /* the billboard: this view, for sale */
  box(r,200,66,34,20,'#fbf7ee');r(202,68,30,10,'#f09440');r(202,74,30,4,'#c49a22');r(214,70,6,5,'#faea9c');r(203,80,20,1,'#1b1b22');r(203,82,14,1,'#c8323b');box(r,206,86,3,12,'#8a6142');box(r,226,86,3,12,'#8a6142');
  /* the trampled part: stubble, straw, a red carpet to the lift */
  r(0,BGW_FL,256,144-BGW_FL,'#cc9450');r(0,BGW_FL,256,2,'#e8c088');speckle(r,rnd,0,BGW_FL+3,256,43,['#f2c14e','#a0703a','#e8c088','#b58a62'],240,4,1);for(let y=BGW_FL;y<144;y++){const d=y-BGW_FL;r(150-(d>>1),y,28+d,1,d%9===0?'#97242c':'#c8323b');r(150-(d>>1),y,1,1,'#f2c14e');r(177+d-(d>>1),y,1,1,'#f2c14e')}
  /* the lounge: hay bales with cushions, a barrel with glasses, fairy lights on poles */
  for(const[px,py,c]of[[14,98,'#ee7ab4'],[66,108,'#2db3a6'],[208,106,'#9a6dcf']] as [number,number,string][]){box(r,px,py,36,16,'#c49a22');speckle(r,rnd,px+1,py+2,33,12,['#f2c14e','#806418'],26,4,1);r(px+9,py,1,16,'#a0703a');r(px+25,py,1,16,'#a0703a');box(r,px+3,py-6,14,7,c);box(r,px+19,py-6,14,7,'#fbf7ee')}
  box(r,48,116,13,16,'#8a6142');r(48,119,13,1,'#474d58');r(48,127,13,1,'#474d58');r(50,110,3,6,'#a8d6ff');r(56,109,3,7,'#2e7a3e');
  for(const px of[6,120,232])box(r,px,70,2,30,'#5e3f28');for(let i=7;i<233;i++){const s=(i<120?(i-7)/113:(i-120)/113),y=71+Math.round(Math.sin(s*Math.PI)*9);r(i,y,1,1,'#1b1b22');if(i%11===4){r(i,y+1,2,2,'#faea9c');glow(x,i+1,y+2,5,'rgba(250,234,156,.18)')}}
  /* the farmer's own sign, small, in front */
  box(r,100,124,3,14,'#8a6142');box(r,90,116,24,11,'#f4efe6');r(92,118,18,1,'#1b1b22');r(92,121,20,1,'#1b1b22');r(92,124,10,1,'#c8323b')},
 /* the Topping-Out: on the open roof of phase two at sunset. The estate and the last farm far below, the crane close by with the wreath on its hook, bunting, a beer table, and a floor that stops rather suddenly */
 w_roof(r,x,rnd){bands(r,['#673c92','#bf3f85','#e8636d','#f09440','#f9c486'],0,66);glow(x,40,60,52,'rgba(250,234,156,.4)');for(let i=-9;i<=9;i++){const h=Math.round(Math.sqrt(90-i*i));r(40+i,60-h,1,h,'#faea9c')}for(const[cx,cy,w]of[[70,18,46],[8,30,34],[150,34,40]] as [number,number,number][]){r(cx,cy,w,3,'#f6a5a8');r(cx+8,cy-3,w-20,3,'#f9c2dc');r(cx+4,cy+3,w-10,1,'#9a6dcf')}
  /* far below: rows of roofs, the farm, its field */
  r(0,58,256,38,'#3d6b34');for(let row=0;row<3;row++)for(let k=0;k<9;k++){const s=6+row*3,px=k*(s+7)+row*5,py=60+row*8;if(px>126)continue;r(px,py+3,s,3+row,'#d8ccbf');r(px-1,py,s+2,3,'#97242c')}r(136,64,64,20,'#c49a22');for(let i=136;i<200;i+=5)r(i,64,1,20,'#806418');box(r,204,66,22,9,'#d8ccbf');for(let i=0;i<6;i++)r(202+i,66-i,26-2*i,1,'#5e3f28');box(r,230,62,6,13,'#9aa3ad');
  /* the crane, with nobody in the cabin */
  for(let y=0;y<96;y+=8){r(240,y,12,1,'#806418');for(let k=0;k<8;k++){r(241+k,y+k,2,1,'#c49a22');r(250-k,y+k,1,1,'#806418')}}r(239,0,2,96,'#f2c14e');r(251,0,2,96,'#f2c14e');r(74,3,182,2,'#f2c14e');r(74,10,182,2,'#f2c14e');for(let i=76;i<240;i+=8)for(let k=0;k<6;k++)r(i+k,4+k,1,1,'#c49a22');box(r,226,12,15,15,'#f2c14e');r(228,15,9,8,'#1b2550');r(229,16,3,3,'#6fa0f0');
  /* the wreath on the hook, ribbons in four colours */
  r(127,12,2,14,'#1b1b22');box(r,123,10,10,5,'#474d58');r(126,26,4,3,'#9aa3ad');for(let k=0;k<30;k++){const a=k/30*Math.PI*2,px=128+Math.round(Math.cos(a)*17),py=40+Math.round(Math.sin(a)*11);r(px-3,py-2,7,5,k%2?'#2e7a3e':'#1d4a30');r(px-1,py-2,3,2,'#52a84a');if(k%5===0)r(px-1,py-1,3,3,'#c8323b')}for(const[px,h,c]of[[112,24,'#f2c14e'],[120,30,'#c8323b'],[134,30,'#3b6fd1'],[142,24,'#fbf7ee']] as [number,number,string][])for(let k=0;k<h;k++)r(px+Math.round(Math.sin(k/5)*2),48+k,4,1,k%8===7?shd(c):c);
  /* the roof timbers left and right, ridge beam, bunting between them */
  for(const[px,d]of[[4,1],[214,-1]] as number[][]){for(let k=0;k<60;k++){r(px+Math.round((d>0?k:60-k)*.6)-(d>0?0:14),96-k,6,2,'#cc9450');r(px+Math.round((d>0?k:60-k)*.6)-(d>0?0:14),96-k,1,2,'#e8c088')}box(r,px+(d>0?0:-4),70,34,4,'#a0703a');box(r,px+(d>0?14:6),56,4,40,'#b58a62')}
  for(let i=0;i<256;i++){const y=24+Math.round(Math.abs(Math.sin(i/52))*-9+9);r(i,y,1,1,'#fbf7ee');if(i%14===6){const c=['#c8323b','#fbf7ee','#f2c14e','#2db3a6'][(i/14|0)%4];for(let k=0;k<6;k++)r(i-3+(k>>1),y+1+k,7-k,1,c)}}
  /* the lectern with the speech, all of its pages */
  box(r,60,72,20,24,'#8a6142');box(r,57,68,26,5,'#b58a62');for(let k=0;k<5;k++)r(62+(k%2),67-k,15,1,k%2?'#c9ced6':'#fbf7ee');r(63,79,14,8,'#f2c14e');r(65,81,10,1,'#1b1b22');r(65,84,7,1,'#c8323b');
  floorP(r,'#cc9450','#8a6142',false,128,40,22);
  /* gaps in the floor with the estate showing through, a beer table, a ladder top, broken glass, one chalk cross per permitted guest */
  for(const[px,py,w]of[[96,104,34],[150,130,44],[12,138,30]] as number[][]){r(px,py,w,4,'#1b2550');r(px+4,py+1,5,2,'#97242c');r(px+w-12,py+1,6,2,'#3d6b34');r(px,py+4,w,1,'#8a6142')}
  box(r,166,110,72,6,'#f09440');r(166,110,72,1,'#f9c486');r(172,116,3,14,'#5e3f28');r(229,116,3,14,'#5e3f28');box(r,162,126,80,4,'#cc6526');for(let k=0;k<9;k++){const px=171+k*7;if(k%3===2){r(px,104,4,6,'#a8d6ff');r(px,104,4,2,'#faea9c')}else{r(px,102,3,8,'#2e7a3e');r(px+1,99,1,3,'#2e7a3e')}}
  box(r,24,98,3,30,'#a0703a');box(r,42,98,3,30,'#a0703a');for(let y=102;y<128;y+=6)r(27,y,15,2,'#b58a62');for(let k=0;k<11;k++){const px=64+(k%4)*22+(k>>2)*7,py=112+(k>>2)*10;r(px,py,3,1,'#fbf7ee');r(px+1,py-1,1,3,'#fbf7ee')}
  for(const[px,py]of[[110,126],[116,124],[121,129],[106,131],[126,125]] as number[][]){r(px,py,3,1,'#a8d6ff');r(px+1,py-1,1,1,'#fbf7ee')}}});
