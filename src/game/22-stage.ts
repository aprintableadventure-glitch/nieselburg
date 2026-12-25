/* ---------- fight stage: a pixel background per area (drawn once on a 200×72 canvas), the two fighters and short animations.
   Combat pushes events into FXQ (never in fast simulation); live() plays them on the stage ---------- */
const FXQ=[],sfx=(t,o={})=>{if(sim)return;if(FXQ.length<30)FXQ.push({t,...o});const k=SFX_SND[t];if(k)snd(k(o))};
const BG_W=200,BG_H=72,bgC={};
const BG={
 hall(r,x,rnd){r(0,0,200,48,'#2b2622');for(let y=0;y<48;y+=6){r(0,y,200,1,'#221e1b');for(let i=(y/6%2)*6;i<200;i+=12)r(i,y,1,6,'#221e1b')}
  for(const wx of[24,74,124])r(wx,5,26,10,'#3a4658'),r(wx+8,5,1,10,'#2b2622'),r(wx+17,5,1,10,'#2b2622');
  r(60,18,70,7,'#6e2626');for(let i=64;i<126;i+=4)r(i,20,2,3,'#c9b27a');
  r(4,20,34,28,'#4a5563');for(let i=4;i<38;i+=11){r(i,20,1,28,'#363e4a');r(i+3,24,5,1,'#363e4a');r(i+3,26,5,1,'#363e4a')}
  r(171,0,1,14,'#7d838d');r(166,14,11,22,'#8a2a2a');r(167,15,2,20,'#a83a3a');r(166,24,11,2,'#5b1c1c');
  r(0,48,200,24,'#3e5068');r(0,48,200,2,'#2c3a4d');for(let i=0;i<40;i++)r(fl(rnd()*200),50+fl(rnd()*22),2,1,'#46597a');
  r(2,26,4,30,'#9aa3ad');r(194,26,4,30,'#9aa3ad');for(const[y,c]of[[30,'#c8323b'],[36,'#e9ecef'],[42,'#c8323b']])r(0,y,200,1,c)},
 garden(r,x,rnd){const sky=['#3b5a7a','#45678a','#52779b','#5f86aa'];sky.forEach((c,i)=>r(0,i*7,200,7,c));
  for(const[cx,cy]of[[30,6],[120,10],[170,4]])r(cx,cy,18,3,'#8fa9c2'),r(cx+4,cy-2,10,2,'#8fa9c2');
  r(0,22,200,26,'#8a6a44');for(let i=0;i<200;i+=9){r(i,22,1,26,'#5b452c');r(i+3,20,3,2,'#8a6a44')}r(0,30,200,2,'#6b5134');r(0,40,200,2,'#6b5134');
  r(146,10,44,36,'#6b5434');for(let y=0;y<10;y++)r(146-y/2+5,10-y,44-y+0,1,'#7a3a2a');r(160,28,14,18,'#2b2420');r(150,16,8,6,'#f2c14e');
  for(let i=0;i<9;i++){const bx=6+i*15+fl(rnd()*4);r(bx,38,12,10,'#2e4a2b');r(bx+2,36,8,3,'#36572f');for(let k=0;k<3;k++)r(bx+2+fl(rnd()*8),37+fl(rnd()*8),2,2,'#c8323b')}
  r(0,48,200,24,'#3d6b34');for(let i=0;i<70;i++)r(fl(rnd()*200),49+fl(rnd()*22),1,2,'#5aa845');r(70,58,60,14,'#7a6a4a');for(let i=0;i<14;i++)r(72+fl(rnd()*54),59+fl(rnd()*11),3,2,'#9a8a66')},
 yard(r,x,rnd){const sky=['#2f4a66','#3a5774','#466583','#527393'];sky.forEach((c,i)=>r(0,i*6,200,6,c));
  r(0,24,200,26,'#7a4a3a');for(let y=24;y<50;y+=4){r(0,y,200,1,'#5e3a2e');for(let i=(y/4%2)*5;i<200;i+=10)r(i,y,1,4,'#5e3a2e')}
  r(14,30,40,10,'#e9e3c8');r(16,32,36,6,'#7a4a3a');for(const[i,c]of[[18,'#c8323b'],[26,'#c8323b'],[34,'#c8323b'],[42,'#c8323b']])r(i,33,5,4,c);
  r(120,10,2,40,'#5a5f6b');r(150,10,2,40,'#5a5f6b');r(118,10,36,2,'#5a5f6b');r(135,12,1,6,'#9aa3ad');r(131,18,9,18,'#8a2a2a');r(132,19,2,16,'#a83a3a');r(131,27,9,2,'#5b1c1c');
  r(168,30,12,18,'#2f6b4a');r(182,30,12,18,'#3b6fd1');r(167,29,14,2,'#245238');r(181,29,14,2,'#2c55a8');
  r(0,50,200,22,'#6d7480');r(0,50,200,2,'#545a64');for(let i=0;i<40;i++)r(fl(rnd()*200),52+fl(rnd()*20),2,1,'#7d848f');
  x.strokeStyle='#e9e3c8';x.lineWidth=1;x.strokeRect(60.5,54.5,80,15);r(96,58,8,1,'#e9e3c8');r(70,64,14,4,'#1b1b22');r(72,62,10,2,'#1b1b22')},
 cellar(r,x,rnd){r(0,0,200,50,'#2a2d33');for(let y=0;y<50;y+=7){const o=fl(rnd()*10);r(0,y,200,1,'#1d1f24');for(let i=o;i<200;i+=10+fl(rnd()*8))r(i,y,1,7,'#1d1f24')}
  for(const sy of[18,32]){r(8,sy,56,2,'#5b3d22');for(let i=0;i<6;i++){const tx=10+i*9,h=5+fl(rnd()*4),c=['#c8323b','#3b6fd1','#d9a24b','#9aa3ad','#5aa845'][fl(rnd()*5)];r(tx,sy-h,6,h,c);r(tx,sy-h,6,1,'#c9ced6')}}
  r(118,0,1,12,'#1b1b22');r(116,12,5,5,'#f2e6a0');x.fillStyle='rgba(242,230,160,.07)';for(const rr of[14,24,36]){x.beginPath();x.arc(118,15,rr,0,7);x.fill()}
  x.strokeStyle='rgba(201,206,214,.35)';x.lineWidth=1;for(let i=0;i<5;i++){x.beginPath();x.moveTo(200,i*5);x.lineTo(200-i*6,0);x.stroke()}x.beginPath();x.moveTo(200,22);x.quadraticCurveTo(186,12,172,0);x.stroke();
  r(0,50,200,22,'#34373d');for(let i=0;i<8;i++)r(fl(rnd()*190),52+fl(rnd()*18),6+fl(rnd()*8),2,'#2b2e33');
  const g=x.createRadialGradient(100,40,30,100,40,130);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,0,200,72)},
 bunker(r,x,rnd,boss){r(0,0,200,50,'#3b4238');for(let i=0;i<200;i+=25)r(i,0,1,50,'#30362e');r(0,25,200,1,'#30362e');
  r(0,4,200,3,'#5a5f6b');r(0,5,200,1,'#7d838d');r(0,10,200,2,'#7d4a2a');for(let i=10;i<200;i+=30)r(i,3,3,5,'#41454d');
  for(let i=0;i<200;i+=8)r(i,40,4,4,'#f2c14e'),r(i+4,40,4,4,'#1b1b22');
  r(96,13,8,4,'#c8323b');x.fillStyle='rgba(200,50,59,.15)';x.beginPath();x.arc(100,15,18,0,7);x.fill();
  r(8,14,40,2,'#5a5f6b');r(8,28,40,2,'#5a5f6b');r(8,14,2,26,'#5a5f6b');r(46,14,2,26,'#5a5f6b');r(10,11,36,3,'#6b5a3a');r(10,25,36,3,'#6b5a3a');
  for(const[sx,sy]of[[150,34],[166,34],[182,34],[158,28],[174,28],[166,22]])r(sx,sy,15,6,'#a8946a'),r(sx+1,sy+1,13,1,'#bfae86'),r(sx,sy+5,15,1,'#7a6a4a');
  r(0,50,200,22,'#2f332e');for(let i=0;i<30;i++)r(fl(rnd()*200),51+fl(rnd()*20),3,1,'#3a4038');
  if(boss){for(let i=0;i<60;i++)r(118+fl(rnd()*70),40+fl(rnd()*16),3,2,['#e9e3c8','#c9c4b8','#f4efe6'][i%3]);r(150,30,30,12,'#e9e3c8');r(152,26,26,5,'#c9c4b8')}}};
