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
  box(r,170,20,80,52,'#474d58');r(174,24,72,30,'#2b2f36');r(206,30,2,18,'#e8636d');glow(x,207,40,22,'rgba(232,99,109,.12)');r(174,58,72,10,'#6c7380');for(let i=178;i<242;i+=8)r(i,60,4,4,'#94d26a');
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
  for(const[fx,fy]of[[60,70],[180,64],[210,84]] as [number,number][])r(fx,fy,12,4,'#1f3a52');
  box(r,0,86,256,10,'#d8ccbf');floorP(r,'#a99b8b','#7d7267',true,128,40,32)}});
