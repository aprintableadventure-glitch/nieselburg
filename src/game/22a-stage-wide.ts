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