Object.assign(BG,{
 mkd(r,x,rnd){r(0,0,200,50,'#c8323b');for(let i=0;i<200;i+=20)r(i,0,10,50,'#b82a33');r(20,6,60,14,'#1b1f27');r(24,9,20,2,'#f2c14e');r(24,13,30,2,'#7be08a');r(90,6,20,10,'#f2c14e');r(95,8,10,6,'#c8323b');
  r(120,20,70,30,'#f2c14e');for(let i=0;i<6;i++)r(126+i*10,24,6,6,['#c8323b','#3b6fd1','#5aa845'][i%3]);r(0,36,110,14,'#9aa3ad');r(0,36,110,2,'#c9ced6');
  r(0,50,200,22,'#e9ecef');for(let i=0;i<200;i+=10)for(let y=50;y<72;y+=10)if((i+y)/10%2<1)r(i,y,10,10,'#f2c14e')},
 home0(r,x,rnd){r(0,0,200,50,'#d9c9a8');for(let i=0;i<200;i+=6)r(i,0,1,50,'#cbbb9a');r(0,30,200,2,'#8a6a44');r(20,8,24,18,'#6b8f3a');r(22,10,20,14,'#8fb05a');
  r(110,20,80,20,'#8a5a34');r(110,20,80,3,'#a86a3a');r(150,10,30,10,'#f4efe6');r(152,12,26,1,'#7d838d');r(152,15,20,1,'#7d838d');r(60,26,8,16,'#7d4a2a');r(58,18,12,9,'#5aa845');r(62,14,4,4,'#c8323b');
  r(0,50,200,22,'#a8463a');for(let i=0;i<200;i+=16)r(i,50,8,22,'#b85646')},
 home1(r,x,rnd){r(0,0,200,50,'#e3d8c0');r(0,0,200,6,'#c9b29a');for(const wx of[20,90,160])r(wx,10,24,16,'#9fb8c2'),r(wx+11,10,2,16,'#c9b29a');r(0,34,200,3,'#8a6a44');
  for(const tx of[10,80,150]){r(tx,38,40,4,'#f4efe6');r(tx+2,42,2,8,'#8a6a44');r(tx+36,42,2,8,'#8a6a44');r(tx+8,35,6,3,'#c8323b');r(tx+24,35,6,3,'#f2c14e')}
  r(0,50,200,22,'#6b5a4a');for(let i=0;i<200;i+=12)r(i,50,1,22,'#5b4a3a')},
 home2(r,x,rnd){r(0,0,200,50,'#c9d4d8');r(10,6,60,22,'#f4efe6');for(let y=8;y<26;y+=3)r(12,y,56,1,'#9aa3ad');r(14,8,10,18,'#c8323b');
  for(let i=0;i<5;i++)r(100+i*18,8,16,40,'#7d838d'),r(100+i*18+12,26,2,3,'#c9ced6');r(80,30,14,8,'#3a3f47');r(83,26,8,4,'#c9ced6');r(84,22,2,4,'#e9ecef');
  r(0,50,200,22,'#9aa3ad');for(let i=0;i<200;i+=20)r(i,50,10,22,'#8a939c')},
 roof(r,x,rnd,boss){['#8fb0d0','#a3c0dc','#b8d0e6','#cfe0ee'].forEach((c,i)=>r(0,i*8,200,8,c));for(let i=0;i<8;i++){const px=fl(rnd()*200),py=4+fl(rnd()*20);r(px,py,3,1,'#5a6478')}
  r(0,32,200,4,'#7d838d');for(let i=0;i<200;i+=10)r(i,26,2,6,'#7d838d');for(const[px,c]of[[20,'#c8323b'],[60,'#3b6fd1'],[150,'#5aa845']] as [number,string][])r(px,38,14,4,c),r(px,42,2,8,'#8a6a44'),r(px+12,42,2,8,'#8a6a44');
  r(90,36,22,14,'#5b3d22');for(let i=0;i<4;i++)r(92+i*5,32,3,4,'#5aa845');if(boss){r(160,22,30,26,'#8a5aa8');r(160,18,30,4,'#5b3d22');r(166,28,18,2,'#f2c14e')}
  r(0,50,200,22,'#6b5a4a');for(let i=0;i<200;i+=8)r(i,50,4,22,'#7a6a5a')},
 fountain(r,x,rnd){['#3b5a7a','#45678a','#52779b'].forEach((c,i)=>r(0,i*7,200,7,c));for(let i=0;i<10;i++){const h=10+fl(rnd()*14);r(i*21,22-h+6,19,h,'#2c3138')}
  r(0,28,200,22,'#4a4d52');for(let i=0;i<200;i+=12)r(i,28,1,22,'#43464b');r(60,30,80,4,'#7d838d');r(64,34,72,14,'#3b6fa1');r(64,34,72,2,'#9fd3ff');r(96,14,8,16,'#9aa3ad');r(92,12,16,3,'#c9ced6');r(99,8,2,4,'#9fd3ff');
  r(0,50,200,22,'#5a5f6b');r(0,50,200,2,'#7d838d');for(let i=0;i<30;i++)r(fl(rnd()*200),53+fl(rnd()*18),2,1,'#6fb7ff')},
 busstop(r,x,rnd){['#4a4060','#5a4a68','#6e5670','#87636f'].forEach((c,i)=>r(0,i*6,200,6,c));for(let i=0;i<12;i++){const h=8+fl(rnd()*14);r(i*17,24-h+10,15,h,'#2b2833')}
  r(0,34,200,16,'#3a3d42');r(0,50,200,22,'#55585e');for(let i=0;i<200;i+=14)r(i,50,1,22,'#4a4d52');r(0,60,200,1,'#4a4d52');
  r(40,10,110,3,'#7d838d');for(const px of[40,148])r(px,10,2,40,'#7d838d');x.fillStyle='rgba(159,211,255,.15)';x.fillRect(42,13,106,30);for(const px of[78,114])r(px,13,1,30,'#7d838d');
  r(48,38,70,3,'#8a6a44');r(50,41,2,8,'#5b452c');r(114,41,2,8,'#5b452c');r(124,18,14,16,'#f2c14e');for(let y=20;y<32;y+=3)r(126,y,10,1,'#8a6a44');
  r(176,8,2,42,'#9aa3ad');x.fillStyle='#c8323b';x.beginPath();x.arc(177,10,6,0,7);x.fill();r(173,9,8,2,'#f4efe6');
  for(let i=0;i<9;i++)r(20+fl(rnd()*160),58+fl(rnd()*10),2,3,['#2f8a4a','#c8323b','#c9ced6'][i%3])},
 bottlebank(r,x,rnd){r(0,0,200,50,'#5a3a30');for(let y=0;y<50;y+=5){r(0,y,200,1,'#4a2e26');for(let i=(y/5%2)*5;i<200;i+=10)r(i,y,1,5,'#4a2e26')}
  x.lineWidth=2;for(const[c,a]of[['#c8323b',20],['#3b6fd1',70],['#f2c14e',150]] as [string,number][]){x.strokeStyle=c;x.beginPath();x.moveTo(a,12);x.bezierCurveTo(a+10,4,a+20,22,a+34,10);x.stroke()}
  for(const[c,bx]of[['#2f6b4a',8],['#6b4a2a',44],['#d7ded9',80]] as [string,number][]){r(bx,22,30,28,c);r(bx+2,24,26,2,'rgba(255,255,255,.15)');x.fillStyle='#1b1b22';x.beginPath();x.arc(bx+15,30,4,0,7);x.fill()}
  r(150,14,40,36,'#2f5a3a');r(156,20,28,4,'#1b1b22');r(158,24,6,6,'#c8323b');r(170,24,6,8,'#3b6fd1');
  r(0,50,200,22,'#4a4d52');for(let i=0;i<40;i++)r(fl(rnd()*200),52+fl(rnd()*18),1,1,['#9fd3ff','#7be08a','#e9ecef'][i%3])},
 carpark(r,x,rnd){['#1d2236','#232a42','#2c3450'].forEach((c,i)=>r(0,i*8,200,8,c));for(let i=0;i<14;i++)r(fl(rnd()*200),fl(rnd()*20),1,1,'#e9ecef');
  r(120,10,80,40,'#2c3138');r(130,14,60,10,'#f2c14e');r(138,17,44,4,'#1f3a7a');r(124,30,72,20,'#4a5a6a');r(150,34,20,16,'#9fd3ff');
  r(30,6,2,44,'#7d838d');r(26,6,10,3,'#9aa3ad');x.fillStyle='rgba(242,230,160,.12)';x.beginPath();x.moveTo(26,9);x.lineTo(10,50);x.lineTo(52,50);x.lineTo(36,9);x.fill();
  r(60,36,50,2,'#9aa3ad');r(60,44,50,2,'#9aa3ad');r(60,36,2,14,'#9aa3ad');r(108,36,2,14,'#9aa3ad');
  r(0,50,200,22,'#2a2d31');for(let i=0;i<200;i+=34)x.fillStyle='rgba(215,222,217,.6)',x.fillRect(i,52,2,20);for(let i=0;i<12;i++)r(fl(rnd()*200),54+fl(rnd()*16),5,1,'#33373c')},
 w_turf(r,x,rnd){['#6fa0f0','#a8d6ff','#c4e4ff','#e4f4fa'].forEach((c,i)=>r(0,i*7,200,7,c));r(0,26,200,18,'#5a8a44');
  for(let k=0;k<6;k++){const px=2+k*33;r(px,17,26,23,'#f4efe6');for(let i=0;i<10;i++)r(px-2+i,16-i,30-2*i,1,'#c8323b');r(px+3,20,6,6,'#7fb0d0');r(px+16,20,6,6,'#7fb0d0');r(px+10,29,7,11,'#5e3f28');r(px+26,33,7,9,'#2e4a2b');r(px+26,33,7,1,'#5a8a44')}
  r(0,42,200,30,'#d8ccbf');for(let i=0;i<200;i+=20)r(i,42,1,30,'#a99b8b');r(0,52,200,1,'#a99b8b');r(0,63,200,1,'#a99b8b');
  for(let k=0;k<3;k++){r(134+k*14,40-k*2,11,11+k*2,'#52a84a');r(134+k*14,48,11,4,'#3d6b34');r(138+k*14,49,3,2,'#6e4a24')}
  r(30,16,2,30,'#a0703a');r(24,34,2,12,'#a0703a');r(37,34,2,12,'#a0703a');r(24,37,15,1,'#a0703a');r(24,12,14,8,'#94d26a');for(let i=0;i<30;i++)r(fl(rnd()*200),44+fl(rnd()*26),2,1,'#e8dfd2')},
 /* R5 part 2: Hedge Close (hedges in a row, letterboxes, a rules board) and the Show Home Park (four different houses, flags, a red carpet) */
 w_hedge(r,x,rnd){['#7fb0d0','#a8d6ff','#d8e8f0'].forEach((c,i)=>r(0,i*8,200,8,c));for(let k=0;k<4;k++){const px=6+k*50;r(px,14,32,20,'#f4efe6');for(let i=0;i<9;i++)r(px-2+i,13-i,36-2*i,1,'#c8323b');r(px+5,18,7,7,'#7fb0d0');r(px+20,18,7,7,'#7fb0d0')}
  r(0,28,200,20,'#3d6b34');r(0,28,200,2,'#94d26a');for(let i=0;i<90;i++)r(fl(rnd()*200),31+fl(rnd()*16),2,1,i%2?'#2e4a2b':'#5a8a44');r(0,26,200,1,'#e8636d');
  for(let k=0;k<4;k++){r(20+k*50,30,12,18,'#d8ccbf');r(36+k*50,34,8,7,'#c9ced6');r(37+k*50,36,6,1,'#2b2f36');r(39+k*50,41,2,7,'#6c7380')}r(88,24,26,16,'#fbf7ee');for(let i=0;i<4;i++)r(91,27+i*3,20-i*3,1,i?'#6c7380':'#c8323b');
  r(0,48,200,24,'#a99b8b');for(let i=0;i<200;i+=12)for(let k=0;k<3;k++)r(i+(k%2)*6,48+k*8,11,7,'#d8ccbf')},
 w_show(r,x,rnd){['#6fa0f0','#a8d6ff','#e4f4fa'].forEach((c,i)=>r(0,i*9,200,9,c));r(0,27,200,20,'#94d26a');
  ([['#fbf7ee','#474d58'],['#faea9c','#2c4ba6'],['#f4efe6','#f09440'],['#f9c2dc','#2e7a3e']] as [string,string][]).forEach(([w,t],k)=>{const px=4+k*50;r(px,16,40,28,w);if(k%2)for(let i=0;i<9;i++)r(px-2+i,15-i,44-2*i,1,t);else r(px-2,11,44,5,t);r(px+4,21,14,10,'#2f5a7a');r(px+4,21,14,1,'#a8d6ff');r(px+25,25,9,19,'#5e3f28');r(px+21,46,17,6,'#c8323b');r(px+42,8,1,38,'#c9ced6');r(px+43,9,6,9,'#9a6dcf')});
  r(0,47,200,25,'#d8ccbf');for(let k=0;k<4;k++)r(28+k*50,47,11,14,'#c8323b');r(0,61,200,1,'#a99b8b');for(let i=0;i<30;i++)r(fl(rnd()*200),63+fl(rnd()*8),2,1,['#ee7ab4','#f2c14e','#9a6dcf'][i%3])},
 /* R5 part 3: the Bin Shed (slats with daylight behind them, a row of numbered bins, chairs) and Phase Two (shells without roofs, a crane, mud) */
 w_bins(r,x,rnd){r(0,0,200,50,'#6e4a24');r(0,0,200,6,'#3e2a1f');for(let i=0;i<200;i+=8){r(i,6,6,40,'#a0703a');r(i,6,1,40,'#cc9450');r(i+6,6,2,30,'#faea9c')}r(0,10,200,3,'#5e3f28');
  for(let k=0;k<9;k++){const px=3+k*22,c=['#2e7a3e','#3b6fd1','#c49a22','#474d58'][k%4];r(px,26,17,22,c);r(px-1,23,19,4,'#2b2f36');r(px+5,32,7,7,'#fbf7ee');r(px+7,34,3,3,'#1b1b22');r(px+13,46,4,4,'#1b1b22')}
  r(74,8,44,12,'#fbf7ee');for(let i=0;i<8;i++)r(77+i*5,12,3,5,['#52a84a','#3b6fd1','#f2c14e','#c9ced6'][i%4]);
  r(0,50,200,22,'#a99b8b');for(let i=0;i<200;i+=20)r(i,50,1,22,'#7d7267');r(0,61,200,1,'#7d7267');for(let k=0;k<3;k++){r(136+k*20,54,10,2,'#f4efe6');r(136+k*20,47,2,14,'#f4efe6');r(144+k*20,56,2,6,'#d8ccbf')}},
 w_shell(r,x,rnd){['#7fb0d0','#a8d6ff','#f4efe6'].forEach((c,i)=>r(0,i*12,200,12,c));r(160,2,3,44,'#f2c14e');r(96,3,92,3,'#f2c14e');r(110,6,1,12,'#1b1b22');r(106,18,9,4,'#c8323b');
  for(const px of[4,64,132]){r(px,18,50,30,'#cc9450');r(px,18,50,2,'#e8c088');r(px+6,24,11,11,'#34373c');r(px+31,24,11,11,'#34373c');r(px+20,32,9,16,'#34373c');for(let i=0;i<52;i+=10)r(px+i,14,1,34,'#c9ced6');r(px-1,30,53,1,'#c9ced6')}
  r(0,46,200,26,'#8a6142');for(let i=0;i<60;i++)r(fl(rnd()*200),48+fl(rnd()*22),3,1,i%2?'#6e4a24':'#a0703a');r(20,60,40,4,'#7fb0d0');r(120,54,26,6,'#c8323b');r(120,57,26,1,'#97242c');r(166,52,20,10,'#9aa3ad')},
 /* R5 part 5: the Quiet Playground (signs, a swing, a slide, the wooden dragon, sand) and Plots 41 to 96 (pegs, string, SOLD boards, the crane far off) */
 w_play(r,x,rnd){['#7fb0d0','#a8d6ff','#f9c486'].forEach((c,i)=>r(0,i*10,200,10,c));r(0,28,200,20,'#3d6b34');r(0,28,200,2,'#94d26a');for(let i=0;i<200;i+=8)r(i,30,2,16,'#c9ced6');r(0,33,200,1,'#c9ced6');
  for(let k=0;k<5;k++){const px=8+k*42;r(px+6,22,2,24,'#6c7380');r(px,14,14,10,'#fbf7ee');r(px+2,16,10,2,'#c8323b');r(px+2,20,8,1,'#6c7380')}
  r(62,14,30,2,'#c8323b');r(62,14,2,34,'#c8323b');r(90,14,2,34,'#c8323b');r(72,16,1,20,'#2b2f36');r(81,16,1,20,'#2b2f36');r(70,36,14,2,'#a0703a');for(let k=0;k<20;k++)r(118+k,20+k,6,3,'#f2c14e');r(116,18,2,30,'#3b6fd1');r(122,18,2,30,'#3b6fd1');
  r(150,30,34,12,'#52a84a');r(144,20,14,10,'#52a84a');r(180,22,6,10,'#52a84a');r(154,42,4,8,'#8a6142');r(176,42,4,8,'#8a6142');for(let i=0;i<4;i++)r(156+i*6,27,4,3,'#f09440');
  r(0,48,200,24,'#e8c088');for(let i=0;i<60;i++)r(fl(rnd()*198),49+fl(rnd()*22),2,1,i%2?'#cc9450':'#f6d8bc');r(30,58,10,5,'#c8323b');r(120,62,7,4,'#3b6fd1')},
 w_plots(r,x,rnd){['#6fa0f0','#a8d6ff','#fbf7ee'].forEach((c,i)=>r(0,i*12,200,12,c));r(168,2,2,32,'#f2c14e');r(120,3,70,2,'#f2c14e');r(130,5,1,10,'#1b1b22');for(let i=0;i<6;i++){r(i*18,26,14,8,'#f4efe6');r(i*18-1,23,16,4,'#c8323b')}
  r(0,34,200,38,'#5a8a44');for(let i=0;i<60;i++)r(fl(rnd()*198),35+fl(rnd()*36),2,1,i%2?'#3d6b34':'#8a6142');for(const y of[40,50,62]){r(0,y,200,1,'#fbf7ee');for(let i=(y%3)*8;i<200;i+=40){r(i,y-5,2,8,'#b58a62');r(i,y-5,2,2,'#c8323b')}}
  for(const[px,py]of[[24,30],[76,33],[132,30]] as [number,number][]){r(px+9,py+8,3,12,'#8a6142');r(px,py,21,10,'#fbf7ee');r(px,py+3,21,5,'#c8323b');for(let i=0;i<4;i++)r(px+3+i*4,py+4,3,3,'#fbf7ee')}r(160,42,26,14,'#c9ced6');r(163,45,8,5,'#2f5a7a')},
 /* R5 part 6: the Community Room (rows of chairs, a lectern, notices, one chair facing the others) and the Signing Room (a desk, binders, the family photograph, the printer and its paper) */
 w_room(r,x,rnd){r(0,0,200,50,'#d8ccbf');r(0,30,200,20,'#a99b8b');r(0,29,200,1,'#7d7267');for(const px of[8,166]){r(px,6,26,16,'#474d58');r(px+2,8,22,12,'#1b2550');r(px+12,8,2,12,'#474d58')}
  r(42,5,116,9,'#2e7a3e');for(let i=0;i<13;i++)r(48+i*8,8,5,3,'#fbf7ee');for(let k=0;k<7;k++)r(44+k*17,17,10,9,k%3?'#fbf7ee':'#faea9c');for(let k=0;k<7;k++)r(46+k*17,20,6,1,'#c8323b');
  r(92,28,16,22,'#8a6142');r(90,26,20,3,'#b58a62');r(99,20,1,7,'#1b1b22');r(98,18,3,3,'#474d58');r(140,34,48,4,'#fbf7ee');r(144,38,2,12,'#6c7380');r(182,38,2,12,'#6c7380');r(150,29,12,5,'#e8c088');r(168,27,9,7,'#9aa3ad');
  r(0,50,200,22,'#cc9450');for(let y=54;y<72;y+=5)r(0,y,200,1,'#a0703a');for(let k=0;k<8;k++){r(4+k*25,60,11,3,'#c8323b');r(4+k*25,52,11,5,'#c8323b');r(5+k*25,63,1,6,'#474d58');r(13+k*25,63,1,6,'#474d58')}r(66,36,10,3,'#f2c14e');r(66,28,2,20,'#f2c14e');r(75,39,1,9,'#474d58')},
 w_sign(r,x,rnd){r(0,0,200,50,'#c9ced6');for(let i=0;i<200;i+=8)r(i,0,1,50,'#9aa3ad');r(10,5,58,28,'#5e3f28');r(12,7,54,24,'#a8d6ff');r(12,22,54,9,'#52a84a');for(let k=0;k<4;k++){const px=20+k*11,h=[13,12,8,7][k];r(px,28-h,6,h,['#3b6fd1','#c8323b','#f2c14e','#ee7ab4'][k]);r(px+1,24-h,4,4,'#e8b48c')}
  r(82,4,44,34,'#8a6142');for(let y=6;y<38;y+=11)for(let i=0;i<8;i++)r(84+i*5,y,4,9,['#2c4ba6','#c8323b','#2c4ba6','#474d58'][(i+y)%4]);r(140,10,24,14,'#f2c14e');r(143,13,18,2,'#1b1b22');r(143,17,12,2,'#c8323b');
  r(20,36,70,4,'#b58a62');r(24,40,3,12,'#5e3f28');r(83,40,3,12,'#5e3f28');for(let k=0;k<4;k++)r(30+k*13,33-k,10,3+k,'#fbf7ee');r(150,30,26,14,'#474d58');r(153,33,20,4,'#1b1b22');r(148,44,30,8,'#6c7380');
  r(0,50,200,22,'#2c4ba6');for(let i=0;i<60;i++)r(fl(rnd()*198),51+fl(rnd()*20),2,1,i%2?'#1b2550':'#3b6fd1');for(let i=0;i<120;i++){const y=58+Math.round(Math.sin(i/9)*4);r(176-i,y,1,5,i%12?'#fbf7ee':'#c9ced6')}},
 /* R5 part 8: the Neighbourhood Watch (back gardens at night, a lit window in every house, the watch shed with its screens) and the Topping-Out (an open roof high over the estate, a wreath on the crane) */
 w_watch(r,x,rnd){['#1b1b22','#1b2550','#2c4ba6'].forEach((c,i)=>r(0,i*12,200,12,c));for(let i=0;i<26;i++)r(fl(rnd()*198),fl(rnd()*16),1,1,'#fbf7ee');r(170,3,9,9,'#faea9c');r(173,2,8,8,'#1b1b22');
  for(let k=0;k<6;k++){const px=2+k*34;r(px,22,26,14,'#474d58');for(let i=0;i<7;i++)r(px-2+i,21-i,30-2*i,1,'#5c1a24');r(px+4,26,6,6,k%2?'#f2c14e':'#262a30');r(px+16,26,6,6,k%2?'#262a30':'#f2c14e');r(px+(k%2?6:18),28,2,4,'#1b1b22')}
  r(0,34,200,14,'#2e4a2b');r(0,34,200,1,'#3d6b34');r(0,46,200,26,'#26331f');for(let i=0;i<60;i++)r(fl(rnd()*198),48+fl(rnd()*22),2,1,i%2?'#2e4a2b':'#3d6b34');
  r(78,18,46,34,'#5e3f28');for(let i=0;i<5;i++)r(74+i*2,17-i*2,54-4*i,2,'#1d4a30');r(82,22,38,18,'#1b1b22');for(let k=0;k<8;k++)r(84+(k%4)*9,24+(k>>2)*8,7,6,k===5?'#c8323b':'#a8d6ff');r(82,42,38,3,'#a0703a');
  for(const px of[30,160]){r(px,24,2,26,'#9aa3ad');r(px-3,21,9,4,'#c9ced6');r(px+5,22,2,2,'#c8323b')}for(let k=0;k<7;k++)r(6+k*28,60+(k%2)*3,14,4,'#7d7267')},
 w_green(r,x,rnd){['#1b1b22','#1b2550','#38215a'].forEach((c,i)=>r(0,i*9,200,9,c));for(let i=0;i<24;i++)r(fl(rnd()*198),fl(rnd()*14),1,1,'#fbf7ee');for(let k=0;k<6;k++){const px=2+k*34;r(px,16,26,14,'#474d58');for(let i=0;i<7;i++)r(px-2+i,15-i,30-2*i,1,'#5c1a24');r(px+4,20,6,6,k===3?'#f2c14e':'#262a30');r(px+16,20,6,6,'#262a30')}
  r(0,27,200,5,'#2e4a2b');r(0,27,200,1,'#3d6b34');r(0,32,200,40,'#2e7a3e');for(let y=32;y<72;y+=8)r(0,y,200,4,'#52a84a');for(const[px,py,w]of[[60,35,6],[78,39,8],[98,44,10]] as number[][]){r(px,py,w,3,'#1d4a30');r(px,py,w,1,'#26331f')}r(114,50,34,9,'#1d4a30');r(116,51,30,7,'#26331f');
  for(const[px,h]of[[14,20],[44,14],[160,16],[186,22]] as number[][]){r(px,48-h,2,h+4,'#9aa3ad');r(px-7,40-h,16,12,'#c8323b');r(px-5,42-h,12,8,'#fbf7ee');r(px-3,45-h,8,2,'#c8323b')}
  for(let i=4;i<200;i+=16){r(i,62,2,8,'#f4efe6');r(i+2,65,5,1,'#c9ced6');r(i+7,66,4,1,'#c9ced6');r(i+11,65,5,1,'#c9ced6')}for(let k=0;k<14;k++)r(100+k*5,38-Math.round(Math.sin(k/13*Math.PI)*16),2,2,k%2?'#a8d6ff':'#6fa0f0');r(98,38,3,7,'#c49a22')},
 w_field(r,x,rnd){['#673c92','#bf3f85','#f09440','#f9c486'].forEach((c,i)=>r(0,i*9,200,9,c));r(8,16,34,16,'#d8ccbf');for(let i=0;i<9;i++)r(4+i,15-i,42-2*i,1,'#5e3f28');r(20,22,8,10,'#3e2a1f');r(46,10,8,22,'#9aa3ad');r(46,8,8,3,'#c9ced6');
  r(0,32,200,14,'#c49a22');for(let i=0;i<200;i+=3)r(i,29+(i%5),1,8,'#f2c14e');r(180,0,4,40,'#f2c14e');for(let y=2;y<40;y+=5)r(180,y,4,1,'#806418');r(20,2,180,3,'#f2c14e');r(23,5,1,6,'#1b1b22');r(21,10,5,3,'#474d58');
  r(120,10,24,32,'#9aa3ad');r(122,13,9,26,'#a8d6ff');r(133,13,9,26,'#a8d6ff');r(131,0,2,10,'#474d58');r(128,10,8,2,'#52a84a');r(116,42,32,3,'#6c7380');
  r(0,46,200,26,'#cc9450');for(let i=0;i<70;i++)r(fl(rnd()*198),47+fl(rnd()*24),3,1,i%2?'#f2c14e':'#a0703a');for(const[px,c]of[[58,'#ee7ab4'],[84,'#2db3a6'],[158,'#9a6dcf']] as [number,string][]){r(px,38,18,11,'#c49a22');r(px+2,40,14,1,'#806418');r(px+2,44,14,1,'#806418');r(px+2,35,14,4,c)}
  for(let i=0;i<200;i+=10){r(i,17+((i/10)%3),6,1,'#fbf7ee');r(i+1,18+((i/10)%3),4,3,['#c8323b','#fbf7ee','#f2c14e'][(i/10)%3])}r(66,56,66,10,'#c8323b');r(66,56,66,1,'#e8636d')},
 w_roof(r,x,rnd){['#673c92','#ee7ab4','#f09440','#f9c486'].forEach((c,i)=>r(0,i*10,200,10,c));r(0,38,200,8,'#3d6b34');for(let k=0;k<13;k++){r(k*16,35,10,5,'#d8ccbf');r(k*16-1,33,12,3,'#97242c')}
  r(176,0,4,44,'#f2c14e');for(let y=2;y<44;y+=5)r(176,y,4,1,'#806418');r(70,2,120,3,'#f2c14e');r(99,5,1,9,'#1b1b22');for(let k=0;k<12;k++){const a=k/12*Math.PI*2;r(97+Math.round(Math.cos(a)*7),19+Math.round(Math.sin(a)*5),4,3,k%3?'#2e7a3e':'#c8323b')}r(94,25,1,9,'#f2c14e');r(104,25,1,9,'#3b6fd1');
  for(const px of[8,60,112]){for(let k=0;k<26;k++){r(px+k,48-k,3,3,'#cc9450');r(px+52-k,48-k,3,3,'#a0703a')}}r(0,22,200,3,'#b58a62');for(let i=0;i<200;i+=12)r(i,8+(i%5),7,4,['#c8323b','#fbf7ee','#f2c14e'][(i/12)%3]);
  r(0,48,200,24,'#cc9450');for(let y=48;y<72;y+=6)r(0,y,200,1,'#8a6142');for(let i=0;i<9;i++)r((i*47)%190,49+(i*13)%20,1,6,'#8a6142');r(20,56,60,4,'#e8c088');r(24,60,3,8,'#5e3f28');r(73,60,3,8,'#5e3f28');for(let k=0;k<6;k++)r(26+k*8,51,3,5,k%2?'#2e7a3e':'#a8d6ff');for(let k=0;k<7;k++)r(130+k*7,64+(k*3)%5,2,1,'#fbf7ee')},
 b_campus(r,x,rnd){['#5a9ac8','#7fb8dc','#a8d6f0','#d0ecf4'].forEach((c,i)=>r(0,i*6,200,6,c));
  r(0,20,200,26,'#5a8a44');r(20,16,150,8,'#5a8a44');for(let i=0;i<40;i++)r(fl(rnd()*200),20+fl(rnd()*24),2,1,i%2?'#4a7438':'#6a9a50');
  r(54,8,92,34,'#9aa3ad');r(54,8,92,3,'#c9ced6');for(let y=14;y<34;y+=8){r(58,y,84,4,'#2f5a7a');for(let i=60;i<140;i+=9)r(i,y,1,4,'#c9ced6')}r(90,34,20,10,'#2b2f35');
  r(0,42,200,30,'#a2967f');for(let i=0;i<200;i+=20)r(i,42,1,30,'#8a8070');r(0,52,200,1,'#8a8070');r(0,63,200,1,'#8a8070');
  r(160,34,16,14,'#d8ccbf');r(163,20,10,14,'#177d7d');r(164,22,3,3,'#f2c14e');r(169,22,3,3,'#f2c14e');r(161,18,14,2,'#2b2f35');
  r(12,24,34,18,'#8a6142');r(14,26,30,14,'#cc9450');for(const[nx,c]of[[16,'#f4efe6'],[24,'#faea9c'],[33,'#a8d6ff']] as [number,string][])r(nx,28,7,8,c);r(14,42,3,8,'#5e3f28');r(41,42,3,8,'#5e3f28')},
 /* R4 part 2: the shared kitchen (fridge with padlocks, rota, sink) and the practical lab (benches, fume hood, freezer) */
 b_kitchen(r,x,rnd){r(0,0,200,50,'#f0c080');r(0,30,200,20,'#d8ccbf');for(let i=0;i<200;i+=10)r(i,30,1,20,'#a99b8b');r(0,40,200,1,'#a99b8b');
  r(14,6,32,44,'#f4efe6');r(14,20,32,1,'#9aa3ad');for(let i=0;i<5;i++)r(18+i*5,24,3,4,'#c49a22');r(60,8,24,18,'#fbf7ee');for(let i=0;i<4;i++)r(63,11+i*4,18-i*3,1,'#c8323b');
  r(96,34,104,16,'#8a6142');r(96,32,104,3,'#9aa3ad');for(let i=0;i<9;i++)r(112+fl(rnd()*30),20+i,14,2,i%2?'#fbf7ee':'#a8d6ff');r(160,6,30,18,'#7fb0d0');r(174,6,1,18,'#f4efe6');
  r(0,50,200,22,'#cc9450');for(let i=0;i<200;i+=20)for(let k=0;k<2;k++)r(i+k*10,50+k*11,10,11,'#b58a62')},
 b_lab(r,x,rnd){r(0,0,200,50,'#d8e4e4');r(0,0,200,4,'#9aa3ad');for(let i=10;i<200;i+=50)r(i,4,30,2,'#fbf7ee');r(8,10,50,38,'#c9ced6');r(12,14,42,20,'#2f5a7a');r(14,26,8,8,'#94d26a');r(30,24,6,10,'#ee7ab4');
  r(70,34,80,16,'#f4efe6');r(70,32,80,3,'#2b2f36');for(const[i,c]of[[76,'#94d26a'],[88,'#2db3a6'],[104,'#f2c14e'],[120,'#ee7ab4']] as [number,string][])r(i,24,5,8,c),r(i+1,20,3,4,'#a8d6ff');
  r(162,6,30,44,'#c9ced6');r(166,12,22,10,'#1b2550');r(169,15,10,3,'#6fa0f0');r(186,26,2,14,'#474d58');r(0,50,200,22,'#a9b8b8');for(let i=0;i<200;i+=20)r(i,50,1,22,'#8c9a9a');r(0,60,200,1,'#8c9a9a')},
 /* R4 part 3: the occupied lecture hall (rows of folding seats going up, banners, sleeping bags) and the glasshouse (white ribs, ferns, a purple lamp) */
 b_lecture(r,x,rnd){r(0,0,200,50,'#d8ccbf');r(0,0,200,6,'#7d7267');for(let i=20;i<200;i+=60)r(i,2,30,2,'#faea9c');for(let k=0;k<4;k++){const y=14+k*9;r(0,y+5,200,4,'#7d7267');for(let i=4-k;i<200;i+=11)r(i,y,8,6,k%2?'#a0703a':'#cc9450')}
  for(let i=0;i<9;i++){const k=i%4;r(8+fl(rnd()*180),12+k*9,12,4,['#3b6fd1','#c8323b','#2db3a6','#9a6dcf'][k])}r(30,4,60,10,'#fbf7ee');for(let i=34;i<86;i+=6)r(i,7,4,4,'#c8323b');r(118,6,50,8,'#faea9c');for(let i=122;i<164;i+=6)r(i,8,4,3,'#2b2f36');
  r(0,50,200,22,'#b58a62');for(let i=0;i<200;i+=18)r(i,50,1,22,'#8a6142');r(0,60,200,1,'#8a6142');r(150,40,26,14,'#8a6142');r(148,38,30,3,'#5e3f28')},
 b_glass(r,x,rnd){['#7fb0d0','#a8d6ff','#bdf2e6'].forEach((c,i)=>r(0,i*17,200,17,c));for(let i=0;i<200;i+=20)r(i,0,2,50,'#fbf7ee');for(const y of[12,28])r(0,y,200,1,'#fbf7ee');
  for(let i=0;i<26;i++){const h=8+fl(rnd()*18);r(fl(rnd()*196),50-h,5,h,['#2e7a3e','#52a84a','#1d4a30'][i%3])}r(130,4,24,4,'#474d58');r(134,8,16,34,'#cdb2f0');r(20,34,10,14,'#cc6526');r(22,18,6,16,'#52a84a');for(let i=0;i<8;i++)r(fl(rnd()*196),30+fl(rnd()*16),3,2,'#ee7ab4');
  r(0,46,200,5,'#8a6142');r(0,51,200,21,'#a99b8b');for(let i=0;i<200;i+=16)r(i,51,1,21,'#7d7267');r(0,61,200,1,'#7d7267')},
 /* R4 part 5: Gallows Hill (three old pillars, hammocks, tents, the town far below) and the Clean Room (white panels, a yellow window, a grille floor) */
 b_hill(r,x,rnd){['#6fa0f0','#a8d6ff','#f9c486'].forEach((c,i)=>r(0,i*12,200,12,c));r(0,34,200,16,'#5a8a44');for(let i=0;i<24;i++)r(i*9,31-(i*5)%4,7,5,i%3?'#d8ccbf':'#9a6a4c');
  for(const i of[60,100,140]){r(i,8,9,42,'#d8ccbf');r(i+6,8,3,42,'#a99b8b');r(i-1,6,11,3,'#f4efe6')}for(let i=0;i<31;i++){const y=24+Math.round(Math.sin(i/30*Math.PI)*9);r(69+i,y,1,4,'#c8323b');r(109+i,y-2,1,4,'#f2c14e')}
  for(let k=0;k<14;k++){r(24-k,30+k,2+k*2,1,'#f09440');r(176-k,30+k,2+k*2,1,'#3b6fd1')}r(23,36,4,8,'#1b1b22');r(175,36,4,8,'#1b1b22');
  r(0,46,200,26,'#3d6b34');for(let i=0;i<60;i++)r(fl(rnd()*198),47+fl(rnd()*24),2,1,i%2?'#5a8a44':'#2e4a2b');r(84,60,20,3,'#9aa3ad');r(90,54,8,6,'#f09440')},
 b_clean(r,x,rnd){r(0,0,200,50,'#f4efe6');for(let i=0;i<200;i+=25)r(i,0,1,50,'#c9ced6');r(0,0,200,5,'#9aa3ad');for(let i=6;i<200;i+=32)r(i,1,20,3,'#fbf7ee');r(56,12,58,24,'#c49a22');r(58,14,54,20,'#faea9c');r(70,22,12,12,'#c49a22');r(92,18,10,16,'#c49a22');
  r(8,12,30,38,'#9aa3ad');r(11,15,24,35,'#a8d6ff');for(let y=18;y<46;y+=6){r(11,y,3,2,'#474d58');r(32,y,3,2,'#474d58')}r(130,24,24,26,'#c9ced6');r(134,28,16,8,'#0e4650');r(162,14,30,36,'#474d58');for(let y=18;y<46;y+=6)for(let i=0;i<4;i++)r(166+i*6,y,3,2,['#94d26a','#c8323b','#f2c14e'][fl(rnd()*3)]);
  r(0,50,200,22,'#c9ced6');for(let i=0;i<200;i+=12)r(i,50,1,22,'#9aa3ad');for(let y=55;y<72;y+=6)r(0,y,200,1,'#9aa3ad');r(8,56,36,8,'#6fa0f0')},
 /* R4 part 6: the University Canteen (counter, hatch, plates up to the ceiling) and the Excellence Pit (earth walls, a digger, a crane, a very big sign) */
 b_canteen(r,x,rnd){r(0,0,200,50,'#f4efe6');for(let y=0;y<26;y+=6)for(let i=0;i<200;i+=8)r(i,y,7,5,(i+y)%5?'#bdf2e6':'#70dcc9');r(0,26,200,2,'#177d7d');r(50,6,84,20,'#474d58');r(53,9,78,17,'#191c20');for(const px of[60,82,104]){r(px,16,14,10,'#9aa3ad');r(px,15,14,2,'#c9ced6');r(px+4,11,2,3,'#d8ccbf')}
  r(40,28,110,20,'#cc9450');r(40,28,110,3,'#c9ced6');for(let i=44;i<148;i+=14)r(i,33,1,14,'#a0703a');for(const[px,h]of[[6,30],[18,38],[164,34],[176,42],[188,26]])for(let k=0;k<h;k+=3)r(px+(k%2),48-k,11,2,k%4?'#fbf7ee':'#d8ccbf');
  r(144,6,18,16,'#fbf7ee');r(146,8,14,2,'#c8323b');for(let y=12;y<21;y+=3)r(146,y,8,1,'#7d7267');r(0,50,200,22,'#d8ccbf');for(let i=0;i<200;i+=14)for(let y=50;y<72;y+=7)if((i/14+(y-50)/7)%2)r(i,y,14,7,'#a99b8b');r(20,60,60,4,'#cc6526');r(120,64,56,4,'#2db3a6')},
 b_pit(r,x,rnd){['#7fb0d0','#a8d6ff','#d8ccbf'].forEach((c,i)=>r(0,i*7,200,7,c));r(0,18,200,32,'#8a6142');r(0,18,200,3,'#5a8a44');r(0,30,200,2,'#5e3f28');r(0,40,200,2,'#5e3f28');for(let i=0;i<50;i++)r(fl(rnd()*196),22+fl(rnd()*26),3,1,i%2?'#b58a62':'#5e3f28');
  r(168,0,4,50,'#f2c14e');r(110,3,86,3,'#f2c14e');r(120,6,1,14,'#474d58');r(116,20,9,5,'#9aa3ad');r(20,4,58,24,'#fbf7ee');r(23,7,52,5,'#3b6fd1');r(23,15,36,2,'#7d7267');r(23,19,44,2,'#7d7267');r(28,28,3,16,'#8a6142');r(68,28,3,16,'#8a6142');
  r(96,32,30,12,'#f2c14e');r(98,26,13,8,'#a8d6ff');r(92,44,38,6,'#1b1b22');for(let k=0;k<12;k++)r(126+k,32-k,3,3,'#c49a22');for(let k=0;k<9;k++)r(138+k,21+k*2,3,3,'#c49a22');r(142,38,10,7,'#474d58');
  r(0,50,200,22,'#a0703a');for(let i=0;i<50;i++)r(fl(rnd()*196),51+fl(rnd()*20),4,1,i%2?'#6e4a24':'#cc9450');r(24,60,40,5,'#7fb0d0');for(let i=0;i<200;i+=12)r(i,69,6,2,'#c8323b')},
 /* R4 part 8: the Floor Party (a dark common room, fairy lights, a sofa, the fridge in the corner) and the Library (tall shelves, green lamps, one screen still on) */
 b_party(r,x,rnd){r(0,0,200,50,'#38215a');r(0,0,200,4,'#1b1b22');for(let i=0;i<200;i+=8)r(i,6+Math.round(3*Math.sin(i/14)),2,2,['#f2c14e','#ee7ab4','#2db3a6','#c8323b'][(i/8)%4]);
  r(60,14,76,10,'#fbf7ee');for(let i=0;i<8;i++)r(65+i*9,17,6,4,['#c8323b','#cc6526','#3b6fd1'][i%3]);r(14,30,54,18,'#177d7d');r(14,24,54,8,'#2db3a6');r(10,28,6,20,'#177d7d');r(66,28,6,20,'#177d7d');r(26,26,12,8,'#ee7ab4');
  r(152,12,28,38,'#d8ccbf');r(152,24,28,1,'#7d7267');r(155,15,2,7,'#7d7267');r(155,28,2,12,'#7d7267');for(let k=0;k<5;k++)r(172,14+k*7,4,4,'#c49a22');r(150,8,32,5,'#c8323b');r(180,14,1,35,'#a8d6ff');
  r(0,50,200,22,'#5e3f28');for(let y=55;y<72;y+=6)r(0,y,200,1,'#3e2a1f');for(let i=0;i<40;i++)r(fl(rnd()*196),51+fl(rnd()*19),2,1,['#f2c14e','#ee7ab4','#2db3a6','#fbf7ee'][i%4]);r(92,56,44,8,'#2e7a3e');for(const px of[95,99,103,125,129])r(px,54,3,4,'#c8323b')},
 b_library(r,x,rnd){r(0,0,200,50,'#8a6142');r(0,0,200,5,'#5e3f28');for(const px of[4,54,150]){r(px,8,44,42,'#5e3f28');for(let y=11;y<46;y+=9)for(let i=2;i<41;i+=3){const c=['#97242c','#2c4ba6','#2e7a3e','#c49a22','#d8ccbf'][fl(rnd()*5)];r(px+i,y+(i%2),2,7-(i%2),c)}}
  r(104,6,40,32,'#fbf7ee');for(let i=0;i<4;i++)r(106+i*10,8,8,28,'#7fb0d0');r(104,21,40,1,'#fbf7ee');r(112,38,24,12,'#a0703a');r(118,30,12,8,'#2b2f36');r(119,31,10,6,'#bdf2e6');for(let k=0;k<3;k++)r(120,32+k*2,6-k,1,'#177d7d');
  r(0,50,200,22,'#97242c');r(0,50,200,2,'#5c1a24');for(let i=0;i<200;i+=10)r(i,70,5,2,'#c49a22');for(const px of[20,146]){r(px,58,42,6,'#a0703a');r(px+17,52,8,3,'#2e7a3e');r(px+20,55,2,3,'#c49a22')}},
 /* R4 part 9: the Endless Plenary (a striped marquee, benches, the fridge with one padlock left) and the Grants Office (cabinets, a glass post tube, a projector picture) */
 b_plenary(r,x,rnd){for(let i=0;i<200;i+=20){r(i,0,10,50,'#f4efe6');r(i+10,0,10,50,'#cc6526')}r(0,0,200,3,'#8a3d16');for(let i=0;i<200;i+=10)r(i,3,8,4,(i/10)%2?'#f4efe6':'#c8323b');r(98,0,4,50,'#a0703a');
  r(20,14,56,16,'#fbf7ee');r(24,18,34,3,'#c8323b');for(let k=0;k<3;k++)r(24,23+k*2,40-k*8,1,'#7d7267');for(let k=0;k<12;k++)r(112+(k%6)*7,14+(k>5?9:0)+k%3,5,7,['#faea9c','#f4efe6','#a8d6ff','#f9c2dc'][k%4]);
  r(160,12,26,38,'#d8ccbf');r(160,24,26,1,'#7d7267');r(163,15,2,7,'#7d7267');r(163,28,2,12,'#7d7267');r(180,28,5,5,'#c49a22');r(186,13,2,36,'#a8d6ff');
  r(0,50,200,22,'#3d6b34');for(let i=0;i<50;i++)r(fl(rnd()*196),51+fl(rnd()*19),2,1,['#5a8a44','#2e4a2b','#f4efe6'][i%3]);for(const px of[14,62,112]){r(px,58,36,4,'#cc9450');r(px+3,62,3,5,'#6e4a24');r(px+30,62,3,5,'#6e4a24')}},
 b_grants(r,x,rnd){r(0,0,200,50,'#c9ced6');r(0,0,200,5,'#f4efe6');for(let i=10;i<200;i+=48)r(i,2,26,2,'#faea9c');for(const px of[4,24,44]){r(px,14,18,36,'#6c7380');for(let k=0;k<4;k++){r(px+1,15+k*9,16,7,'#9aa3ad');r(px+6,17+k*9,6,2,'#f4efe6')}}r(4,9,40,5,'#f4efe6');r(40,11,3,3,'#c8323b');
  r(74,10,62,28,'#474d58');r(76,12,58,24,'#fbf7ee');for(let k=0;k<5;k++)r(82+k*9,32-k*4,6,3+k*4,k===4?'#c8323b':'#3b6fd1');r(0,7,200,3,'#a8d6ff');r(108,6,8,5,'#97242c');r(158,7,4,30,'#a8d6ff');
  r(146,36,40,14,'#a0703a');r(152,33,16,3,'#c49a22');r(172,28,8,8,'#fbf7ee');r(0,50,200,22,'#2f5a7a');for(let i=0;i<34;i++)r(fl(rnd()*194),51+fl(rnd()*18),4,2,i%5?'#f4efe6':'#e8636d')},
 o_swan(r,x,rnd){['#5a9ac8','#7fb8dc','#a8d6f0','#d0ecf4'].forEach((c,i)=>r(0,i*6,200,6,c));
  for(let i=0;i<9;i++){const hx=i*22,h=8+fl(rnd()*5);r(hx,28-h,20,h,['#e8dcc0','#f0c080','#f29aa8','#bdd8c0'][i%4]);r(hx,26-h,20,3,'#9a4a32');for(let wx=hx+3;wx<hx+18;wx+=6)r(wx,31-h,3,3,'#2c4ba6')}
  r(0,28,200,14,'#2f5a7a');for(let i=0;i<30;i++)r(fl(rnd()*200),29+fl(rnd()*12),4,1,i%2?'#5f8fb0':'#3d6a8a');
  for(const sx of[40,96,150])r(sx,34,8,3,'#f4efe6'),r(sx,30,2,5,'#f4efe6'),r(sx-2,30,2,1,'#f09440');
  r(0,42,200,30,'#4a8a3e');for(let i=0;i<50;i++)r(fl(rnd()*200),44+fl(rnd()*26),2,1,i%2?'#5aa04a':'#3d7434');
  r(150,20,42,26,'#f4efe6');r(150,20,42,4,'#ee7ab4');r(156,27,20,8,'#a8d6ff');r(154,44,8,6,'#2b2f35');r(180,44,8,6,'#2b2f35');
  r(8,36,34,2,'#c9ced6');r(8,40,34,2,'#9aa3ad');r(8,44,34,2,'#c9ced6');r(6,33,3,16,'#474d58');r(41,33,3,16,'#474d58')},
 s_dom(r,x,rnd){['#5a8ac0','#7fb0d0','#a8d6ff','#c8e8f0'].forEach((c,i)=>r(0,i*8,200,8,c));
  for(const sx of[72,116])r(sx,6,12,44,'#9aa3ad'),r(sx+3,0,6,6,'#9aa3ad'),r(sx+5,14,2,30,'#6c7380');r(84,16,32,34,'#9aa3ad');r(94,20,12,10,'#c8323b');r(96,22,8,6,'#3b6fd1');r(94,36,12,14,'#2b2f36');
  for(const[hx,c]of[[0,'#f09440'],[30,'#faea9c'],[140,'#f29aa8'],[170,'#bdf2e6']] as [number,string][]){r(hx,18,30,32,c);r(hx+6,12,18,6,c);for(let wx=hx+4;wx<hx+26;wx+=8)r(wx,24,4,5,'#2c4ba6'),r(wx,36,4,5,'#2c4ba6')}
  r(150,34,40,16,'#8a6142');r(148,30,44,4,'#c8323b');for(let i=148;i<192;i+=6)r(i,30,3,4,'#f4efe6');
  r(0,50,200,22,'#7d7267');for(let y=52;y<72;y+=4)for(let i=(y/4%2)*5;i<200;i+=10)r(i,y,8,3,'#8e8378')},
 /* R3 part 2: the beer garden (chestnuts, lamps, long tables) and the show flat (glass front, white sofa, crane outside) */
 o_beer(r,x,rnd){['#e8a868','#f0c080','#f4d8a0','#f8e8c0'].forEach((c,i)=>r(0,i*7,200,7,c));r(66,16,70,34,'#e8dcc0');r(62,10,78,7,'#9a4a32');r(92,30,16,20,'#5e3f28');for(const wx of[72,120])r(wx,24,9,9,'#faea9c');
  for(const tx of[0,34,144,176]){r(tx+12,24,4,26,'#5e3f28');r(tx,4,30,20,'#2e4a2b');r(tx+4,0,20,8,'#3d6b34')}for(let i=4;i<200;i+=12)r(i,22+(i/12%2),3,3,'#faea9c');
  r(0,50,200,22,'#a99b8b');for(let i=0;i<50;i++)r(fl(rnd()*200),51+fl(rnd()*20),2,1,i%2?'#8e8378':'#c8bca8');for(const tx of[12,130]){r(tx,54,56,3,'#cc9450');r(tx+6,57,3,8,'#2e7a3e');r(tx+46,57,3,8,'#2e7a3e');r(tx+20,49,4,5,'#f2c14e');r(tx+20,48,4,1,'#f4efe6')}},
 o_flat(r,x,rnd){r(0,0,200,50,'#fbf7ee');['#7fb0d0','#a8d6ff','#bdf2e6'].forEach((c,i)=>r(12,5+i*8,128,8,c));r(12,29,128,14,'#2f5a7a');for(let i=0;i<14;i++)r(14+fl(rnd()*120),31+fl(rnd()*10),5,1,'#7fb0d0');
  r(104,8,2,30,'#f2c14e');r(84,8,40,2,'#f2c14e');r(88,10,1,9,'#9aa3ad');for(const wx of[10,52,96,140])r(wx,4,2,40,'#2b2f36');r(10,3,132,2,'#2b2f36');r(10,43,132,2,'#2b2f36');
  r(154,10,30,20,'#2db3a6');r(158,14,22,12,'#fbf7ee');r(0,50,200,22,'#d8ccbf');for(let y=55;y<72;y+=6)r(0,y,200,1,'#b8a888');r(20,46,50,8,'#f4efe6');r(20,40,50,6,'#d8ccbf');r(150,56,40,8,'#52a84a')},
 /* R3 part 3: the old high street (baker, outfitter, the endless sale) and the courtyard of Phase One (white cubes, glass balconies, the river) */
 o_street(r,x,rnd){['#7fb0d0','#a8d6ff','#c8e8f0'].forEach((c,i)=>r(0,i*5,200,5,c));for(const[hx,c,s]of[[0,'#f0c080','#c8323b'],[50,'#bdd8c0','#2e7a3e'],[100,'#e8dcc0','#c8323b'],[150,'#f6a5a8','#3b6fd1']] as [number,string,string][]){r(hx,8,50,42,c);for(let k=0;k<4;k++)r(hx+k*4,6-k*2,50-k*8,2,k%2?'#a85a3a':'#8a3a2a');for(let wx=hx+6;wx<hx+44;wx+=14)r(wx,13,8,8,'#2c4ba6');r(hx+2,24,46,5,s);for(let i=hx+2;i<hx+46;i+=8)r(i,26,4,4,'#fbf7ee');r(hx+5,31,24,14,'#faea9c');r(hx+34,31,10,19,'#5e3f28')}
  r(0,50,200,22,'#8e8378');for(let y=52;y<72;y+=4)for(let i=(y/4%2)*5;i<200;i+=10)r(i,y,8,3,'#a99b8b')},
 o_phase(r,x,rnd){['#7fb0d0','#a8d6ff','#bdf2e6'].forEach((c,i)=>r(0,i*10,200,10,c));r(0,30,200,18,'#2f5a7a');for(let i=0;i<24;i++)r(fl(rnd()*200),32+fl(rnd()*14),5,1,'#7fb0d0');
  for(const[bx,w,t]of[[6,64,4],[130,66,10]] as [number,number,number][]){r(bx,t,w,48-t,'#fbf7ee');for(let y=t+4;y<42;y+=12){r(bx+4,y,w-8,8,'#a8d6ff');r(bx+w/2,y,1,8,'#474d58');r(bx+2,y+8,w-4,2,'#9aa3ad')}}
  r(0,46,200,5,'#52a84a');r(0,51,200,21,'#d8ccbf');for(let i=0;i<200;i+=25)r(i,51,1,21,'#b8a888');r(0,60,200,1,'#b8a888');r(80,42,38,3,'#f09440');r(76,43,46,1,'#cc6526')},
 /* R3 part 5: the Boathouse (dark timber, open doors to the river, boats on racks) and the Infinity Pool (a rooftop at dusk, the river behind the edge) */
 o_boat(r,x,rnd){r(0,0,200,50,'#5e3f28');for(let i=0;i<200;i+=10)r(i,0,1,50,'#3e2a1f');r(0,6,200,3,'#3e2a1f');
  r(66,12,66,38,'#a8d6ff');r(66,30,66,20,'#2f5a7a');r(66,28,66,3,'#5a8a44');for(let i=0;i<14;i++)r(68+fl(rnd()*58),33+fl(rnd()*15),5,1,'#7fb0d0');r(63,10,3,40,'#2e7a3e');r(132,10,3,40,'#2e7a3e');
  r(6,16,50,5,'#c8323b');r(10,21,42,2,'#97242c');r(6,32,50,5,'#3b6fd1');r(10,37,42,2,'#2c4ba6');r(146,14,3,34,'#b58a62');r(156,14,3,34,'#b58a62');r(170,24,18,26,'#474d58');r(173,38,12,8,'#f09440');
  r(0,50,200,22,'#8a6142');for(let y=53;y<72;y+=5)r(0,y,200,1,'#5e3f28')},
 o_pool(r,x,rnd){['#673c92','#bf3f85','#f09440','#f9c486'].forEach((c,i)=>r(0,i*7,200,7,c));r(0,26,200,8,'#2f5a7a');for(let i=0;i<12;i++)r(fl(rnd()*195),27+fl(rnd()*6),5,1,'#f9c486');
  r(18,4,10,30,'#454b54');r(16,2,14,3,'#177d7d');r(0,34,200,16,'#2db3a6');r(0,34,200,1,'#bdf2e6');for(let i=0;i<18;i++)r(fl(rnd()*190),36+fl(rnd()*12),8,1,'#70dcc9');
  r(0,50,200,22,'#d8ccbf');for(let i=0;i<200;i+=20)r(i,50,1,22,'#a99b8b');r(0,60,200,1,'#a99b8b');for(const i of[14,60,150]){r(i,54,26,3,'#b58a62');r(i+2,52,20,2,'#fbf7ee')}},
 /* R3 part 6: the Old Brewery (a vaulted ice cellar with barrels and the copper kettle) and the Quiet Lounge (a glass pavilion, curtains, soft light) */
 o_brew(r,x,rnd){r(0,0,200,50,'#6a4030');for(let y=0;y<50;y+=5)for(let i=(y/5%2)*6;i<200;i+=12)r(i,y,11,4,(i+y)%7?'#7d4a38':'#8a5642');for(let i=0;i<200;i+=66){r(i,0,5,50,'#4f463e');r(i+5,0,8,4,'#4f463e');r(i+58,0,8,4,'#4f463e')}
  for(const[px,py]of[[14,32],[34,32],[24,18]] as [number,number][]){r(px,py,18,16,'#a0703a');r(px,py+3,18,2,'#9aa3ad');r(px,py+11,18,2,'#9aa3ad');r(px+7,py+7,4,3,'#5e3f28')}
  r(84,24,36,24,'#cc6526');r(84,30,36,2,'#f2c14e');r(98,8,8,16,'#cc6526');r(88,20,28,4,'#cc6526');r(90,47,24,3,'#f09440');for(const px of[142,160,178]){r(px,34,16,15,'#a8d6ff');r(px,34,16,3,'#bdf2e6')}r(150,20,16,14,'#a8d6ff');r(150,20,16,3,'#bdf2e6');
  r(0,50,200,22,'#4f463e');for(let i=0;i<200;i+=16)r(i,50,1,22,'#34373c');r(0,60,200,1,'#34373c')},
 o_lounge(r,x,rnd){r(0,0,200,50,'#bdf2e6');r(0,24,200,10,'#4a7ea6');r(0,34,200,16,'#5a8a44');for(let i=0;i<10;i++)r(fl(rnd()*190),26+fl(rnd()*6),6,1,'#a8d6ff');for(let i=0;i<200;i+=40)r(i,0,2,50,'#474d58');r(0,0,200,4,'#474d58');
  for(const px of[0,186]){r(px,4,14,46,'#fbf7ee');for(let i=3;i<14;i+=4)r(px+i,4,1,46,'#d8ccbf')}r(70,8,60,9,'#177d7d');r(76,12,48,1,'#fbf7ee');
  r(24,36,30,12,'#d8ccbf');r(24,30,6,12,'#d8ccbf');r(146,36,30,12,'#d8ccbf');r(170,30,6,12,'#d8ccbf');r(94,26,2,24,'#8a6142');r(88,22,14,8,'#faea9c');
  r(0,50,200,22,'#b58a62');for(let y=54;y<72;y+=5)r(0,y,200,1,'#8a6142');r(60,57,80,10,'#cdb2f0')},
 /* R3 part 8: the Allotments (hedge, sheds, bean poles, plots) and the Gallery (a white cube with three pictures and a neon word) */
 o_plots(r,x,rnd){['#4a7ea6','#7fb0d0','#a8d6ff'].forEach((c,i)=>r(0,i*8,200,8,c));r(0,22,200,28,'#2e4a2b');for(let i=0;i<200;i+=9)r(i,19+(i%2)*2,8,6,'#3d6b34');
  for(const[px,c]of[[18,'#8a6142'],[92,'#2e7a3e'],[150,'#97242c']] as [number,string][]){r(px,20,30,30,c);r(px-3,16,36,5,'#5e3f28');r(px+5,28,8,22,'#3e2a1f');r(px+18,27,8,7,'#a8d6ff')}r(20,24,3,1,'#fbf7ee');r(20,29,3,1,'#fbf7ee');
  for(const px of[62,70,78,132,140]){r(px,14,1,36,'#b58a62');r(px-2,22,5,3,'#5a8a44');r(px-2,34,5,3,'#5a8a44')}
  r(0,50,200,22,'#5e3f28');for(let y=53;y<72;y+=6)for(let i=(y%4)*2;i<200;i+=12){r(i,y+2,12,1,'#3e2a1f');r(i+3,y,4,2,i%5?'#52a84a':'#94d26a')}r(84,50,14,22,'#a99b8b')},
 o_gallery(r,x,rnd){r(0,0,200,50,'#fbf7ee');r(0,0,200,4,'#474d58');for(let i=12;i<200;i+=30)r(i,4,5,3,'#2b2f36');r(0,47,200,3,'#d8ccbf');
  r(16,12,36,24,'#1b1b22');r(18,14,32,20,'#f2c14e');r(26,18,14,12,'#c8323b');r(68,10,24,28,'#1b1b22');r(70,12,20,24,'#2c4ba6');r(74,22,12,2,'#fbf7ee');r(164,20,2,2,'#474d58');
  r(108,14,40,2,'#ee7ab4');r(108,20,26,2,'#ee7ab4');r(138,20,10,2,'#ee7ab4');for(const px of[54,94,168])r(px,32,2,2,'#c8323b');r(176,30,16,20,'#d8ccbf');r(180,22,8,8,'#2db3a6');
  r(0,50,200,22,'#a99b8b');for(let y=55;y<72;y+=6)r(0,y,200,1,'#7d7267');r(70,58,60,6,'#2b2f36')},
 /* R3 part 9: the Pump House (brick hall, two arched windows, the green engine, the wall of flood marks) and the Penthouse (glass front over the roofs, a white sofa, the panel that says welcome) */
 o_pump(r,x,rnd){r(0,0,200,50,'#97242c');for(let y=0;y<50;y+=5){r(0,y,200,1,'#5c1a24');for(let i=(y%2)*6;i<200;i+=12)r(i,y,1,5,'#5c1a24')}r(0,0,200,4,'#474d58');
  for(const px of[14,150]){r(px,12,30,28,'#d8ccbf');r(px+4,8,22,4,'#d8ccbf');r(px+3,14,24,24,'#4a7ea6');r(px+3,30,24,8,'#2f5a7a');r(px+14,12,2,28,'#d8ccbf');r(px,24,30,2,'#d8ccbf')}
  r(50,4,34,46,'#d8ccbf');[7,20,29,35,42].forEach((y,i)=>{r(52,y,[30,16,20,12,18][i],1,i?'#3b6fd1':'#1b2550')});r(50,4,34,3,'#2f5a7a');
  r(96,26,42,24,'#2e7a3e');r(100,18,18,8,'#2e7a3e');r(120,14,22,22,'#1d4a30');r(125,19,12,12,'#97242c');r(129,23,4,4,'#f2c14e');r(138,40,40,6,'#6c7380');
  r(0,50,200,22,'#6c7380');for(let i=0;i<200;i+=20)r(i,50,1,22,'#474d58');r(20,58,70,5,'#4a7ea6');r(110,64,60,4,'#4a7ea6')},
 o_pent(r,x,rnd){['#673c92','#bf3f85','#f09440','#f9c486'].forEach((c,i)=>r(0,i*10,200,10,c));for(let i=0;i<200;i+=16){const h=6+(i*7)%9;r(i,46-h,15,h+4,i%32?'#5e3f28':'#6e4632');r(i+4,48-h,2,2,'#f2c14e')}
  r(0,0,200,5,'#fbf7ee');for(let i=0;i<200;i+=40)r(i,0,2,50,'#c9ced6');r(0,47,200,3,'#c9ced6');r(150,0,50,50,'#fbf7ee');r(158,12,34,16,'#1b2550');r(162,16,26,2,'#70dcc9');r(166,21,18,2,'#70dcc9');
  r(30,30,60,20,'#fbf7ee');r(30,38,60,12,'#d8ccbf');r(26,34,6,16,'#f4efe6');r(88,34,6,16,'#f4efe6');r(110,34,34,16,'#2b2f36');r(110,33,34,2,'#c9ced6');r(116,31,8,2,'#c8323b');r(130,31,8,2,'#c8323b');
  r(0,50,200,22,'#d8ccbf');for(let i=0;i<200;i+=25)r(i,50,1,22,'#a99b8b');r(34,57,58,8,'#2db3a6')},
 /* R2 part 2: the museum courtyard (arcades, a glass case, a lamp) and Key Box Alley (narrow houses, key boxes by every door) */
 s_museum(r,x,rnd){['#e8a868','#f0c080','#f4d8a0','#f8e8c0'].forEach((c,i)=>r(0,i*8,200,8,c));
  r(0,14,200,36,'#d8c8a8');for(let i=6;i<200;i+=32)r(i,26,20,24,'#5e544c'),r(i+2,22,16,4,'#d8c8a8'),r(i+4,20,12,2,'#e8dcc0');r(0,14,200,3,'#b8a888');
  r(90,30,24,20,'#9fd3ff');r(90,30,24,2,'#5e3f28');r(98,36,8,10,'#9aa3ad');r(150,10,3,40,'#34373c');r(146,8,11,6,'#faea9c');
  r(0,50,200,22,'#8e8378');for(let y=52;y<72;y+=5)for(let i=(y/5%2)*6;i<200;i+=12)r(i,y,10,4,'#a99b8b');r(40,56,30,3,'#2e7a3e');r(42,59,2,6,'#5e3f28');r(66,59,2,6,'#5e3f28')},
 /* R2 part 3: the Stone Bridge (arches over the river, love locks on the railing, the cathedral behind) and the Old Market Hall (iron and glass roof, stalls) */
 s_bridge(r,x,rnd){['#9fc8e8','#b0d4ee','#c4e0f2','#d8ecf6'].forEach((c,i)=>r(0,i*6,200,6,c));
  r(150,4,10,22,'#8a8a92');r(166,4,10,22,'#8a8a92');r(152,0,6,4,'#a0a0aa');r(168,0,6,4,'#a0a0aa');r(120,14,80,12,'#9a4a32');
  r(0,26,200,14,'#2f5a7a');for(let i=0;i<200;i+=9)r(i,30+(i%3),5,1,'#5f8fb0');
  r(0,36,200,14,'#8a8070');for(let i=10;i<200;i+=50)r(i,40,30,10,'#2f5a7a'),r(i+4,38,22,2,'#8a8070');r(0,34,200,3,'#a09888');
  for(let i=4;i<200;i+=7)r(i,30,1,4,'#5e544c'),r(i,31,2,2,i%14?'#c49a22':'#c8323b');
  r(0,50,200,22,'#8e8378');for(let y=52;y<72;y+=5)for(let i=(y/5%2)*6;i<200;i+=12)r(i,y,10,4,'#a99b8b');r(20,44,6,8,'#a09888');r(18,42,10,3,'#8a8070')},
 s_markthall(r,x,rnd){['#4a5a6a','#5a6a7a','#6a7a8a'].forEach((c,i)=>r(0,i*5,200,5,c));
  for(let i=0;i<200;i+=20)r(i,0,2,30,'#2b3440');r(0,14,200,2,'#2b3440');r(0,28,200,3,'#2b3440');for(let i=10;i<200;i+=20)r(i,2,8,10,'#9fd3ff');
  r(0,31,200,19,'#7d6a5a');for(const[sx,c]of[[6,'#c8323b'],[56,'#52a84a'],[106,'#8a5aa8'],[156,'#f09440']] as [number,string][]){r(sx,30,38,5,c);for(let i=sx;i<sx+38;i+=8)r(i,30,4,5,'#f4efe6');r(sx+2,35,34,10,'#b58a62');r(sx+4,46,30,4,'#8a6142')}
  r(80,8,40,14,'#1b1b22');for(let i=84;i<116;i+=8)r(i,11,5,3,'#f2c14e');r(84,17,30,2,'#52a84a');
  r(0,50,200,22,'#a8a090');for(let y=50;y<72;y+=6)for(let i=(y/6%2)*8;i<200;i+=16)r(i,y,8,6,'#b8b0a0')},
 /* R2 part 5: the Old Salt Store (timber loft, salt sacks, a slide screen) and Stag Party Lane (narrow lane at night, key boxes, fairy lights, a hot tub on a roof) */
 s_saltstore(r,x,rnd){r(0,0,200,50,'#5e3f28');for(let i=0;i<200;i+=25)r(i,0,4,50,'#3e2a1f');r(0,8,200,3,'#3e2a1f');r(0,30,200,3,'#3e2a1f');for(let i=0;i<200;i+=50)r(i+4,11,20,1,'#3e2a1f');
  r(120,12,50,26,'#f4efe6');r(124,16,42,18,'#faea9c');r(130,20,16,10,'#c49a22');r(150,22,10,8,'#2e7a3e');
  for(const sx of[10,30,50,70])r(sx,34,16,16,'#c8a878'),r(sx+4,32,8,3,'#5e3f28'),r(sx+2,44,12,2,'#c8323b');
  r(0,50,200,22,'#8a6142');for(let y=52;y<72;y+=4)r(0,y,200,1,'#5e3f28');for(let i=0;i<30;i++)r(fl(rnd()*200),50+fl(rnd()*20),1,1,'#f4efe6')},
 /* R2 part 6: the Patrician Tower (stone room, spiral stair, arrow slit, the listed fireplace) and the Turnover Laundry (vaulted cellar, a row of machines, piles of sheets) */
 s_tower(r,x,rnd){r(0,0,200,50,'#a89c8a');for(let y=0;y<50;y+=8)for(let i=(y/8%2)*10;i<200;i+=20)r(i,y,1,8,'#7d7267');for(let y=8;y<50;y+=8)r(0,y,200,1,'#7d7267');
  r(18,8,6,30,'#3e3630');r(12,18,18,6,'#3e3630');r(19,10,4,26,'#9fd3ff');
  r(60,10,30,40,'#c8bca8');for(let y=12;y<50;y+=7)r(62+(y%14?0:14),y,14,4,'#a89c8a');
  r(120,10,60,6,'#7d7267');r(124,16,52,34,'#a89c8a');r(134,26,32,24,'#2b2f35');r(144,18,12,6,'#2e7a3e');r(148,20,4,2,'#f2c14e');r(166,18,8,4,'#c8323b');
  r(0,50,200,22,'#5e3f28');for(let y=52;y<72;y+=4)r(0,y,200,1,'#3e2a1f');r(140,56,24,8,'#c8323b')},
 s_laundry(r,x,rnd){r(0,0,200,50,'#6e6258');for(let i=0;i<200;i+=50){r(i,0,50,6,'#5e544c');r(i+4,6,42,4,'#5e544c');r(i,0,3,50,'#3e3630')}
  for(let i=8;i<200;i+=38){r(i,22,30,28,'#f4efe6');r(i,22,30,4,'#d8ccbf');r(i+7,29,16,16,'#6c7380');r(i+9,31,12,12,'#9fd3ff');r(i+24,23,2,2,'#c8323b')}
  for(let i=0;i<14;i++)r(fl(rnd()*200),fl(rnd()*18),2,2,'#e9ecef');
  r(0,50,200,22,'#8a8070');for(let y=54;y<72;y+=6)r(0,y,200,1,'#6e6258');r(30,54,22,6,'#f4efe6');r(32,50,18,4,'#e9e3c8');r(150,56,20,6,'#f4efe6')},
 /* R2 part 8: the Masons' Lodge (sky, the cathedral wall behind scaffolding, stone blocks in the yard) and the Booking Office (a dark chapel full of screens) */
 s_lodge(r,x,rnd){['#4a7ea6','#7fb0d0','#a8d6ff'].forEach((c,i)=>r(0,i*5,200,5,c));r(20,6,120,44,'#a89c8a');for(let y=10;y<50;y+=8)r(20,y,120,1,'#7d7267');
  r(60,10,20,30,'#2b2f35');r(62,12,16,26,'#3b6fd1');r(69,12,2,26,'#2b2f35');r(62,24,16,2,'#2b2f35');r(66,16,8,6,'#c8323b');
  for(let i=18;i<146;i+=24)r(i,4,2,46,'#9aa3ad');for(let y=12;y<50;y+=14)r(16,y,132,2,'#9aa3ad');r(16,26,132,2,'#8a6142');
  r(150,20,44,30,'#8a6142');r(152,22,40,6,'#5e3f28');r(160,30,10,8,'#c8bca8');r(176,32,12,6,'#c8bca8');
  r(0,50,200,22,'#8a8070');for(let i=0;i<200;i+=10)r(i,50+(i%20?0:2),1,22,'#6e6258');r(30,54,20,10,'#c8bca8');r(32,52,16,3,'#e9e3c8');r(120,58,14,8,'#c8bca8')},
 s_backoffice(r,x,rnd){r(0,0,200,50,'#3e3630');r(80,0,40,50,'#2b2f35');r(88,4,24,34,'#5e544c');r(92,8,16,28,'#8a5aa8');r(99,8,2,28,'#5e544c');r(92,20,16,2,'#5e544c');
  for(let i=6;i<200;i+=34){if(i>70&&i<124)continue;r(i,14,26,18,'#1b1b22');r(i+2,16,22,14,['#6fb7ff','#52a84a','#f2c14e'][(i/34|0)%3]);for(let k=0;k<3;k++)r(i+4,18+k*4,8+fl(rnd()*10),1,'#1b1b22');r(i+11,32,4,4,'#34373c')}
  r(0,50,200,22,'#5e544c');for(let y=54;y<72;y+=6)r(0,y,200,1,'#3e3630');for(let i=10;i<200;i+=60)r(i,54,40,6,'#8a6142');r(96,52,8,3,'#c8323b')},
 /* R2 part 9: the Founder's Crypt (low vaults, candles, the founder's empty plinth) and Listing HQ (a timbered attic, beanbag, server rack, neon sign) */
 s_crypt(r,x,rnd){r(0,0,200,50,'#3e3630');for(let i=0;i<200;i+=50){r(i,0,6,50,'#5e544c');r(i+6,0,38,6,'#4a423a');r(i+10,6,30,4,'#4a423a')}
  r(84,18,32,32,'#7d7267');r(86,20,28,4,'#a89c8a');r(92,8,16,10,'#2b2f35');for(let i=20;i<200;i+=46){r(i,30,4,10,'#f4efe6');r(i+1,27,2,3,'#f2c14e')}
  r(150,26,40,24,'#a89c8a');r(150,24,40,3,'#c8bca8');r(160,32,20,8,'#7d7267');
  r(0,50,200,22,'#5e544c');for(let i=0;i<200;i+=20)r(i,50,1,22,'#3e3630');for(let y=56;y<72;y+=8)r(0,y,200,1,'#3e3630')},
 s_hq(r,x,rnd){r(0,0,200,50,'#c8b090');for(let i=0;i<200;i+=40){r(i,0,4,50,'#5e3f28');r(i,20,40,3,'#5e3f28')}r(0,0,200,6,'#5e3f28');
  r(60,6,60,8,'#1b1b22');r(64,8,52,4,'#f29aa8');r(140,14,26,36,'#2b2f35');for(let y=18;y<48;y+=6){r(144,y,18,3,'#474d58');r(146,y+1,2,1,rnd()<.5?'#52a84a':'#6fb7ff')}
  r(14,28,40,4,'#8a6142');r(18,32,2,18,'#9aa3ad');r(48,32,2,18,'#9aa3ad');r(22,18,24,10,'#2b2f35');r(24,20,20,6,'#6fb7ff');
  r(0,50,200,22,'#8a6142');for(let i=0;i<200;i+=12)r(i,50,1,22,'#5e3f28');r(84,52,26,14,'#8a5aa8');r(86,54,22,10,'#a87ac8')},
 s_stag(r,x,rnd){['#141a32','#1a213c','#212a48'].forEach((c,i)=>r(0,i*6,200,6,c));for(let i=0;i<10;i++)r(fl(rnd()*200),fl(rnd()*14),1,1,'#d7ded9');
  for(let i=0;i<200;i+=40){const c=['#e8dcc0','#d8c8a8','#c8b090'][i/40%3];r(i,12,38,40,c);r(i,8,38,4,'#9a4a32');r(i+6,18,8,10,'#f2c14e');r(i+22,18,8,10,'#2b3440');r(i+28,38,4,5,'#2b2f35');r(i+29,39,2,1,'#6fb7ff')}
  r(84,4,30,5,'#8a6142');r(86,2,26,2,'#6fb7ff');for(let i=0;i<200;i+=6)r(i,10+((i/6)%2),2,2,['#f2c14e','#f29aa8','#6fb7ff'][(i/6)%3]);
  r(0,52,200,20,'#5e544c');for(let y=54;y<72;y+=5)for(let i=(y%2)*6;i<200;i+=12)r(i,y,10,4,'#6e6258');r(60,56,8,6,'#f29aa8');r(150,58,10,4,'#c49a22')},
 s_keybox(r,x,rnd){['#2c2a48','#3a3a60','#4a4a78','#5a5a88'].forEach((c,i)=>r(0,i*6,200,6,c));
  for(const[hx,c]of[[0,'#f29aa8'],[40,'#faea9c'],[80,'#bdf2e6'],[120,'#f09440'],[160,'#d9b8f0']] as [number,string][]){r(hx,10,40,40,c);r(hx+8,4,24,6,c);r(hx+15,34,10,16,'#5e3f28');r(hx+27,38,4,5,'#34373c');r(hx+28,39,2,2,'#52a84a');for(let wx=hx+5;wx<hx+36;wx+=12)r(wx,16,6,8,'#faea9c')}
  r(0,50,200,22,'#5e544c');for(let y=52;y<72;y+=4)for(let i=(y/4%2)*5;i<200;i+=10)r(i,y,8,3,'#6e6258');r(60,56,10,8,'#8a5aa8');r(62,54,6,2,'#34373c');r(140,58,10,8,'#c8323b');r(142,56,6,2,'#34373c')},
 h_gate(r,x,rnd){['#3a4a62','#46586e','#56687c','#6a7a88'].forEach((c,i)=>r(0,i*7,200,7,c));
  r(0,28,200,22,'#5a6a7a');for(let i=0;i<200;i+=3)r(i,28,1,22,'#4e5e6e');r(0,28,200,2,'#7a8a9a');for(const dx of[14,54,94])r(dx,36,26,14,'#2b2f35'),r(dx,36,26,2,'#f2c14e');
  r(150,6,3,30,'#f2c14e');r(130,6,50,3,'#f2c14e');r(170,9,1,10,'#9aa3ad');r(167,19,7,4,'#3b6fd1');
  r(0,50,200,22,'#3e4248');for(let i=0;i<200;i+=12)r(i,60,6,1,'#c9b27a');for(const[px,py]of[[30,54],[120,56],[150,52]] as [number,number][])r(px,py,14,8,'#b08a5a'),r(px,py+3,14,1,'#8a6a44'),r(px+3,py-3,8,3,'#c9a070');
  r(176,40,20,3,'#c8323b');for(let i=176;i<196;i+=6)r(i,40,3,3,'#f4efe6');r(176,40,2,12,'#7d838d')},
 h_canteen(r,x,rnd){['#1e2238','#262b44','#2f3550','#3a405c'].forEach((c,i)=>r(0,i*7,200,7,c));
  r(0,24,120,26,'#6a7a8a');for(let i=0;i<120;i+=3)r(i,24,1,26,'#5e6e7e');r(0,24,120,2,'#8a9aa8');r(18,32,40,12,'#f2d27a');r(18,32,40,1,'#c8323b');for(let i=22;i<58;i+=8)r(i,33,1,11,'#6a5a3a');
  r(70,36,10,14,'#2b2f35');r(126,30,70,4,'#c8323b');r(126,34,2,16,'#7d838d');r(194,34,2,16,'#7d838d');
  r(0,50,200,22,'#3a3e44');for(const[px,py]of[[20,56],[90,58],[150,54]] as [number,number][])r(px,py,22,3,'#9aa3ad'),r(px+2,py+3,2,6,'#5a5f6b'),r(px+18,py+3,2,6,'#5a5f6b');r(132,40,10,10,'#c9ced6');r(135,37,4,3,'#7d838d')},
 h_office(r,x,rnd){['#7aa8d0','#8ab6da','#9cc4e2','#b0d2ea'].forEach((c,i)=>r(0,i*7,200,7,c));
  r(60,8,120,42,'#9fd3ff');for(let i=60;i<180;i+=12)r(i,8,1,42,'#5a7a9a');for(let y=8;y<50;y+=10)r(60,y,120,1,'#5a7a9a');r(60,8,120,2,'#d7ded9');r(96,22,30,6,'#f08a4b');
  r(0,50,200,22,'#4a4e54');for(let i=6;i<200;i+=28)r(i,52,2,18,'#f4efe6');r(14,54,8,8,'#3b6fd1');r(15,55,6,3,'#f4efe6');r(150,56,24,10,'#2b3440');r(152,52,18,5,'#3a4a62')},
 h_picket(r,x,rnd){['#1a1d30','#20243a','#282d46','#323852'].forEach((c,i)=>r(0,i*7,200,7,c));
  r(0,14,200,36,'#6a7a8a');for(let i=0;i<200;i+=3)r(i,14,1,36,'#5e6e7e');r(0,14,200,2,'#8a9aa8');for(const px of[12,62,112,162])r(px,26,34,24,'#2b2f35'),r(px,26,34,2,'#f2c14e');
  r(0,50,200,22,'#3a3e44');r(88,38,14,14,'#4a4e54');r(88,42,14,1,'#2b2f35');r(90,30,10,8,'#e8643a');r(92,33,6,5,'#f2c14e');
  for(const[px,py]of[[30,40],[140,38],[176,42]] as [number,number][])r(px,py,12,8,'#f4efe6'),r(px+1,py+2,10,1,'#c8323b'),r(px+5,py+8,2,10,'#b07a3a')},
 h_coldstore(r,x,rnd){['#c9d6e2','#d2dde8','#dbe4ee','#e4ebf3'].forEach((c,i)=>r(0,i*7,200,7,c));
  r(0,0,200,50,'#b8c6d4');for(let i=0;i<200;i+=20)r(i,0,2,50,'#9aa8b6');for(let y=10;y<50;y+=12)r(0,y,200,2,'#8a98a6');for(let i=4;i<200;i+=10)r(i,12+(i%3)*12,6,8,'#c9a070');
  r(0,50,200,22,'#6a737d');r(0,56,200,8,'#2b2f35');for(let i=4;i<200;i+=8)r(i,58,4,4,'#9aa3ad');r(70,48,16,8,'#c9a070');r(150,52,12,16,'#e08a2a');r(152,54,8,5,'#2b3440')},
 h_quay(r,x,rnd){['#0f1428','#141a32','#1a213c','#212a48'].forEach((c,i)=>r(0,i*6,200,6,c));for(let i=0;i<14;i++)r(fl(rnd()*200),fl(rnd()*20),1,1,'#d7ded9');
  r(0,24,200,16,'#1f3a5a');for(let i=0;i<200;i+=9)r(i+(i%2)*3,28+(i%3)*4,5,1,'#2a5a8a');r(30,2,4,38,'#c9a030');r(30,2,60,3,'#c9a030');r(80,5,1,14,'#9aa3ad');r(76,19,9,4,'#f2c14e');r(120,26,40,10,'#c8323b');r(122,22,30,4,'#3b6fd1');
  r(0,40,200,32,'#3a3e44');r(0,40,200,2,'#f2c14e');for(let i=8;i<200;i+=36)r(i,44,6,6,'#2b2f35'),r(i+1,42,4,2,'#5a5f6b');r(150,4,2,36,'#5a5f6b');r(146,4,10,3,'#f4efe6')},
 h_sort(r,x,rnd){['#d8dee6','#dfe4ea','#e6eaef','#eceff3'].forEach((c,i)=>r(0,i*6,200,6,c));
  for(let i=0;i<200;i+=40)r(i,0,2,40,'#b8c0ca');r(20,6,50,22,'#2b3440');r(22,8,46,18,'#1a1f2a');r(24,22,8,2,'#5fb86c');r(34,16,8,8,'#5fb86c');r(44,12,8,12,'#c8323b');r(54,18,8,6,'#5fb86c');r(130,6,40,20,'#2b3440');r(132,8,36,16,'#3b6fd1');
  r(0,40,200,32,'#8a929c');r(0,46,200,10,'#2b2f35');for(let i=2;i<200;i+=8)r(i,48,5,6,'#5a5f6b');for(const px of[18,66,120,170])r(px,38,14,9,'#c9a070'),r(px+6,38,2,9,'#d9b45a');r(0,60,200,2,'#f2c14e')},
 h_ship(r,x,rnd){['#4a6a8a','#5a7a9a','#6d8cab','#83a0bc'].forEach((c,i)=>r(0,i*6,200,6,c));for(let i=0;i<5;i++){const px=fl(rnd()*200);r(px,4+fl(rnd()*12),6,1,'#f4efe6')}
  r(0,24,200,14,'#2a5a8a');for(let i=0;i<200;i+=11)r(i+(i%3)*2,28+(i%2)*5,5,1,'#4a7aaa');
  r(0,36,200,36,'#7a2a2a');r(0,36,200,3,'#f4efe6');for(let i=0;i<200;i+=14)r(i,40,1,32,'#5a1d1d');
  const box:[string,number][]=[['#c8323b',6],['#3b6fd1',40],['#2f8a4a',74],['#e08a2a',150],['#9aa3ad',176]];for(const[c,px]of box){r(px,14,22,22,c);for(let i=2;i<22;i+=4)r(px+i,16,1,18,'#1b1b22')}
  r(110,6,24,30,'#f4efe6');r(113,10,18,6,'#2b3440');r(120,0,4,6,'#c8323b')},
 h_depot(r,x,rnd){['#2a2f45','#353a52','#41475f','#4e556c'].forEach((c,i)=>r(0,i*6,200,6,c));
  r(0,10,200,30,'#5a5f6b');for(let i=0;i<200;i+=50){r(i+4,14,42,26,'#3a3f47');r(i+8,18,34,4,'#f2c14e')}
  r(0,40,200,32,'#3a3e44');for(let i=10;i<200;i+=40)r(i,44,2,20,'#f4efe6');for(const px of[16,56,96,136,176]){r(px,48,18,12,'#f4efe6');r(px+12,50,6,5,'#2b3440');r(px+2,60,4,3,'#1b1b22');r(px+12,60,4,3,'#1b1b22')}
  for(const px of[44,124])r(px,30,6,14,'#5fb86c'),r(px+1,32,4,3,'#9fd3ff')},
 /* R1 part 5: the social club (wood panels, a bar, the skittle alley, a jukebox) and the server room (racks, cold blue light, a raised floor) */
 h_club(r,x,rnd){['#5a3a2a','#644232','#6e4a38','#7a5440'].forEach((c,i)=>r(0,i*10,200,10,c));for(let i=0;i<200;i+=16)r(i,0,1,40,'#4a2e20');
  r(8,6,40,14,'#c8323b');r(10,8,36,10,'#f2c14e');r(12,10,32,6,'#c8323b');r(60,8,30,22,'#2b2f35');r(62,10,26,8,'#f2c14e');r(64,20,22,8,'#e08a2a');
  r(110,4,60,4,'#f4efe6');for(let i=114;i<170;i+=10)r(i,8,2,20,'#d9b45a');r(110,28,60,12,'#3a2418');for(const[c,px]of[['#c8323b',116],['#3b6fd1',130],['#2f8a4a',144],['#f2c14e',158]])r(px,22,6,6,c);
  r(0,40,200,32,'#8a5a34');for(let y=42;y<72;y+=6)r(0,y,200,1,'#6e4626');r(130,44,70,24,'#c9a070');for(let i=150;i<200;i+=8)r(i,46,3,8,'#f4efe6'),r(i,46,3,2,'#c8323b')},
 h_cloud(r,x,rnd){['#10151f','#141a26','#18202e','#1c2536'].forEach((c,i)=>r(0,i*10,200,10,c));
  for(let i=4;i<200;i+=28){r(i,4,22,40,'#2b2f35');for(let y=7;y<42;y+=4){r(i+2,y,18,2,'#1b1b22');const l=rnd();r(i+3+fl(rnd()*14),y,1,1,l<.6?'#5fb86c':l<.85?'#9fd3ff':'#f2c14e')}}
  r(0,44,200,28,'#9aa3ad');for(let i=0;i<200;i+=12)r(i,44,1,28,'#7d838d');for(let y=44;y<72;y+=12)r(0,y,200,1,'#7d838d');r(0,44,200,2,'#6fb7ff');
  for(const px of[30,110,170])r(px,50,8,6,'#2b3440'),r(px+2,52,4,2,'#9fd3ff')},
 /* R1 part 6: the union hall (pebble-dash, notice board, tea hatch, rows of folding chairs) and the dark store (pitch black, tall racks, robot eyes, freezer glow) */
 h_unionhall(r,x,rnd){['#b8ad98','#c2b8a4','#ccc2ae','#d6ccb8'].forEach((c,i)=>r(0,i*10,200,10,c));for(let i=0;i<60;i++)r(fl(rnd()*200),fl(rnd()*40),1,1,'#9a907c');
  r(14,6,34,22,'#8a5a34');r(16,8,30,18,'#c9a070');for(const[px,py,c]of[[18,10,'#f4efe6'],[28,9,'#c8323b'],[36,12,'#f4efe6'],[20,18,'#f2c14e'],[32,19,'#f4efe6']])r(px,py,7,6,c);
  r(80,4,44,10,'#c8323b');r(82,6,40,6,'#f2c14e');r(150,10,34,18,'#3a2418');r(152,12,30,8,'#f4efe6');r(156,14,8,4,'#9aa3ad');
  r(0,40,200,32,'#6e5a44');for(let y=42;y<72;y+=6)r(0,y,200,1,'#5a4836');for(let y=46;y<70;y+=8)for(let i=8;i<200;i+=14){r(i,y,8,2,'#9aa3ad');r(i,y-4,8,4,'#7d838d')}},
 h_darkstore(r,x,rnd){['#07090d','#0a0d13','#0d1119','#10151f'].forEach((c,i)=>r(0,i*10,200,10,c));
  for(let i=6;i<200;i+=34){r(i,2,26,44,'#141a26');for(let y=8;y<44;y+=9)r(i,y,26,1,'#2b3440')}
  for(let i=0;i<9;i++){const px=fl(rnd()*196),py=6+fl(rnd()*36);r(px,py,2,1,rnd()<.7?'#c8323b':'#5fb86c')}
  r(0,46,200,26,'#1b1f27');for(let i=0;i<200;i+=20)r(i,46,1,26,'#262b35');for(let y=46;y<72;y+=13)r(0,y,200,1,'#262b35');r(150,40,44,8,'#9fd3ff');r(152,42,40,4,'#d7ded9');
  for(const px of[30,96])r(px,58,14,6,'#e08a2a'),r(px+11,59,2,1,'#c8323b')},
 /* trade grounds part 5: the vault's back yard at night (brick wall with a barred window, a red alarm box, the vault door ajar with a red glow, safe-deposit boxes stacked by the door, wet tarmac) */
 t_vault1(r,x,rnd){r(0,0,200,46,'#4a3a3a');for(let y=0;y<46;y+=5)for(let i=(y/5)%2?0:6;i<200;i+=12)r(i,y,1,5,'#3a2c2c');for(let y=4;y<46;y+=5)r(0,y,200,1,'#3a2c2c');
  r(14,8,28,16,'#1a1f27');for(let i=18;i<42;i+=6)r(i,8,2,16,'#7d838d');r(52,6,10,12,'#c8323b');r(55,9,4,4,'#f2c14e');
  r(92,4,60,42,'#5a5f6b');r(96,8,52,38,'#7d838d');r(140,8,10,38,'#ff4a5a');r(116,20,12,12,'#9aa3ad');r(121,25,2,2,'#5a5f6b');
  for(let i=0;i<9;i++)r(160+(i%3)*12,22+fl(i/3)*8,10,6,i%4?'#9aa3ad':'#f2c14e'),r(164+(i%3)*12,24+fl(i/3)*8,2,1,'#3a3f47');
  r(0,46,200,26,'#22262e');for(let i=0;i<20;i++)r(fl(rnd()*196),48+fl(rnd()*22),4,1,rnd()<.3?'#ff4a5a':'#3a3f47')},
 /* trade grounds part 4: the compost heap at the edge of the allotments (sky, a garden fence and a shed, sunflowers, the steaming brown heap, soil with peel and worms) */
 t_heap1(r,x,rnd){r(0,0,200,30,'#9fc9e8');r(0,30,200,16,'#6a9a4a');for(let i=0;i<200;i+=7)r(i,26,2,14,'#b08a5a');r(0,29,200,1,'#8c6a40');r(0,34,200,1,'#8c6a40');
  r(150,12,36,24,'#7a5a3a');r(148,10,40,3,'#5a3f2a');r(162,22,8,14,'#4a3424');r(176,18,6,5,'#9fd3ff');
  for(const sx of[12,28,124]){r(sx+2,14,1,22,'#3d8a3a');r(sx,10,6,5,'#f2c14e');r(sx+2,12,2,1,'#6a4a2a')}
  r(46,24,100,22,'#5a3f2a');r(56,16,80,10,'#6a4a34');r(70,10,50,8,'#7a5a3a');for(let i=0;i<30;i++)r(48+fl(rnd()*96),12+fl(rnd()*32),2,1,['#3d8a3a','#e08a2a','#d9b45a','#8a5a2a'][fl(rnd()*4)]);
  for(const sx of[74,96,116])r(sx,4+fl(rnd()*4),2,4,'#e9e4da');
  r(0,46,200,26,'#4a3424');for(let i=0;i<24;i++)r(fl(rnd()*196),48+fl(rnd()*22),3,1,['#6a4a34','#d98a8a','#3d8a3a'][fl(rnd()*3)])},
 /* trade grounds part 3: the stockroom behind the big kitchens (white tiles, steel shelves full of crates and sacks, the cold store door, a strip light, the loading bay floor) */
 t_back1(r,x,rnd){r(0,0,200,46,'#d7ded9');for(let y=0;y<46;y+=6)r(0,y,200,1,'#b8c2c8');for(let i=0;i<200;i+=8)r(i,0,1,46,'#c4ccd1');r(60,2,80,3,'#f6f3ec');r(62,5,76,1,'#9aa3ad');
  for(const sx of[6,150]){for(const sy of[12,24,36])r(sx,sy,44,2,'#7d838d');r(sx,10,2,36,'#5a5f6b');r(sx+42,10,2,36,'#5a5f6b');for(const sy of[12,24,36])for(let i=0;i<3;i++){const w=8+fl(rnd()*5);r(sx+3+i*13,sy-7,w,7,['#b08a5a','#c9a070','#e9dcc0','#8c6a40'][fl(rnd()*4)]);r(sx+4+i*13,sy-5,2,1,'#f4efe6')}}
  r(78,12,44,34,'#9aa3ad');r(80,14,40,32,'#b0b7bf');r(112,26,4,8,'#5a5f6b');r(84,18,14,5,'#2f6b4a');r(85,19,12,1,'#f4efe6');
  r(0,46,200,26,'#5a5f6b');for(let i=0;i<200;i+=25)r(i,46,1,26,'#4a4e54');r(0,46,200,2,'#f2c14e');for(let i=0;i<200;i+=10)r(i,46,5,2,'#1b1b22');
  for(let i=0;i<10;i++)r(fl(rnd()*196),52+fl(rnd()*18),3,1,rnd()<.5?'#e9dcc0':'#9fd3ff')},
 /* trade grounds part 2: the bottom of the old well (brick shaft, a disc of daylight far up, the bucket on its chain, black water full of coins) */
 t_depths1(r,x,rnd){r(0,0,200,72,'#141a22');for(let y=0;y<46;y+=5)for(let i=(y/5%2)*6;i<200;i+=12)r(i,y,11,4,y<20?'#3a3430':'#2b2724');
  for(let i=0;i<40;i++)r(fl(rnd()*200),fl(rnd()*44),2,1,rnd()<.5?'#2f4a34':'#4a3a2a');
  r(80,0,40,6,'#c9d8e0');r(86,6,28,3,'#8fa4b0');r(92,9,16,2,'#5a6a74');for(let y=6;y<34;y+=3)r(99,y,2,2,'#7d838d');r(94,34,12,8,'#6b5a44');r(94,34,12,2,'#8a7a64');r(92,32,16,2,'#5a5f6b');
  r(0,44,200,28,'#0f1c24');for(let y=46;y<72;y+=5)for(let i=0;i<8;i++)r(fl(rnd()*196),y+fl(rnd()*3),4,1,'#1f3440');
  for(let i=0;i<26;i++)r(fl(rnd()*198),50+fl(rnd()*20),1,1,rnd()<.7?'#f2c14e':'#c9ced6');
  r(0,42,200,3,'#2b3a30');for(let i=0;i<200;i+=7)r(i+fl(rnd()*4),40,2,3,'#3d6b34')},
 /* trade grounds part 1: the tip (grey sky, a hill of bulky waste with fridges, a sofa and a mattress, skips on the gravel, the weighbridge hut) */
 /* trade grounds stage 2: the sorting hall (corrugated wall with skylights, an overhead magnet on a gantry, the conveyor belt across the stage with rubbish on it, a baler on the right, the piano under a tarpaulin on the left, concrete floor) */
 /* trade grounds stage 2 part 5: the lobby (marble wall with a row of clocks, brass rails and the long counter with glass screens, queue ropes on brass posts, a revolving door on the right, a chequered marble floor) */
 t_vault2(r,x,rnd){r(0,0,200,50,'#d8d0c0');for(let i=0;i<200;i+=25)r(i,0,2,50,'#c4bba8');r(0,0,200,3,'#a8743a');
  for(let i=0;i<4;i++){const cx=40+i*36;r(cx,6,12,12,'#f4efe6');r(cx,6,12,1,'#a8743a');r(cx+5,8,1,5,'#1a1a22');r(cx+6,11,3,1,'#1a1a22')}
  r(10,26,140,6,'#6a4a2a');r(10,26,140,1,'#a8743a');for(let i=14;i<146;i+=22){r(i,14,18,12,'#cfe8f0');r(i,14,18,1,'#a8743a');r(i+8,26,2,2,'#1a1a22')}
  r(10,32,140,18,'#7a5634');for(let i=14;i<146;i+=22)r(i,35,16,12,'#8a6640');
  r(160,8,34,42,'#9fd3ff');r(160,8,34,3,'#a8743a');r(160,8,2,42,'#a8743a');r(192,8,2,42,'#a8743a');r(176,11,2,39,'#d9a55a');
  r(0,50,200,22,'#e8e0d0');for(let y=50;y<72;y+=6)for(let i=((y-50)/6)%2?0:6;i<200;i+=12)r(i,y,6,6,'#3a3440');
  for(const px of[30,70,110]){r(px,40,3,20,'#d9a55a');r(px-1,39,5,2,'#f2c14e')}for(const px of[30,70])for(let i=0;i<40;i++)r(px+2+i,44+fl(Math.sin(i/40*Math.PI)*5),1,1,'#8a1e2a')},
 /* trade grounds stage 2 part 4: the worm tunnels (dark soil with roots and stones, a plank-shored tunnel arch, a hanging bulb, a hand-painted sign, seed tins in the wall, a muddy floor with worm casts) */
 t_heap2(r,x,rnd){r(0,0,200,50,'#3e2a1a');for(let i=0;i<40;i++)r(fl(rnd()*198),fl(rnd()*48),2+fl(rnd()*3),1,rnd()<.5?'#5a3f2a':'#6b5a4a');
  for(let i=0;i<8;i++){const rx=fl(rnd()*196);for(let y=0;y<10+fl(rnd()*14);y++)r(rx+(y%5===4?1:0),y,1,1,'#a07a4a')}
  for(const ax of[30,120]){r(ax,8,50,42,'#1e140c');r(ax,8,4,42,'#8c6a40');r(ax+46,8,4,42,'#8c6a40');r(ax-2,6,54,4,'#a07a4a')}
  r(53,10,1,8,'#2a2a2a');r(51,18,5,4,'#f4d36a');r(52,22,3,1,'#fff6c0');r(140,24,18,10,'#c9a070');r(142,27,14,1,'#5a3f2a');r(142,30,10,1,'#5a3f2a');r(148,34,2,8,'#8c6a40');
  for(const[sx,sy]of[[10,30],[96,20],[184,36]]){r(sx,sy,6,6,'#9aa3ad');r(sx,sy,6,1,'#c8323b')}
  r(0,50,200,22,'#5a3f2a');for(let i=0;i<24;i++)r(fl(rnd()*196),52+fl(rnd()*18),3,1,rnd()<.4?'#d98a8a':'#3e2a1a')},
 /* trade grounds stage 2 part 3: the cold store (steel walls with frost, a row of freezer doors with porthole windows, a strip light, shelves of labelled tubs, an icy tiled floor) */
 t_back2(r,x,rnd){r(0,0,200,50,'#b8c6d0');for(let y=0;y<50;y+=7)r(0,y,200,1,'#9fb0bc');r(40,3,120,2,'#f6f3ec');r(42,5,116,1,'#c9ced6');
  for(let i=0;i<3;i++){const dx=12+i*62;r(dx,10,34,38,'#c9ced6');r(dx,10,34,2,'#e6ecf0');r(dx+12,16,10,8,'#1e3a4a');r(dx+14,18,6,4,'#9fd3ff');r(dx+26,28,6,3,'#5a5f6b');r(dx,44,34,2,'#c8323b')}
  for(let i=0;i<200;i+=31){r(i+2,0,1,4+fl(rnd()*4),'#e6f4ff')}
  r(0,50,200,22,'#d7e2e8');for(let i=0;i<200;i+=12)r(i,50,1,22,'#b8c6d0');for(let y=56;y<72;y+=6)r(0,y,200,1,'#b8c6d0');for(let i=0;i<16;i++)r(fl(rnd()*196),52+fl(rnd()*18),3,1,'#f4fbff')},
 /* trade grounds stage 2 part 2: the canal under the town (brick vault, a lamp on the wall, the old lock gate on the right, a towpath along the front, black water with ripples) */
 t_depths2(r,x,rnd){r(0,0,200,72,'#10151b');for(let y=0;y<34;y+=4)for(let i=(y/4%2)*5;i<200;i+=10)r(i,y,9,3,y<10?'#2e2a27':'#3a3430');
  for(let i=0;i<200;i+=2){const h=fl(10-Math.min(10,Math.abs(i-100)/10));r(i,0,2,h,'#10151b')}
  r(40,14,3,4,'#3a3f47');r(39,12,5,2,'#f2c14e');r(36,18,11,1,'#5a4a2a');
  r(150,10,8,26,'#4a3a26');r(158,10,30,26,'#5b4630');for(let y=12;y<36;y+=6)r(158,y,30,1,'#3a2c1c');r(186,6,2,30,'#2b2118');r(150,6,40,3,'#6b5236');
  r(0,34,200,20,'#0b1a22');for(let i=0;i<30;i++)r(fl(rnd()*196),36+fl(rnd()*16),4+fl(rnd()*6),1,rnd()<.3?'#2a4a5e':'#163040');
  r(0,54,200,3,'#5a5f6b');r(0,57,200,15,'#3a3f47');for(let i=0;i<200;i+=9)r(i,57,8,1,'#2b2f35');for(let i=0;i<14;i++)r(fl(rnd()*196),60+fl(rnd()*10),2,1,'#5a5f6b')},
 /* trade grounds stage 3 part 1: the summit (pale sky with circling gulls, the gas flare on the left, the rubbish slope rising to the right with bags, tins and a car door, the summit flag; for the boss the paint tin throne at the top) */
 /* trade grounds stage 3 part 2: the harbour basin (grey sky, warehouses across the water, the old crane on the right, the quay wall with crab pots on the left, black water with things floating; for the boss a long dark shape under the crane) */
 t_depths3(r,x,rnd,boss){['#6f7a84','#7b8690','#87929b','#939ea6'].forEach((c,i)=>r(0,i*7,200,7,c));
  for(let i=0;i<200;i+=26){const h=6+fl(rnd()*8);r(i,28-h,22,h,'#4a525c');r(i+2,30-h,4,2,'#f2c14e')}
  r(150,2,4,32,'#c8323b');r(150,2,46,3,'#c8323b');for(let i=152;i<196;i+=5)r(i,5,1,3,'#90242a');r(186,5,1,14,'#2b2f35');r(184,19,5,3,'#5a5f6b');
  r(0,30,200,42,'#10202a');for(let i=0;i<40;i++)r(fl(rnd()*196),32+fl(rnd()*38),3+fl(rnd()*6),1,rnd()<.3?'#2e6a80':'#1f4a5e');
  r(0,26,46,46,'#5a544b');for(let y=28;y<72;y+=5)for(let i=(y%2)*4;i<46;i+=8)r(i,y,7,1,'#4a443c');r(0,26,46,2,'#7d7468');
  for(let i=0;i<3;i++){r(6+i*13,20,9,6,'#a0503a');r(7+i*13,21,7,1,'#c9a070');r(7+i*13,23,7,1,'#c9a070')}
  r(70,44,8,4,'#9aa3ad');r(71,45,6,1,'#5a5f6b');r(110,52,5,3,'#c8323b');r(130,40,7,2,'#f2c14e');
  if(boss){r(150,46,44,7,'#0a1418');r(150,46,6,3,'#1f3a2a');r(190,44,4,4,'#0a1418');r(158,47,2,1,'#e8e4c8')}},
 /* trade grounds stage 3 part 3: the big kitchen (white tiles, the ticket rail full of orders, a row of burners with flames, the long steel pass with plates;
    for the boss the big jar on the pass with the dough rising out of it) */
 t_back3(r,x,rnd,boss){r(0,0,200,40,'#dfe5e8');for(let y=0;y<40;y+=6)r(0,y,200,1,'#c4ccd1');for(let i=0;i<200;i+=8)r(i,0,1,40,'#c4ccd1');
  r(10,6,180,2,'#7d838d');for(let i=14;i<186;i+=9){r(i,8,6,8,'#f4efe6');r(i+1,10,4,1,'#5a5f6b');r(i+1,12,3,1,'#5a5f6b')}
  r(0,40,200,14,'#5a5f6b');for(let i=6;i<200;i+=22){r(i,38,14,3,'#2b2f35');r(i+3,35,2,3,'#ff8a3a');r(i+7,34,2,4,'#ffe08a');r(i+11,35,2,3,'#ff8a3a')}
  r(0,54,200,4,'#c9ced6');r(0,58,200,14,'#9aa3ad');for(let i=0;i<200;i+=10)r(i,58,1,14,'#7d838d');
  for(let i=0;i<6;i++){const px=20+i*26;r(px,51,12,3,'#f4efe6');r(px+3,50,6,1,rnd()<.5?'#c8323b':'#d9a24b')}
  if(boss){r(150,18,32,36,'#a9d3e0');r(152,22,28,30,'#d9c08a');r(146,8,40,14,'#ecd9a8');r(158,13,3,1,'#1b1b22');r(170,13,3,1,'#1b1b22');r(184,2,2,18,'#b07a3a')}},
 /* trade grounds stage 3 part 5: the strongroom (steel walls lined with deposit boxes, a strip light, a polished floor with tipped gold bars, the coin sorter
    on the back wall; for the boss the huge round vault door with its time lock dial and bolts) */
 t_vault3(r,x,rnd,boss){r(0,0,200,50,'#5a616b');for(let y=4;y<44;y+=8)for(let i=4;i<200;i+=12){r(i,y,10,6,'#8a929c');r(i,y,10,1,'#aab2bc');r(i+4,y+3,2,1,'#c9a53a')}
  r(60,0,80,2,'#f4efe6');r(0,44,200,6,'#3a3f48');
  r(0,50,200,22,'#2e333b');for(let i=0;i<200;i+=20)r(i,50,1,22,'#3a4048');
  for(let i=0;i<6;i++){const px=10+fl(rnd()*90),py=56+fl(rnd()*12);r(px,py,8,3,'#e8c040');r(px,py,8,1,'#f2c14e')}
  r(12,18,26,26,'#e6dcc0');r(14,20,22,6,'#1d3a24');r(16,22,2,2,'#5aa845');r(20,22,2,2,'#5aa845');r(24,22,2,2,'#5aa845');r(16,30,3,3,'#c8323b');r(22,30,3,3,'#f2c14e');r(28,30,3,3,'#3b6fd1');
  if(boss){for(let y=6;y<66;y++){const w=fl(Math.sqrt(Math.max(0,900-(y-36)*(y-36))));r(150-w,y,w*2,1,'#9aa3ad')}
   for(let y=14;y<58;y++){const w=fl(Math.sqrt(Math.max(0,484-(y-36)*(y-36))));r(150-w,y,w*2,1,'#6b737d')}
   for(const[a,b]of[[150,8],[150,64],[122,36],[178,36],[130,16],[170,16],[130,56],[170,56]])r(a-2,b-2,4,4,'#c9a53a');
   for(const cx of[140,160]){r(cx-4,28,8,8,'#f4efe6');r(cx,29,1,4,'#1b1b22');r(cx-2,32,3,1,'#1b1b22')}r(144,42,12,6,'#f4efe6');r(150,43,1,3,'#1b1b22')}},
 /* trade grounds stage 3 part 4: the rotting pit (a grey evening sky, the allotment fence, black bubbling muck with a sunken pumpkin and a burst green tank;
    for the boss the sunken judging table with the giant striped marrow and its rosettes) */
 t_heap3(r,x,rnd,boss){['#8a8f9a','#9a9aa0','#a8a4a0','#b4aca0'].forEach((c,i)=>r(0,i*9,200,9,c));
  for(let i=0;i<200;i+=12){r(i,26,2,16,'#6b5a3e');r(i,29,12,1,'#7a6a4a');r(i,36,12,1,'#7a6a4a')}
  r(0,42,200,30,'#2e2418');for(let i=0;i<14;i++){const px=fl(rnd()*196),py=46+fl(rnd()*22);r(px,py,3,2,'#4a3a22');r(px+1,py-1,1,1,'#6b5a2e')}
  r(18,40,14,8,'#e08a2a');r(20,42,3,2,'#1b1b22');r(27,42,3,2,'#1b1b22');r(23,38,2,2,'#5a7a3a');
  r(60,30,22,14,'#5a7a3a');r(70,32,1,10,'#1b1b22');r(66,44,12,3,'#7a6a3a');
  for(let i=0;i<5;i++)r(100+i*16,50+(i%2)*6,2,2,'#7a6a3a');
  if(boss){r(130,44,60,4,'#7a4a2a');r(134,48,3,8,'#7a4a2a');r(184,48,3,8,'#7a4a2a');r(134,26,52,18,'#5aa845');for(let i=138;i<184;i+=8)r(i,27,2,16,'#c9e08a');
   r(146,32,3,2,'#1b1b22');r(166,32,3,2,'#1b1b22');r(140,24,4,4,'#c8323b');r(160,22,4,4,'#c8323b');r(176,25,4,4,'#3b6fd1')}},
 t_tip3(r,x,rnd,boss){['#a9b8c4','#b7c4ce','#c5d0d8','#d3dce2'].forEach((c,i)=>r(0,i*10,200,10,c));
  for(let i=0;i<7;i++){const px=fl(rnd()*190),py=3+fl(rnd()*22);r(px,py,5,1,'#f4efe6');r(px-1,py-1,2,1,'#f4efe6');r(px+4,py-1,2,1,'#f4efe6')}
  r(18,10,3,36,'#7d838d');r(17,6,5,4,'#e08a2a');r(18,3,3,3,'#f2c14e');r(19,1,1,2,'#ffe08a');
  for(let y=20;y<72;y++){const w=fl((y-20)*3.2);r(Math.max(0,200-w),y,w,1,'#5a5446')}
  for(let i=0;i<160;i++){const y=22+fl(rnd()*48),w=fl((y-20)*3.2),px=200-fl(rnd()*w);r(px,y,3,2,['#2a2d33','#e8eef0','#8a5aa8','#7d838d','#b08a5a','#c8323b','#3d6b34'][fl(rnd()*7)])}
  r(150,40,14,8,'#c8323b');r(152,41,6,3,'#9fd3ff');r(178,18,1,14,'#9aa3ad');r(179,18,8,5,'#c8323b');
  if(boss){r(170,30,16,8,'#7a8aa8');r(170,30,16,2,'#9aa8c0');r(176,33,3,2,'#c8323b')}
  r(0,58,120,14,'#6b685f');for(let i=0;i<30;i++)r(fl(rnd()*118),60+fl(rnd()*11),2,1,rnd()<.3?'#e8eef0':'#5f5c54')},
 t_tip2(r,x,rnd){r(0,0,200,46,'#5a6470');for(let i=0;i<200;i+=4)r(i,0,1,46,'#4e5763');for(let i=12;i<200;i+=48)r(i,4,24,6,'#b9c7d4');
  r(0,10,200,3,'#e0b030');r(96,13,2,10,'#3a3f47');r(88,23,18,5,'#7d838d');r(90,24,14,3,'#c8323b');
  r(0,34,200,6,'#2b2f35');r(0,40,200,2,'#11161f');for(let i=2;i<200;i+=8)r(i,40,3,2,'#3a3f47');
  for(let i=0;i<18;i++)r(fl(rnd()*196),31+fl(rnd()*3),4,3,['#8a6a44','#e9e3c8','#3b6fd1','#5fb86c','#9aa3ad'][fl(rnd()*5)]);
  r(160,18,32,16,'#3b6fd1');r(164,22,24,8,'#2a4a8e');r(172,14,8,4,'#7d838d');r(8,22,30,12,'#3a5247');r(12,20,22,3,'#4a6a5a');r(10,34,3,4,'#2b2f35');r(33,34,3,4,'#2b2f35');
  r(0,42,200,30,'#6e737a');for(let i=0;i<24;i++)r(fl(rnd()*196),44+fl(rnd()*26),3,1,rnd()<.3?'#e0b030':'#5a5f6b')},
 t_tip1(r,x,rnd){['#8f99a3','#9da6af','#abb3bb','#b9c0c7'].forEach((c,i)=>r(0,i*9,200,9,c));for(let i=0;i<6;i++){const px=fl(rnd()*190),py=4+fl(rnd()*20);r(px,py,4,1,'#5a6478');r(px+1,py-1,2,1,'#5a6478')}
  for(let i=0;i<120;i++){const px=40+fl(rnd()*120),h=fl(Math.max(0,30-Math.abs(px-100)*.5)),py=44-fl(rnd()*h);r(px,py,3,2,['#6b5a44','#7d838d','#5a5f6b','#8a6a44','#4a5240'][fl(rnd()*5)])}
  r(70,24,10,16,'#e8eef0');r(70,24,10,2,'#c8d0d4');r(78,30,1,4,'#7d838d');r(112,20,9,14,'#d7ded9');r(119,25,1,3,'#7d838d');
  r(88,32,22,8,'#8a5aa8');r(88,30,4,4,'#7a4a98');r(106,30,4,4,'#7a4a98');r(130,34,18,5,'#e9e3c8');for(let i=132;i<148;i+=4)r(i,35,1,3,'#c9b27a');
  r(4,26,26,18,'#5a6a7a');r(6,28,8,6,'#9fd3ff');r(18,30,8,14,'#2b3440');r(2,24,30,3,'#3e4248');
  r(0,44,200,28,'#7d7a70');for(let i=0;i<70;i++)r(fl(rnd()*200),44+fl(rnd()*28),1,1,rnd()<.5?'#6b685f':'#8f8b80');
  for(const[px,c]of[[150,'#e0b030'],[176,'#2f8a4a']] as [number,string][]){r(px,48,22,12,c);r(px-2,46,26,3,'#3e4248');r(px+3,60,3,3,'#2b2f35');r(px+16,60,3,3,'#2b2f35')}},
 toilet(r,x,rnd,boss){if(boss){['#6f8fb0','#86a3c0','#a3b9cf','#c2d0dd'].forEach((c,i)=>r(0,i*9,200,9,c));for(let i=0;i<10;i++){const px=fl(rnd()*200),py=4+fl(rnd()*24);r(px,py,3,1,'#5a6478');r(px+1,py-1,1,1,'#5a6478')}
   r(20,22,14,20,'#7a4a3a');r(18,20,18,3,'#5b3d22');r(160,18,14,24,'#7a4a3a');r(158,16,18,3,'#5b3d22');r(0,42,200,30,'#6b4a3a');for(let y=44;y<72;y+=4)for(let i=(y/4%2)*6;i<200;i+=12)r(i,y,11,3,'#7a5646');return}
  r(0,0,200,50,'#d7e3e0');for(let i=0;i<200;i+=8)r(i,0,1,50,'#b8c8c4');for(let y=0;y<50;y+=8)r(0,y,200,1,'#b8c8c4');r(0,30,200,4,'#2f7a7a');
  for(const mx of[20,60])r(mx,8,26,16,'#9fb8c2'),r(mx+2,10,6,2,'#e9ecef'),r(mx+4,34,18,5,'#f4efe6'),r(mx+12,32,2,2,'#9aa3ad');
  for(const dx of[110,140,170])r(dx,6,26,44,'#2f7a7a'),r(dx+2,8,22,40,'#3a9090'),r(dx+18,26,3,3,'#c9ced6');r(146,10,14,4,'#c8323b');
  r(0,50,200,22,'#e9ecef');for(let i=0;i<200;i+=8)for(let y=50;y<72;y+=8)if((i+y)/8%2<1)r(i,y,8,8,'#2b2f35')}});
function bgUrl(aid,boss){const wide=stWood(),ck=stageCleanKey(aid),key=aid+(boss?':b':'')+(ck?'|'+ck:'')+(wide?'|w':'');if(bgC[key])return bgC[key];const c=document.createElement('canvas');c.width=wide?256:BG_W;c.height=wide?144:BG_H;
 const x=c.getContext('2d');let r=(a,b,w,h,col)=>{x.fillStyle=palSnap(col);x.fillRect(Math.round(a),Math.round(b),w,h)};let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 /* G3 (Paket 5): the Pinboard stage is 256x144. The area painters still think in 200x72: they fill the back 256x92 (x1.28, edges
    rounded so their blocks still meet), then stageDepth() lays a near floor in perspective in front and shades for depth */
 if(wide){const S=256/200,m=(v:number)=>Math.round(v*S);x.setTransform(S,0,0,S,0,0);
  r=(a,b,w,h,col)=>{x.setTransform(1,0,0,1,0,0);x.fillStyle=palSnap(col);const X0=m(Math.round(a)),Y0=m(Math.round(b));x.fillRect(X0,Y0,Math.max(1,m(Math.round(a)+w)-X0),Math.max(1,m(Math.round(b)+h)-Y0));x.setTransform(S,0,0,S,0,0)}}
 if(wide&&BGW[aid]){const r0=r;x.setTransform(1,0,0,1,0,0);const flat=(a,b,w,h,col)=>{x.fillStyle=palSnap(col);x.fillRect(Math.round(a),Math.round(b),w,h)};
  /* cleanup decorations still use the old 200x72 places: x stretched, wall rows into 0-96, floor rows into 96-144 */
  const my=(v:number)=>v<48?v*2:BGW_FL+(v-48)*2,old=(a,b,w,h,col)=>{const X0=Math.round(a*1.28),Y0=my(b);flat(X0,Y0,Math.max(1,Math.round((a+w)*1.28)-X0),Math.max(1,my(b+h)-Y0),col)};void r0;
  BGW[aid](flat,x,rnd,boss);stageClean(aid,old);stageDepth(x,OUTDOOR.has(aid),true);return bgC[key]=c.toDataURL()}
 (BG[aid]||BG.hall)(r,x,rnd,boss);stageClean(aid,r);if(wide){x.setTransform(1,0,0,1,0,0);stageDepth(x,OUTDOOR.has(aid))}return bgC[key]=c.toDataURL()}
/* depth for the 256x144 stage, all in palette tones (darker = the next tone down the same ramp): the painted floor
   (rows 61-91) becomes the far floor, a near floor (rows 92-143) continues it in perspective toward the viewer with seams
   running to a vanishing point, the top of the scene and the floor along the back wall sink into shade */
function stageDepth(x:CanvasRenderingContext2D,out:boolean,full=false){const W=256,H=144,F=92,img=x.getImageData(0,0,W,H),d=img.data,src=new Uint8ClampedArray(d);
 const hex=(i:number)=>'#'+((1<<24)|(src[i]<<16)|(src[i+1]<<8)|src[i+2]).toString(16).slice(1),dkC:Dict<number[]>={};
 const dark=(i:number,n:number)=>{let h=hex(i);for(let k=0;k<n;k++)h=palStep(h,'#000000',-1);const c=dkC[h]||(dkC[h]=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);return c};
 /* painters drawn directly in 256x144 (BGW, 22a-stage-wide.ts) bring their own floor: only the shade bands */
 if(full){const sk=(y0:number,y1:number)=>{for(let y=y0;y<y1;y++)for(let X=0;X<W;X++){const o=(y*W+X)*4,c=dark(o,1);d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2]}};sk(0,out?2:4);sk(BGW_FL,BGW_FL+3);sk(H-3,H);x.putImageData(img,0,0);return}
 /* near floor: each row samples a row of the painted floor band (66-91) and widens it around the middle, more toward the front */
 for(let y=F;y<H;y++){const t=(y-F)/(H-F),sy=66+Math.floor((t*26*1.6)%26),sc=1+t*.9;
  for(let X=0;X<W;X++){const sx=Math.max(0,Math.min(W-1,Math.round(128+(X-128)/sc))),i=(sy*W+sx)*4,o=(y*W+X)*4;d[o]=src[i];d[o+1]=src[i+1];d[o+2]=src[i+2];d[o+3]=255}}
 src.set(d);
 /* shade: whole palette tones, no dither (dots read as dirt at this size). sink(y0,y1,n): rows one (or n) tones darker */
 const sink=(y0:number,y1:number,n=1,x0=0,x1=W)=>{for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++){const o=(y*W+X)*4,c=dark(o,n);d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2]}};
 sink(0,out?2:4);                       /* the top of the scene in shade (ceiling, or the edge of the sky) */
 sink(61,66);                           /* the far floor along the back wall */
 sink(F,F+1,2);                         /* a seam where the near floor starts */
 sink(H-3,H);                           /* the front edge */
 /* the near floor reads as a plane: seams in perspective toward a vanishing point above the middle (indoors: tiles,
    outdoors only the rows), one tone darker */
 const vy=30,rows=[F+5,F+12,F+21,F+33,F+48];for(const y of rows)if(y<H)sink(y,y+1);
 if(!out)for(let k=-7;k<=7;k++){const bx=128+k*44;for(let y=F+1;y<H;y++){const X=Math.round(128+(bx-128)*(y-vy)/(H-vy));if(X>=0&&X<W)sink(y,y+1,1,X,X+1)}}
 x.putImageData(img,0,0)}

/* ---------- G4 (Paket 5): scene pictures for the shops, the fountain (fishing) and Walentino's kitchen (cooking). Painted like
   the area backgrounds (200x72, back wall 0-48, floor 48-72) so stageDepth() gives them the same near floor and shade in 256x144;
   the owner stands behind a counter that sceneHtml() lays in front ---------- */
const room=(r,wall,trim,floor,seam)=>{r(0,0,200,48,wall);r(0,0,200,3,trim);r(0,46,200,2,trim);r(0,48,200,24,floor);for(let i=0;i<200;i+=16)r(i,48,1,24,seam);r(0,58,200,1,seam)};
const shelf=(r,rnd,x0,y,w,cols)=>{r(x0,y,w,2,'#5e3f28');for(let i=x0+1;i<x0+w-4;i+=5){const h=4+fl(rnd()*4);r(i,y-h,4,h,cols[fl(rnd()*cols.length)]);r(i,y-h,4,1,'#fbf7ee')}};
const SCENE_BG={
 shop_morna(r,x,rnd){room(r,'#2c4ba6','#f2c14e','#d8ccbf','#a99b8b');for(const y of[14,26,38])shelf(r,rnd,6,y,90,['#c8323b','#f2c14e','#52a84a','#f09440','#3b6fd1']);r(120,6,70,10,'#f2c14e');r(124,9,62,4,'#2c4ba6');for(let i=0;i<5;i++)r(4+i*40,1,24,2,'#fbf7ee')},
 shop_walentino(r,x,rnd){room(r,'#e8c088','#97242c','#7d7267','#4f463e');for(let i=0;i<200;i+=8)for(let y=4;y<46;y+=8)if((i+y)/8%2<1)r(i,y,8,8,'#f4efe6');r(20,12,60,4,'#474d58');for(const px of[26,44,62])r(px,16,10,6,'#6c7380');r(130,8,40,24,'#5e3f28');r(132,10,36,20,'#faea9c');r(140,14,20,2,'#97242c');r(140,20,16,2,'#97242c')},
 shop_jeweller(r,x,rnd){room(r,'#38215a','#c49a22','#2b2f36','#1b1b22');for(let i=0;i<5;i++){const bx=10+i*38;r(bx,10,26,22,'#1b1b22');r(bx+1,11,24,20,'#474d58');for(let k=0;k<3;k++)r(bx+4+k*7,20,3,3,['#ee7ab4','#70dcc9','#f2c14e'][(i+k)%3])}x.fillStyle='rgba(250,234,156,.12)';x.fillRect(0,0,200,48)},
 shop_bingo(r,x,rnd){room(r,'#94d26a','#2e7a3e','#c9ced6','#9aa3ad');r(20,8,40,26,'#fbf7ee');for(let i=0;i<5;i++)for(let k=0;k<4;k++)r(23+i*7,11+k*6,5,4,(i+k)%3?'#d8ccbf':'#c8323b');r(140,10,40,4,'#bf3f85');for(let i=0;i<9;i++)r(142+i*4,14,2,3,['#f2c14e','#3b6fd1','#c8323b'][i%3])},
 shop_zomaco(r,x,rnd){room(r,'#fbf7ee','#bf3f85','#c9ced6','#9aa3ad');for(const bx of[8,108]){r(bx,10,84,2,'#6c7380');for(let i=0;i<12;i++)r(bx+2+i*7,12,6,22,['#bf3f85','#1b1b22','#fbf7ee','#f2c14e','#6fa0f0'][i%5])}r(80,4,40,6,'#bf3f85')},
 shop_phone(r,x,rnd){room(r,'#1b2550','#3b6fd1','#474d58','#2b2f36');for(let y=6;y<40;y+=9)for(let i=6;i<190;i+=10){r(i,y,7,8,'#1b1b22');r(i+1,y+1,5,6,rnd()<.2?'#6fa0f0':'#2b2f36')}},
 shop_laser(r,x,rnd){room(r,'#a0703a','#5e3f28','#8a6142','#5e3f28');for(let y=8;y<44;y+=12){r(6,y,70,2,'#5e3f28');for(let i=8;i<72;i+=9)r(i,y-7,7,7,'#cc9450')}r(120,14,60,28,'#474d58');r(124,18,52,16,'#2b2f36');r(150,24,2,8,'#e8636d');x.fillStyle='rgba(232,99,109,.25)';x.fillRect(146,22,10,12)},
 shop_batrick(r,x,rnd){room(r,'#8a6142','#5e3f28','#b58a62','#8a6142');r(10,8,80,30,'#5e3f28');for(const[tx,th]of[[16,18],[26,14],[36,22],[48,12],[60,20],[72,16]] as [number,number][]){r(tx,10,2,th,'#9aa3ad');r(tx-2,10,6,3,'#6c7380')}r(120,10,60,14,'#fbf7ee');r(124,14,52,2,'#1b1b22');r(124,18,40,2,'#1b1b22')},
 shop_second(r,x,rnd){room(r,'#f6a5a8','#bf3f85','#b58a62','#8a6142');r(6,10,120,2,'#6c7380');const cs=['#c8323b','#f09440','#f2c14e','#52a84a','#3b6fd1','#9a6dcf'];for(let i=0;i<18;i++)r(8+i*6.5,12,6,24,cs[fl(i/3)]);r(150,20,30,16,'#474d58');r(156,14,16,6,'#2b2f36')},
 shop_spoke(r,x,rnd){room(r,'#6c7380','#f2c14e','#474d58','#2b2f36');for(const bx of[20,80,140]){x.strokeStyle='#1b1b22';x.lineWidth=2;for(const wx of[bx,bx+26]){x.beginPath();x.arc(wx,22,9,0,7);x.stroke()}r(bx,20,26,2,'#c8323b');r(bx+8,4,1,12,'#9aa3ad')}},
 shop_display(r,x,rnd){room(r,'#fbf7ee','#2db3a6','#c9ced6','#9aa3ad');for(let i=0;i<6;i++){r(10+i*30,10,22,16,'#1b1b22');r(12+i*30,12,18,12,i%2?'#2b2f36':'#6fa0f0');r(14+i*30,15,6,1,'#fbf7ee')}r(150,0,2,20,'#474d58');r(140,20,22,4,'#9aa3ad')},
 shop_copy(r,x,rnd){room(r,'#c9ced6','#474d58','#9aa3ad','#6c7380');const cs=['#c8323b','#f2c14e','#52a84a','#3b6fd1','#ee7ab4','#f09440'];for(let y=8;y<44;y+=6)for(let i=0;i<6;i++)r(8+i*12,y,10,4,cs[(i+y)%6]);r(110,10,70,36,'#6c7380');r(114,14,62,8,'#474d58');r(120,26,50,4,'#fbf7ee')},
 shop_grill(r,x,rnd){room(r,'#2b2f36','#f09440','#7d7267','#4f463e');r(20,6,60,30,'#1b1b22');r(22,8,56,26,'#3e2a1f');for(let y=12;y<32;y+=6)r(26,y,44,2,'#faea9c');r(110,22,80,8,'#474d58');for(let i=0;i<8;i++)r(114+i*9,18,6,4,['#97242c','#cc6526'][i%2]);x.fillStyle='rgba(240,148,64,.15)';x.fillRect(110,0,80,30)},
 shop_vend(r,x,rnd){room(r,'#38215a','#ee7ab4','#2b2f36','#1b1b22');for(let i=0;i<200;i+=20)r(i,4,10,40,'#2c4ba6')},
 fish(r,x,rnd){const sky=['#6fa0f0','#a8d6ff','#bdf2e6'];sky.forEach((c,i)=>r(0,i*5,200,5,c));r(0,15,200,9,'#d8ccbf');for(let i=0;i<200;i+=14)r(i,15,8,6,'#a99b8b');
  r(0,24,200,24,'#2c4ba6');for(let i=0;i<26;i++)r(fl(rnd()*196),26+fl(rnd()*20),4,1,'#6fa0f0');r(90,0,20,30,'#a99b8b');r(94,0,12,4,'#d8ccbf');r(98,4,4,22,'#6fa0f0');
  r(0,46,200,4,'#d8ccbf');r(0,46,200,1,'#fbf7ee');r(0,50,200,22,'#a99b8b');for(let i=0;i<200;i+=12)r(i,50,1,22,'#7d7267');r(0,61,200,1,'#7d7267')},
 cook(r,x,rnd){room(r,'#e8c088','#97242c','#7d7267','#4f463e');for(let i=0;i<200;i+=8)for(let y=4;y<46;y+=8)if((i+y)/8%2<1)r(i,y,8,8,'#f4efe6');r(10,26,180,20,'#6c7380');r(10,26,180,2,'#9aa3ad');for(const px of[24,64,104,144])r(px,22,24,4,'#474d58');x.fillStyle='rgba(240,148,64,.2)';x.fillRect(10,10,180,16)}};
Object.assign(BG,SCENE_BG);
/* the owner of each scene (a 64x96 figure) and who stands there; scenes without an owner show only the room */
const SCENE_WHO:Dict<string>={shop_morna:'gloria',shop_walentino:'pulent',shop_jeweller:'krystal',shop_bingo:'eileen',shop_zomaco:'tiffani',shop_phone:'mo',shop_laser:'jess',shop_batrick:'batrick',shop_second:'hedda',shop_spoke:'volker',shop_display:'selin',shop_copy:'norbert',shop_grill:'uwe',shop_vend:'vend',cook:'pulent'};
/* small life in the scenes: the same weather and light layers the fight stage uses */
const SCENE_FX:Dict<string[]>={shop_grill:['steam'],cook:['steam'],shop_walentino:['steam'],fish:['shimmer'],shop_phone:['flicker'],shop_laser:['neon'],shop_vend:['neon'],shop_bingo:['dust'],shop_batrick:['dust'],shop_copy:['dust'],flat:['dust']};
/* G4 part 3 (Paket 5): small moving things placed in each scene, in scene pixels (x,y,w,h of 256x144) so they sit on the painted
   machines at any display size: smoke over the grill, the laser head running over the engraver, fish shadows in the fountain,
   paper coming out of the printer, balls tumbling in the bingo cage, the sewing needle, blinking screens, phones and lights. Pure CSS (sa-* in
   style-test.css), stepped so they move in whole pixels; off with reduced motion and the lite setting */
type SAnim=[string,number,number,number,number,number?];
const SCENE_ANIM:Dict<SAnim[]>={
 shop_grill:[['smoke',150,36,7,7,0],['smoke',176,38,6,6,1.3],['smoke',204,36,7,7,2.1],['smoke',230,37,6,6,.7],['ember',140,46,2,2,0],['ember',188,45,2,2,.9],['ember',222,46,2,2,1.7]],
 cook:[['smoke',36,40,5,5,0],['smoke',96,40,5,5,1.1],['smoke',156,40,5,5,2],['smoke',216,40,5,5,.6]],
 shop_walentino:[['flame',54,55,2,4,0],['flame',194,55,2,4,.5]],
 shop_laser:[['laser',178,28,1,20,0],['spark',177,46,3,3,0],['blink',238,60,4,4,.4]],
 fish:[['fish',150,62,12,4,0],['fish',200,78,10,3,3.5],['fish',96,72,11,4,7],['ripple',150,46,10,2,0],['jet',126,34,4,10,0]],
 fish_on:[['float',100,70,3,4,0],['ripple',97,74,9,2,.6]],
 shop_copy:[['sheet',184,50,48,6,0],['blink',240,30,4,4,0]],
 shop_bingo:[['ball',204,40,4,4,0],['ball2',214,46,4,4,.4],['ball3',220,38,4,4,.8]],
 shop_second:[['needle',160,52,2,5,0]],
 shop_display:[['screen',10,16,24,16,0],['screen',115,16,24,16,1.4],['screen',220,16,24,16,2.6]],
 shop_phone:[['cursor',29,37,7,8,0],['cursor',205,49,7,8,.4],['cursor',62,73,7,8,.7]],
 shop_jeweller:[['twinkle',14,36,2,2,0],['twinkle',86,36,2,2,1.1],['twinkle',158,36,2,2,.5],['twinkle',230,36,2,2,1.7]],
 shop_vend:[['blink',44,26,8,8,0],['blink',106,26,8,8,.7],['blink',168,26,8,8,1.4],['blink',230,26,8,8,2.1]],
 shop_morna:[['blink',88,72,26,6,0]],
 flat:[['screen',131,41,36,22,0]]};
const sanimHtml=(k:string)=>(SCENE_ANIM[k]||[]).map(([c,x,y,w,h,d])=>`<i class="sanim sa-${c}" style="left:${(x/2.56).toFixed(2)}%;top:${(y/1.44).toFixed(2)}%;width:${(w/2.56).toFixed(2)}%;height:${(h/1.44).toFixed(2)}%${d?`;animation-delay:-${d}s`:''}"></i>`).join('');
function sceneHtml(k:string,label:string,hero=false,raw=false,extra=''){const who=SCENE_WHO[k],h=heroImg();
 return `<div class="stage scene" data-k="${esc(k+'|'+extra+'|'+(hero?h.name+'|'+JSON.stringify(h.ov||''):''))}" role="img" aria-label="${raw?label:esc(label)}" style="background-image:url(${bgUrl(k,false)})">${(SCENE_FX[k]||[]).map(f=>`<div class="sfx fx-${f}"></div>`).join('')}${sanimHtml(k)}${extra?sanimHtml(extra):''}${who?`<div class="actor foe sowner"><div class="bob"><div class="spr" style="background-image:url(${sheetUrl(who)})"></div></div></div>`:''}${hero?`<div class="actor me"><div class="bob"><div class="spr" style="background-image:url(${sheetUrl(h.name,h.ov,1)})"></div></div></div>`:''}${who&&k!=='shop_vend'?'<div class="scounter"></div>':''}</div>`}
/* stage layers: weather and light per area (STAGE_FX), the time of day per shift (sky tint, stars outdoors, fog on the graveyard shift) */
const STAGE_FX={hall:['dust'],garden:['leaves'],yard:['leaves'],cellar:['flicker','dust'],bunker:['alarm','dust'],busstop:['rain'],bottlebank:['rain'],carpark:['rain'],toilet:['drip'],fountain:['shimmer'],
 mkd:['neon'],home0:['clock'],home1:['steam'],home2:['flicker'],roof:['clouds'],h_gate:['rain'],s_dom:['leaves'],o_swan:['shimmer'],b_campus:['leaves'],w_turf:['leaves'],w_hedge:['leaves'],w_show:['clouds'],w_bins:['dust'],w_shell:['clouds'],w_play:['leaves'],w_plots:['clouds'],w_room:['flicker'],w_sign:['dust'],w_watch:['leaves'],w_roof:['clouds'],w_green:['drip'],w_field:['clouds'],b_kitchen:['flicker'],b_lab:['neon'],b_lecture:['dust'],b_glass:['steam'],b_hill:['leaves'],b_clean:['flicker'],b_canteen:['steam'],b_pit:['dust'],b_party:['neon'],b_library:['dust'],b_plenary:['flicker'],b_grants:['neon'],o_beer:['leaves'],o_flat:['dust'],o_street:['clouds'],o_phase:['clouds'],o_boat:['dust'],o_pool:['clouds'],o_brew:['drip'],o_lounge:['dust'],o_plots:['leaves'],o_gallery:['flicker'],o_pump:['drip'],o_pent:['clock'],s_museum:['leaves'],s_keybox:['rain'],s_bridge:['clouds'],s_markthall:['dust'],s_saltstore:['dust'],s_stag:['rain'],s_tower:['dust'],s_laundry:['steam'],s_lodge:['leaves'],s_backoffice:['flicker'],s_crypt:['flicker','dust'],s_hq:['neon'],h_canteen:['steam'],h_office:['rain'],h_picket:['rain'],h_coldstore:['dust'],h_quay:['rain'],h_sort:['dust'],h_ship:['rain'],h_depot:['rain'],h_club:['flicker'],h_cloud:['dust'],h_unionhall:['dust'],h_darkstore:['flicker'],t_tip1:['rain'],t_tip2:['dust'],t_tip3:['clouds'],t_depths3:['rain'],t_back3:['steam'],t_heap3:['leaves'],t_vault3:['flicker'],t_depths2:['drip'],t_back2:['dust'],t_heap2:['drip'],t_vault2:['flicker'],t_depths1:['drip'],t_back1:['steam'],t_heap1:['leaves'],t_vault1:['alarm']},OUTDOOR=new Set(['fish','t_tip1','t_tip3','t_depths3','t_heap1','garden','yard','busstop','bottlebank','carpark','fountain','roof','h_gate','h_canteen','h_office','h_picket','h_quay','h_ship','h_depot','s_dom','o_swan','b_campus','w_turf','w_hedge','w_show','w_shell','w_play','w_plots','w_watch','w_roof','b_hill','b_pit','o_beer','o_street','o_phase','o_pool','o_plots','s_museum','s_keybox','s_bridge','s_stag','s_lodge']);
const stageHtml=(A,boss)=>{const d=boss?0:shiftOf(A.id),out=OUTDOOR.has(A.id),w=out?weatherNow():'',ph=out&&!d?dayPhase():'day';
 let fx=[...(STAGE_FX[A.id]||[]),...(boss&&A.id==='toilet'?['clouds']:[]),...(d&&out?['stars']:[]),...(d===3?['fog']:[])];
 /* 0.127: outdoors the stage follows the real weather and, on the day shift, the real time of day (dusk, night with street lamps) */
 if(out){if(w==='snow')fx=fx.filter(f=>f!=='rain').concat('snow');else if(w==='rain'||w==='storm'){if(!fx.includes('rain'))fx.push('rain');if(w==='storm')fx.push('lightning')}else if(w==='fog'&&!fx.includes('fog'))fx.push('fog');else if(!w)fx=fx.filter(f=>f!=='rain')}
 if(ph==='night')fx.push('stars','lamps');
 return `<div class="stage" id="stage" data-k="${A.id}|${boss?1:0}|${d}|${w}|${ph}|${stageCleanKey(A.id)}" style="background-image:url(${bgUrl(A.id,boss)})">${fx.map(f=>`<div class="sfx fx-${f}"></div>`).join('')}${d?`<div class="tint t${d}"></div>`:ph!=='day'?`<div class="tint t${ph}"></div>`:''}<div class="actor me" id="sme"><div class="bob"><div class="spr" id="smeI" role="img" aria-label="You"></div></div></div><div class="actor petA" id="spet" style="display:none"><div class="bob"><div class="spr" id="spetI" role="img"></div></div></div><div class="actor foe" id="sguard" style="display:none;right:40%;width:14%"><div class="bob"><div class="spr" role="img" aria-label="Carer" style="background-image:url(${sheetUrl('temp')})"></div></div></div><div class="actor foe${boss?' boss':''}" id="sfoe"><div class="ebadge" id="sfoeB"></div><div class="bob"><div class="spr" id="sfoeI" role="img"></div></div></div></div>`};
const strike=el=>{if(!el)return;el.classList.add('stk');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('stk'),340)};
/* boss effects: claw marks, the flock sweeping across, flying cans */
function stageFx(sg,kind){const add=(cls,html,ms)=>{const d=document.createElement('div');d.className='bfx '+cls;d.innerHTML=html||'';sg.append(d);setTimeout(()=>d.remove(),ms);return d};
 if(kind==='claw')add('claw','<i></i><i></i><i></i>',700);
 else if(kind==='swarm')for(let i=0;i<7;i++){const b=add('bird',`<div class="spr" style="background-image:url(${sheetUrl('pigeon')})"></div>`,1500);b.style.top=(8+i*9+R()*6)+'%';b.style.animationDelay=(i*.08)+'s'}
 else if(kind==='can')add('can',`<img class="px" src="${sprUrl('ic:can',{a:'#c8323b',b:dk('#c8323b'),c:lt('#c8323b')})}" alt="">`,800)}
/* 0.119: skill animations: a banner in the resource's colour, then one effect per part of the skill */
function skillAnim(sg,e,me,fo){const col=RES[e.r]?RES[e.r].c:'#fff',sr=sg.getBoundingClientRect(),
 at=who=>{const a=who==='me'?me:fo;if(!a)return{x:50,y:50,w:14};const r=rectOf(a);return{x:(r.left+r.width/2-sr.left)/sr.width*100,y:(r.top+r.height/2-sr.top)/sr.height*100,w:r.width/sr.width*100}},
 put=(cls,who,html,ms,st2?)=>{const p=at(who),d=document.createElement('div');d.className='bfx '+cls;d.innerHTML=html||'';d.style.left=p.x+'%';d.style.top=p.y+'%';d.style.setProperty('--c',col);d.style.setProperty('--w',p.w+'%');if(st2)for(const[k2,v2]of Object.entries(st2)){if(k2.startsWith('--'))d.style.setProperty(k2,v2);else d.style[k2]=v2}sg.append(d);setTimeout(()=>d.remove(),ms)};
 {const b=document.createElement('div');b.className='bfx skban';b.style.color=col;b.textContent=e.n;sg.append(b);setTimeout(()=>b.remove(),1300)}
 re(me,'atk');(e.ev||[]).forEach((x,i)=>setTimeout(()=>{if(!sg.isConnected)return;
  if(x.t==='hit'){strike(me);re(fo,'hit');put('skslash','foe','<i></i><i></i><i></i>',650);for(let j=0;j<Math.min(x.n||1,4);j++)setTimeout(()=>sg.isConnected&&put('skslash','foe','<i></i><i></i>',550,{transform:`translate(-50%,-50%) rotate(${j*35}deg)`}),j*120);fnum(sg,'foe',x.d+'!',x.cr?'crit':'skhit');re(sg,'shake')}
  else if(x.t==='heal'){put('skring','me','',800,{'--c':'#7be08a'});fnum(sg,'me','+'+x.d,'heal')}
  else if(x.t==='shield'){put('skbub','me','',1100);fnum(sg,'me','shield '+x.d,'skshield')}
  else if(x.t==='buff'){put('skring','me','',800);put('skaura','me','',1200)}
  else if(x.t==='stun'){put('skstars','foe','★ ★ ★',1000)}
  else if(x.t==='next'){put('skcoin','foe',x.k==='coin'?'¢ ¢ ¢':x.k==='xp'?'XP ✦':'✦ ✦ ✦',1100)}
  else if(x.t==='steal'){put('skcoin','foe','✋',900)}
  else if(x.t==='psn'){put('skdrop','foe','<i></i><i></i><i></i>',900,{'--c':'#8fbf3a'})}
  else if(x.t==='bleed'){put('skdrop','foe','<i></i><i></i><i></i>',900,{'--c':'#e5484d'})}},i*220))}
/* restart a CSS animation: 0.126 (phones) takes the class off and puts it back on the next frame, instead of forcing a page layout in between */
const re=(el,c)=>{if(!el)return;if(!el.classList.contains(c)){el.classList.add(c);return}el.classList.remove(c);requestAnimationFrame(()=>el.classList.add(c))};
/* 0.126 (phones): positions of the stage and fighters are measured at most once a second; measuring after every hit made the phone lay out the page each time */
const RECT_C=new WeakMap();const rectOf=(e:Element)=>{const n=performance.now(),c=RECT_C.get(e);if(c&&n-c.t<1000)return c.r;const r=e.getBoundingClientRect();RECT_C.set(e,{r,t:n});return r};
function fnum(sg,who,txt,cls){const a=$(who==='me'?'#sme':'#sfoe');if(!a)return;const d=document.createElement('div'),sr=rectOf(sg),ar=rectOf(a);
 d.className='fnum '+(cls||'');d.textContent=txt;d.style.left=((ar.left+ar.width/2-sr.left)/sr.width*100+(R()*10-5))+'%';d.style.top=((ar.top-sr.top)/sr.height*100+8)+'%';sg.append(d);setTimeout(()=>d.remove(),950)}
/* 0.127 stage effects: hits look like the weapon in your main hand, crits freeze for a moment with an impact star,
   kills right after a crit burst into pixel stars, elites show their traits as small badges */
const ELITE_ICON={caff:['thermos','#8a5a34'],armd:['hardhat','#c9ced6'],petty:['whistle','#e5484d'],veng:['bottle','#7be08a'],beefy:['belt','#c8823b'],sharp:['knife','#e9ecef'],
 slip:['wellies','#6fb7ff'],shin:['boots','#a86a3a'],stub:['board','#9aa3ad'],leech:['pipe','#8a2a2a']};
const W_BLADE=new Set(['knife','shears','opener','spoon','picker']),W_THROW=new Set(['darts','flights','bottlecap','token','card','ball','chalk']);
const weaponKind=()=>{const it=st.eq.main;if(!it)return'fist';const k=iconOf(it.id);return W_BLADE.has(k)?'blade':W_THROW.has(k)?'throw':'blunt'};
const posIn=(sg,a)=>{const sr=rectOf(sg),r=rectOf(a);return{x:(r.left+r.width/2-sr.left)/sr.width*100,y:(r.top+r.height/2-sr.top)/sr.height*100,w:r.width/sr.width*100}};
/* a class for one short animation, taken off again afterwards (so the idle animation comes back) */
const pulse=(el,c,ms)=>{if(!el)return;el.classList.add(c);clearTimeout(el['_p'+c]);el['_p'+c]=setTimeout(()=>el.classList.remove(c),ms)};
function fxAt(sg,a,cls,html,ms){if(!a)return null;const p=posIn(sg,a),d=document.createElement('div');d.className='bfx '+cls;d.innerHTML=html||'';d.style.left=p.x+'%';d.style.top=p.y+'%';sg.append(d);setTimeout(()=>d.remove(),ms);return d}
function weaponFx(sg,fo){if(calm())return;const k=weaponKind();
 if(k==='blunt'||k==='fist')pulse(fo,'kb',240);
 else if(k==='blade')fxAt(sg,fo,'wslash','<i></i>',380);
 else{const me=$('#sme');if(!me)return;const a=posIn(sg,me),b=posIn(sg,fo),d=document.createElement('div');d.className='bfx wproj';d.style.left=a.x+'%';d.style.top=(a.y-6)+'%';d.style.setProperty('--dx',((b.x-a.x)/100*rectOf(sg).width)+'px');sg.append(d);setTimeout(()=>d.remove(),300)}}
function critFx(sg,fo){ui.critT=performance.now();if(calm())return;sg.classList.add('stop');setTimeout(()=>sg.classList.remove('stop'),70);fxAt(sg,fo,'impact','<i></i>',420)}
function burst(sg,a,cls,n,ms){if(calm())return;const d=fxAt(sg,a,cls,'',ms);if(d)for(let i=0;i<n;i++){const s=document.createElement('i');s.style.setProperty('--a',(i*360/n)+'deg');d.append(s)}}
function stageSync(){const sg=$('#stage');if(!sg){FXQ.length=0;return}const c=st.c;if(!c)return;
 const h=heroImg(),hk=h.name+JSON.stringify(h.ov);if(sg.dataset.h!==hk){sg.dataset.h=hk;$('#smeI').style.backgroundImage=`url(${sheetUrl(h.name,h.ov,1)})`;const cc=lookCols(myCls()),me=$('#sme');me.classList.toggle('clsg',!!cc.length);if(cc.length){me.style.setProperty('--cg1',cc[0]);me.style.setProperty('--cg2',cc[1]||cc[0])}}
 const m=c.mon?foe(c):null,fk=m?c.mon+'|'+(m.elite?m.elite.join(','):m.nmod||''):'';if(m&&sg.dataset.f!==fk&&!(c.resp>0)){sg.dataset.f=fk;$('#sfoeI').style.backgroundImage=`url(${sheetUrl(m.s,m.elite?{k:'#c9a227'}:null)})`;$('#sfoeI').setAttribute('aria-label',m.n);
   const eb=$('#sfoeB');if(eb)eb.innerHTML=(m.elite||(m.nmod?[m.nmod]:[])).map(t=>{const I=ELITE_ICON[t];return I?`<img class="px" src="${sprUrl('ic:'+I[0],{a:I[1],b:dk(I[1]),c:lt(I[1])})}" alt="${ETRAIT[t].n}" title="${ETRAIT[t].n}: ${ETRAIT[t].d}">`:''}).join('')}
  /* 0.127: a boss below half its HP looks battered; Tetanus and poison tint the foe by their stacks */
  {const fo2=$('#sfoe');if(fo2&&m){fo2.classList.toggle('hurt',!!(st.act&&st.act.boss)&&c.ehp<m.hp*.5);const nb=(c.bls||[]).length,np=(c.pst||[]).length;fo2.classList.toggle('dotB',nb>0);fo2.classList.toggle('dotP',np>0);
   const vb=nb?String(Math.min(1,.35+nb*.2)):'',vp=np?String(Math.min(1,.3+np*.14)):'';if(vb&&fo2.dataset.vb!==vb){fo2.dataset.vb=vb;fo2.style.setProperty('--b',vb)}if(vp&&fo2.dataset.vp!==vp){fo2.dataset.vp=vp;fo2.style.setProperty('--p',vp)}}}
 {const pe=$('#spet'),pid=st.pets.act;if(pe){if(pid&&pe.dataset.p!==pid){pe.dataset.p=pid;pe.className='actor petA k-'+PETS[pid].kind.toLowerCase();$('#spetI').style.backgroundImage=`url(${sheetUrl('pet_'+pid,null,1)})`;$('#spetI').setAttribute('aria-label',PETS[pid].n)}pe.style.display=pid?'':'none'}}
 const me=$('#sme'),fo=$('#sfoe'),gd=$('#sguard');if(gd){const on=c.bsh>0;if(on&&gd.style.display==='none')re(gd,'walkin');gd.style.display=on?'':'none'}me.classList.toggle('bleeding',c.hbl>0);
 for(const e of FXQ.splice(0))switch(e.t){
  case'pa':re(me,'atk');strike(me);re(fo,'hit');weaponFx(sg,fo);fnum(sg,'foe',e.cr?e.d+'!':String(e.d),e.cr?'crit':'');if(e.cr){re(sg,'shake');critFx(sg,fo)}break;
  case'pm':re(me,'atk');strike(me);fnum(sg,'foe','miss','miss');break;
  case'ea':re(fo,'atk');strike(fo);if(e.d>0){re(me,'hit');fnum(sg,'me',e.cr?e.d+'!':String(e.d),'hurt');if(e.cr)re(sg,'shake')}else fnum(sg,'me',e.bl?'block':'0','miss');break;
  case'em':re(fo,'atk');strike(fo);fnum(sg,'me','dodge','miss');break;
  case'heal':fnum(sg,'me','+'+e.n,'heal');break;
  case'gad':fnum(sg,e.w||'foe',e.s,'crit');break;
  case'drink':fnum(sg,'me','gulp!','heal');break;
  case'steal':fnum(sg,'me',e.n,'miss');break;
  case'ko':fo.classList.add('ko');if(e.c)fnum(sg,'foe','+'+e.c,'coin');if(performance.now()-(ui.critT||0)<600)burst(sg,fo,'ovk',8,700);break;
   case'dot':if(e.b)fnum(sg,'foe',String(e.b),'dotb');if(e.p)setTimeout(()=>sg.isConnected&&fnum(sg,'foe',String(e.p),'dotp'),180);break;
  case'spawn':fo.classList.remove('ko');re(fo,'spawn');break;
  case'lvl':re(me,'lvlglow');pulse(me,'lvlup',650);{const p=posIn(sg,me),d=document.createElement('div');d.className='bfx lvlbeam';d.style.left=p.x+'%';d.style.setProperty('--w',p.w+'%');sg.append(d);setTimeout(()=>d.remove(),1300)}break;
  case'loot':{const d=document.createElement('div');d.className='lootfx'+(e.big?' big':'');d.style.setProperty('--c',e.c);d.innerHTML=`<i class="beam"></i><img src="${e.u}" alt="">${e.big?'<i class="spark"></i><i class="spark s2"></i><i class="spark s3"></i>':''}`;sg.append(d);setTimeout(()=>d.remove(),1700);break}
  case'bfx':stageFx(sg,e.k);if(e.k==='claw')re(me,'hit');break
  case'sk':skillAnim(sg,e,me,fo);break}}
/* 0.127: the fight panel in two parts: stage and bars (pinned on phones), and the controls (food, leave) under the Area tab on phones */
const fightSplit=S=>{const fp=fightPanel(S),i=fp.indexOf('<div class="card ctrl"');return i<0?[fp,'']:[fp.slice(0,i),fp.slice(i).replace('<div class="card ctrl"','<div class="card ctrl" data-sec="area"')]};
function fightPanel(S){const A=AR[st.act.a],c=st.c,m=foe(c),w=(A.sp.find(x=>x[0]===m.id)||[0,0])[1],[rn,rc]=RTY(w),k=st.ak[A.id]||0;
 return `${stageHtml(A,st.act.boss)}<div class="fight"><div class="fighter"><b>You <span class="mute">Lv ${st.lvl}</span></b><div class="bar hp"><i id="php"></i></div><div class="nums" id="phpt"></div><div class="bar sw thin"><i id="pat"></i></div><div class="hitline" id="pl"></div><div class="nums small" id="pres"></div>
  <div class="nums">Hit ${pct(pHit(S,m))} · ${youHit(S,m)} dmg · ${S.int.toFixed(2)}s</div></div><div class="vs">VS</div>
  <div class="fighter"><b>${esc(m.n)}${st.act.boss?'<span class="tag" style="color:var(--hp)">BOSS</span>':`<span class="tag" style="color:${rc}">${rn}</span>`}${m.elite?'<span class="tag" style="color:var(--gold)">ELITE</span>':''}${m.shift?`<span class="tag" style="color:#c58cf2"${m.nmod?` title="${ETRAIT[m.nmod].n}: ${ETRAIT[m.nmod].d}. Drops more."`:''}>${SHIFTS[m.shift].n.toUpperCase()}${m.nmod?' · '+ETRAIT[m.nmod].n.toUpperCase():''}</span>`:''}${tTags(m)}</b><div class="bar hp"><i id="ehp"></i></div><div class="nums" id="ehpt"></div><div class="bar sw thin"><i id="eat"></i></div><div class="hitline" id="el"></div>
  <div class="nums">Hits you ${pct(foeHit(m,S))} · ${hitsYou(S,m)} dmg · ${m.sp}s${m.el&&ELEM[m.el[0]]?` · <span style="color:${ELEM[m.el[0]].c}">${ELEM[m.el[0]].n}</span>`:''}</div>${st.act.boss?`<div class="nums" style="color:var(--hp)">Time left: <b id="btime"></b></div>`:''}${m.elite?`<div class="nums" style="color:var(--gold)">${m.elite.map(t=>`${ETRAIT[t].n}: ${ETRAIT[t].d}`).join(' · ')} · rewards ×${ELITE_REW.xp}</div>`:''}</div></div>
  <div class="card ctrl"><div class="stackv"><b>${esc(A.n)}</b><div class="nums">${done(A.id)?`Cleared · ${k} defeated`:`${k} / ${A.goal} defeated`} · mastery ${mast(A.id).lvl}${mast(A.id).next?` (next at ${mast(A.id).next.k})`:''}</div><div class="bar sw"><i style="width:${Math.min(1,k/A.goal)*100}%"></i></div></div>
  <div class="stackv"><b>Food</b><div class="row">${spr(FOOD[st.pkM].ic,24,FOOD[st.pkM].c?{y:FOOD[st.pkM].c}:null)}<span><b id="breadn"></b> ${FOOD[st.pkM].n.toLowerCase()} · heals ${healB(S)}</span><button data-a="eat" data-v="bread">Eat</button></div><div class="row">${spr(FOOD[st.pkX].ic,24,FOOD[st.pkX].c?{y:FOOD[st.pkX].c}:null)}<span><b id="steakn"></b> ${FOOD[st.pkX].n.toLowerCase()}${FOOD[st.pkX].buff?` · <span id="bufft"></span>`:` · heals ${healS(S)}`}</span><button data-a="eat" data-v="steak">${FOOD[st.pkX].buff?'Drink':'Eat'}</button></div>${bfLine()}${glLine()}</div>
  <div class="stackv"><label class="mute" for="eatAt">Eat automatically below <b id="eatv">${Math.round(st.eatAt*100)}%</b> HP</label><input type="range" id="eatAt" min="0" max="80" value="${Math.round(st.eatAt*100)}"></div>
  <div class="stackv"><p class="mute">Knocked out? You wake up at home, lose a third of your coins and stay home until you head out again.</p>${st.act.boss?'<button class="warn" disabled>No running from a boss</button>':'<button class="warn" data-a="rest">Run home</button>'}</div></div>`}

function jobsCard(){const left=JOB_DAY-(st.jobsToday||0);
 return `<div class="card stackv"><div class="row"><h3 style="flex:1">Mrs Birzer’s jobs</h3><span class="mute small">${st.jobsToday||0} / ${JOB_DAY} handed out today · ${st.jobsDone||0} done in total</span></div><div class="jobgrid">
 ${st.jobs.map((j,i)=>{const ok=j.p>=j.n;return `<div class="slot${ok?' jobok':''}" title="“${esc(j.txt)}”"><div style="flex:1;min-width:0" class="stackv"><b>${esc(j.goal)}</b><div class="nums">${Math.min(j.p,j.n)} / ${j.n} · pays ${money(j.c)} coins + XP</div><div class="bar sw thin"><i style="width:${Math.min(1,j.p/j.n)*100}%"></i></div></div>${ok?`<button class="go" data-a="claim" data-v="${i}">Collect</button>`:`<button data-a="skip" data-v="${i}" ${left>0?'':'disabled'} title="${left>0?`Swap this job for another one. This uses up one of today’s ${JOB_DAY} jobs.`:'No new jobs left today'}">Skip</button>`}</div>`}).join('')}
 ${st.jobs.length<JOB_SLOTS?`<div class="slot"><span class="mute">${left>0?'':'That’s all for today. Mrs Birzer hands out new jobs tomorrow. “I’m not made of money.”'}</span></div>`:''}</div></div>`}
/* adventure tab: map (and the fight) on the left, the selected place on the right; jobs as tiles and a folded battle log below. Narrow screens stack it */
/* 0.127 (Ari): on a phone the fight stays pinned under the header, and map, area, bag and log share one row of tabs below it */
const MSEC=[['map','Map'],['area','Area'],['bag','Bag'],['log','Log']];
function tabAdventure(){const S=stats(),a=st.act,fighting=a&&a.k==='fight'&&st.c&&st.c.mon,ms=ui.ms||'map',FP=fighting?fightSplit(S):['',''];
 return `<div class="stackv advwrap${fighting?' fighting':''}" data-ms="${ms}"><div class="advgrid"><div class="stackv">${fighting?`<div class="fightbox">${FP[0]}<div class="row mtabs" role="tablist">${MSEC.map(([k,n])=>`<button role="tab" data-a="msec" data-v="${k}" class="${k===ms?'on':''}" aria-selected="${k===ms}">${n}</button>`).join('')}</div></div>${FP[1]}`:`<p class="mute">${a&&a.k==='rest'?'Resting at home. ':''}Pick an area on the map and enter it. Foes there appear at random; rarer ones are stronger.</p>`}
 <div class="stackv" data-sec="map">${st.flags.bigred||DEV_OPEN?`<div class="row" style="gap:6px">${[['block','The block'],['square','Market square'],['street','The street'],...(cityOpen()?[['city','The city']]:[]),...(tradeZoneOpen()?[['trades','Trade grounds']]:[]),...(tfarOpen()?[['tfar','Far grounds']]:[]),...Object.keys(REGIONS).filter(regionZoneOpen).map(k=>[k,REGIONS[k].n])].map(([z,n])=>`<button class="${(st.zone||'block')===z?'on':''}" data-a="zone" data-v="${z}">${n}</button>`).join('')}</div>`:''}<div class="mapwrap${OPT.mapfit?' fit':''}" style="position:relative"><div class="mapscr" data-z="${mapZone()}"><div class="mapin">${mapKeep()}<div class="maplife2" data-k="${mapZone()}|${calm()?1:0}|${st.ten.slots.join()}|${isOpen('yard')?1:0}" aria-hidden="true">${mapLife(mapZone())}</div><svg class="maplife" data-k="${mapZone()}|${hourNow()}|${drizzleNow()?1:0}" viewBox="0 0 640 440" aria-hidden="true">${skyLayer()}</svg>${drizzleNow()?'<div class="maprain" aria-hidden="true"></div>':''}${weatherNow()==='snow'?'<div class="mapsnow" aria-hidden="true"></div>':''}${weatherNow()==='fog'?'<div class="mapfog" aria-hidden="true"></div>':''}${weatherNow()==='storm'?'<div class="mapflash" aria-hidden="true"></div>':''}</div></div></div>${mapZoomRow()}</div></div>
 <div class="stackv advside" data-sec="area">${mapZone()==='city'?cityInfo():(mapZone()==='trades'||mapZone()==='tfar')&&ui.tsign?tradeSignInfo(ui.tsign):areaInfo(S)}</div></div>
 <div data-sec="bag">${bagCard()}</div><div class="card stackv" data-sec="log"><div class="row"><h3 style="flex:1">Battle log</h3><button data-a="logtog" aria-expanded="${!!ui.logOpen}">${ui.logOpen?'Show less':'Show all'}</button></div><div class="log${ui.logOpen?'':' logmini'}" id="log"></div></div></div>`}
const subTabs=(key,L,cur)=>`<div class="row subtabs" role="tablist">${L.map(([k,n])=>`<button role="tab" aria-selected="${k===cur}" class="${k===cur?'on':''}" data-a="subtab" data-v="${key}:${k}">${n}</button>`).join('')}</div>`;

function treeSvg(S){if(stWood())return treeSvgW(S);const on=id=>!!st.tree[id],v=ui.vb;
 const rings=RINGS.map(w=>`${w.m&&MAST[w.m]?`<g class="node" data-a="sel" data-v="M:${w.m}">`:'<g>'}<circle cx="${Math.round(w.x)}" cy="${Math.round(w.y)}" r="${Math.round(w.r)}" fill="none" stroke="#16211b" stroke-width="24"/><circle cx="${Math.round(w.x)}" cy="${Math.round(w.y)}" r="${Math.round(w.r-19)}" fill="${w.m&&MAST[w.m]&&mastPick(MAST[w.m])?w.c:'#0d1511'}" stroke="${w.c}" stroke-opacity="${w.m&&MAST[w.m]?.8:.22}" stroke-width="${ui.sel==='M:'+w.m?6:2}"/></g>`).join('');
 const lines=E.filter(x=>x[2]>=0).map(([a,b,arc])=>{const A=N[a],B=N[b],both=on(a)&&on(b),half=on(a)||on(b),s2=`stroke="${both?'#f2c14e':half?'#5c7268':'#2b3f36'}" stroke-width="${both?5:3}"`;
  return arc?`<path d="M${A.x} ${A.y}A${Math.round(arc)} ${Math.round(arc)} 0 0 1 ${B.x} ${B.y}" fill="none" ${s2}/>`:`<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" ${s2} stroke-linecap="round"/>`}).join('');
 const labels=BR.map((b,i)=>{const p=P(LABR,-90+i*60),q=P(WEB_R-1.4,-90+i*60);return `<text x="${Math.round(p.x)}" y="${Math.round(p.y)}" text-anchor="middle" dominant-baseline="middle" fill="${b.c}" font-size="20" font-family="Rubik,sans-serif" font-weight="600">${b.n}</text><text x="${Math.round(q.x)}" y="${Math.round(q.y)}" text-anchor="middle" dominant-baseline="middle" fill="${b.c}" fill-opacity=".5" font-size="64" font-family="Rubik,sans-serif" font-weight="600">${b.n}</text>`}).join('');
 /* nodes: small dots with a highlight, notables with a soft halo, keystones as glowing octagons, portals as wirls */
 const oct=(x,y,r)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return `${Math.round(x+r*Math.cos(a))},${Math.round(y+r*Math.sin(a))}`}).join(' ');
 const fl_=Date.now()-(ui.flashT||0)<1500?ui.flash||[]:[];
 const nodes=Object.values(N).filter(n=>n.k!=='mastery').map(n=>{const fi=fl_.indexOf(n.id),o=on(n.id),can=canAlloc(n.id,S),r={start:24,key:26,notable:17,small:9,portal:17,socket:15}[n.k],c=n.c,X=n.x,Y=n.y;
  let body='';
  if(n.k==='key')body=`<circle cx="${X}" cy="${Y}" r="${r+22}" fill="url(#halo)" style="color:${c}" opacity="${o?1:.55}"/><polygon points="${oct(X,Y,r+5)}" fill="none" stroke="${c}" stroke-opacity="${o?.9:.45}" stroke-width="2"/><polygon points="${oct(X,Y,r)}" fill="${o?c:'#0d1511'}" stroke="${c}" stroke-width="3"/><polygon points="${oct(X,Y,r-8)}" fill="${o?'#0e1512':c}" fill-opacity="${o?1:.8}"/><circle cx="${X}" cy="${Y}" r="4" fill="${o?c:'#0d1511'}"/>`;
  else if(n.k==='notable')body=`<circle cx="${X}" cy="${Y}" r="${r+12}" fill="url(#halo)" style="color:${c}" opacity="${o?.9:.4}"/><circle cx="${X}" cy="${Y}" r="${r}" fill="${o?c:'#0d1511'}" stroke="${c}" stroke-width="3"/><circle cx="${X}" cy="${Y}" r="${r-6}" fill="none" stroke="${o?'#0e1512':c}" stroke-width="2"/>${o?`<circle cx="${X-5}" cy="${Y-5}" r="3" fill="#fff" fill-opacity=".35"/>`:''}`;
  else if(n.k==='socket'){const J=wjIn(n.id);body=`<${n.sz?`rect x="${X-19}" y="${Y-14}" width="38" height="28"`:`circle cx="${X}" cy="${Y}" r="${r}"`} fill="#0d1511" stroke="${c}" stroke-width="${o?5:3}" ${J?'':'stroke-dasharray="6 4"'}/>${J?`<circle cx="${X}" cy="${Y}" r="9" fill="${wjCol(J)}"/>`:''}`}
  else if(n.k==='start')body=`<circle cx="${X}" cy="${Y}" r="${r+18}" fill="url(#halo)" style="color:#e8efe7"/><circle cx="${X}" cy="${Y}" r="${r}" fill="#e8efe7" stroke="#fff" stroke-width="3"/>`;
  else if(n.k==='portal')body=`<circle cx="${X}" cy="${Y}" r="${r+12}" fill="url(#halo)" style="color:${c}" opacity="${o?1:.6}"/><circle cx="${X}" cy="${Y}" r="${r}" fill="${o?c:'#101914'}" stroke="${c}" stroke-width="3"/><g class="portalfx" style="transform-origin:${X}px ${Y}px"><path d="M${X-11} ${Y}a11 11 0 0 1 11 -11a7 7 0 0 1 7 7a4 4 0 0 1 -4 4" fill="none" stroke="${o?'#0e1512':'#e6c8ff'}" stroke-width="3"/><path d="M${X+11} ${Y}a11 11 0 0 1 -11 11a7 7 0 0 1 -7 -7a4 4 0 0 1 4 -4" fill="none" stroke="${o?'#0e1512':'#e6c8ff'}" stroke-width="3"/></g>`;
  else body=`<circle cx="${X}" cy="${Y}" r="${r}" fill="${o?c:'#101914'}" stroke="${o||can?c:'#3a5247'}" stroke-width="2"/>${o?`<circle cx="${X-3}" cy="${Y-3}" r="2.5" fill="#fff" fill-opacity=".4"/>`:`<circle cx="${X}" cy="${Y}" r="2.5" fill="${c}" fill-opacity=".35"/>`}`;
  return `<g class="node" data-a="sel" data-v="${n.id}"><circle cx="${X}" cy="${Y}" r="${r+10}" fill="transparent"/>${ui.path.has(n.id)&&ui.sel!==n.id?`<circle cx="${X}" cy="${Y}" r="${r+6}" fill="none" stroke="#f2c14e" stroke-width="2" stroke-dasharray="4 4"/>`:''}${ui.sel===n.id?`<circle cx="${X}" cy="${Y}" r="${r+8}" fill="none" stroke="#f2c14e" stroke-width="3"/>`:''}${can?`<circle class="pulse" cx="${X}" cy="${Y}" r="${r+4}" fill="none" stroke="${c}" stroke-width="2"/>`:''}${body}${fi>=0?`<circle class="tflash${n.k==='key'?' big':''}" cx="${X}" cy="${Y}" r="${r}" fill="none" stroke="${n.k==='key'?'#fff':c}" stroke-width="4" style="animation-delay:${fi*70}ms;transform-origin:${X}px ${Y}px"/>`:''}</g>`}).join('');
 /* the six directions as coloured sectors behind the web */
 const RS=WEB_R*U,sec=BR.map((b,i)=>{const a=-90+i*60,p1=P(WEB_R,a-30),p2=P(WEB_R,a+30);return `<path d="M0 0L${Math.round(p1.x)} ${Math.round(p1.y)}A${RS} ${RS} 0 0 1 ${Math.round(p2.x)} ${Math.round(p2.y)}Z" fill="url(#sec${i})"/>`}).join('')+BR.map((b,i)=>{const p=P(WEB_R,-90+i*60+30);return `<line x1="0" y1="0" x2="${Math.round(p.x)}" y2="${Math.round(p.y)}" stroke="#2b3f36" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 10"/>`}).join('');
 const defs=`<defs>${BR.map((b,i)=>`<radialGradient id="sec${i}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${RS}"><stop offset="0" stop-color="${b.c}" stop-opacity=".02"/><stop offset=".35" stop-color="${b.c}" stop-opacity=".09"/><stop offset=".8" stop-color="${b.c}" stop-opacity=".13"/><stop offset="1" stop-color="${b.c}" stop-opacity="0"/></radialGradient>`).join('')}<radialGradient id="halo"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset=".6" stop-color="currentColor" stop-opacity=".18"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>`;
 return `<svg class="tree" viewBox="${v.x} ${v.y} ${v.w} ${v.w}" role="group" aria-label="Talent web">${defs}${sec}${rings}${lines}${labels}${nodes}</svg>`}

/* 0.83: what learning this talent (or the path to it) changes against the foe you face now, or the main foe of your area */
/* 0.121: rough damage per second against a foe (hit chance, crits, true damage, double tap, Tetanus) and the time a kill takes.
   25.12.2026: also the effects of the rebuilt web that do not depend on your HP or on dodging (second try, fifth hit, exposed foes, bonuses that grow
   during a fight). The growing ones count with their average over the time this foe lasts, at most the three minutes of a boss fight */
const stepAvg=T=>{let a=0;for(let k=1;k<=WX.max;k++)a+=Math.max(0,T-k*WX.step);return T>0?a/T:0},rampAvg=(T,r)=>{const f=r>0?WX.max/r:1/0;return T>0?T<f?r*T/2:WX.max*(1-f/(2*T)):0};
function dpsVs(S,m){const arm=effArm(S,m),lo=dmgTaken(Math.round(dminVs(S,m)*S.dmul),arm),hi=dmgTaken(Math.round(S.dmax*S.dmul),arm),raw=(dminVs(S,m)+S.dmax)/2*S.dmul,cr=Math.min(1,S.crit+accCrit(S,m.eva));
 const crit=raw*critMulVs(S,m.eva)+(S.critdmg||0)*S.dmul,roll=raw*(1-cr)+crit*cr;
 const per=(lo+hi)/2*(1-cr)+dmgTaken(Math.round(crit),arm)*cr+roll*((S.trueP||0)+accTrue(S,m.eva))+(S.bleedC?Math.min(1,S.bleedC)*raw*TET_HIT*BLEED_T*(1+(S.bleedP||0)):0)+(S.psn?Math.min(1,S.psn)*raw*POISON.hit*POISON.t*(1+(S.psnP||0)):0);
 const p=pHit(S,m),hit=p+(1-p)*(S.reroll||0)*p,rate=hit*(1+Math.min(.5,S.twice||0))/S.int,d0=rate*per*(1+(S.fifth||0)/WX.nth);let d=d0;
 /* stronger growth ends the fight sooner, which leaves less time to grow: a few rounds settle it */
 if(S.warm||S.pace||S.expose)for(let i=0;i<4;i++){const T=Math.min(m.hp/d,BOSS_MAX),k=stepAvg(T);d=d0*(1+(S.warm||0)*k)*(1+(S.pace||0)*k)*(1+(S.expose||0)*rampAvg(T,rate*cr))}
 return d}
const fmtS=x=>!isFinite(x)?'–':x<60?x.toFixed(1)+'s':x<3600?(x/60).toFixed(1)+' min':(x/3600).toFixed(1)+' h';
function tPreview(ids,kind?){if(!ids||!ids.length)return '';const c=st.c,A=AR[st.area];let m=c&&c.mon?foe(c):null;if(!m&&A&&A.sp&&!A.fishing)m=MON[A.sp[0][0]];if(!m)return '';
 const T=kind==='cls'?st.ctree:st.tree,S1=stats(),sv={};let S2;for(const id of ids){sv[id]=T[id];T[id]=1}SC=null;try{S2=stats()}finally{for(const id of ids){if(sv[id])T[id]=sv[id];else delete T[id]}SC=null;stats()}
 const d1=dpsVs(S1,m),d2=dpsVs(S2,m);
 const L=[[`You hit`,pct(pHit(S1,m)),pct(pHit(S2,m))],[`Your hits`,youHit(S1,m),youHit(S2,m)],[`Damage per second`,Math.round(d1).toLocaleString('en-GB'),Math.round(d2).toLocaleString('en-GB')],[`Time per kill`,fmtS(m.hp/d1),fmtS(m.hp/d2)],[`It hits you`,pct(foeHit(m,S1)),pct(foeHit(m,S2))],[`Its hits`,hitsYou(S1,m),hitsYou(S2,m)],[`Max HP`,S1.maxHp,S2.maxHp],[`Attack time`,S1.int.toFixed(2)+'s',S2.int.toFixed(2)+'s']].filter(x=>x[1]!==x[2]);
 return L.length?`<div class="tprev"><span class="mute">Against ${esc(m.n)}${ids.length>1?` (whole path, ${ids.length} points)`:''}:</span> ${L.map(x=>`${x[0]} ${x[1]} → <b class="up">${x[2]}</b>`).join(' · ')}</div>`:''}
const KIND={mastery:'Mastery',start:'Starting point',key:'Keystone',notable:'Notable talent',small:'Talent',portal:'Portal',socket:'Slot',skill:'Skill',special:'Special keystone'};
