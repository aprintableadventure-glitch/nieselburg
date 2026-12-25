/* ---------- talent web and class tree in Pinboard (22.12.2026, Lutz): a cork board in a wooden frame. Talents are pins, bottle
   caps and road signs, learned links are red yarn, every direction has its own tinted part of the board with a taped paper
   label, and every ring of talents sits around a felt coaster with the icon of its direction.
   Drawing only: layout, talents and values stay in 12-talent-web.ts and 13-classes.ts. Classic keeps the old look
   (treeSvg in 22-stage.ts, cTreeSvg in 23-trees-lootfilter.ts). One pixel of a pin is WB_PX web units, one of the board WB_BG ---------- */
const WB_PX=3,WB_BG=6,WB_HALF=2220; /* the board reaches from -WB_HALF to +WB_HALF */
const WB_YARN='#c8323b';
const wbC:Dict<string>={};
type WbSec={a:number,half:number,c:string,n:string};
type WbNode={id:string,x:number,y:number,k:string,c:string};
/* draws once per key and keeps the picture as a data address */
function wbDraw(key:string,w:number,h:number,f:(r:(x:number,y:number,w:number,h:number,c:string)=>void,x:CanvasRenderingContext2D)=>void){
 if(!wbC[key]){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d')!;f((a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a,b,ww,hh)},x);wbC[key]=c.toDataURL()}return wbC[key]}
/* dark / base / light / lightest tone of a colour on its palette ramp */
function wbTones(c:string){const b=palSnap(c),A=G0_AT[b];if(!A)return[b,b,b,b];const[R,i]=A,at=(k:number)=>R[Math.max(0,Math.min(R.length-1,k))];return[at(i-1),b,at(i+1),at(i+2)]}

/* icons on the coasters: one per direction (order of BR), then mixed rings. o = outline, m = main colour, l = light */
const WB_IC=[
 ['............','..oooooooo..','.ollollollo.','.omlomlomlo.','.ommommommoo','.ommommommlo','.oooooooomlo','.ommmmmmmmmo','.ommmmmmmmo.','..ommmmmmo..','..ommmmmmo..','..oooooooo..'], /* fist */
 ['....oooo....','..oommmmoo..','.ommllllmmo.','.omlooooLmo.'.toLowerCase(),'ommlommolmmo','omlomllomlmo','omlomllomlmo','ommlommolmmo','.omlooooLmo.'.toLowerCase(),'.ommllllmmo.','..oommmmoo..','....oooo....'], /* target */
 ['............','...oooo.....','...ommmo....','...omllo....','...ommmoo...','..ommlommoo.','.oommmmlmmmo','.olmmmmmmmmo','.ollllllllo.','.oooooooooo.','..o..o..o...','............'], /* sneaker */
 ['....oooo....','...ollllo...','....ommo....','...oooooo...','..ommmmmmo..','.ommlllmmmo.','.omlmmmmmmo.','.ommllmmmmo.','.ommmmlmmmo.','.omlllmmmmo.','..ommmmmmo..','...oooooo...'], /* money bag */
 ['.oooooooooo.','.ollllmmmmo.','.olmmmmmmmo.','.olmmmmmmmo.','.olmmmmmmmo.','.olmmmmmmmo.','..olmmmmmo..','..olmmmmmo..','...olmmmo...','....ommo....','.....oo.....','............'], /* shield */
 ['............','..ooo..ooo..','.ommmoommmo.','olllmmmmmmmo','olmmmmmmmmmo','olmmmmmmmmmo','.ommmmmmmmo.','..ommmmmmo..','...ommmmo...','....ommo....','.....oo.....','............'], /* heart */
 ['............','............','oooooooooooo','olllllolllmo','olmmmmmmmmmo','.ommmmommmo.','.ommmmommmo.','olmmmmmmmmmo','olmmmmommmmo','oooooooooooo','............','............']]; /* bus ticket */
const wbIcOf=(c:string)=>{const i=BR.findIndex(b=>b.c===c);return i<0?6:i};
/* 25.12.2026: one icon per ring theme (WTH in 12-talent-web.ts), 10x10: # = main colour, + = light; the dark outline is drawn by itself */
const WB_TH:Dict<string>={
 might:'...##...../..####..../..#++#..../...##...../...##..##./...##.####/..######+#/.######+##/.########./..#####...',
 pen:'..######../.#++++++#./.##....##./.########./.#+####.#./.#+###.##./.#+##.###./.#+######./.########./..######..',
 tet:'++####..../.+##....../..##....../..##....../...##...../...##...../....##..../....##.##./.....#.##./.......#..',
 grit:'........../.#+#+#+##./.#+#+#+##./.#+#+#+###/.#########/.######+##/.########./..#######./..######../..######..',
 over:'....#...../#...#...#./.#..+..#../..#+++#.../..+++++.../###+++###./..+++++.../..#+++#.../.#..+..#../#...#...#.',
 sight:'........../...####.../.##++++##./##++##++##/#++####++#/##++##++##/.##++++##./...####.../........../..........',
 crit:'...####.../.##....##./.#......#./#...##...#/#..#++#..#/#..#++#..#/#...##...#/.#......#./.##....##./...####...',
 open:'....###.../....#+#.../....###.../....###.../....###.../....###.../.....#..../........../....###.../....###...',
 psn:'...####.../...+++#.../....##..../...####.../..#++###../.#+######./.##.##.##./.###..###./.##.##.##./..######..',
 feet:'..##....../..#++...../..####..../..#+###.../.###+####./.#######+#/.#########/++++++++++/........../..........',
 tempo:'....##..../...####.../.########./.#++++++#./##+++#++##/##+++#++##/##+++##+##/.#++++++#./.########./..######..',
 back:'.########./##########/##+#++#+##/##########/##+++++###/.########./...##...../..##....../.##......./..........',
 claw:'#...#...#./#+..#+..#+/.#..##..##/.##.+#..+#/..#..#...#/..##.##..#/...#..#..#/...+..+..+/........../..........',
 finds:'....##..../.########./##++++++##/........../.########./.#+#+#+##./.#+#+#+##./.#+#+#+##./.#+#+#+##./..######..',
 coins:'...####.../..#++++#../.#+####+#./.#+#++#+#./.#+#+##+#./.#+####+#./..#++++#../...####.../.########./..######..',
 gear:'...#..#.../..##..##../.########./#+######+#/#.#+####.#/..#+####../..#+####../..#+####../..#+####../..######..',
 study:'........../.####.###./#++++#+++#/#+##+#+#+#/#++++#+++#/#+##+#+#+#/#++++#+++#/#########./.####.###./..........',
 pantry:'....##..../..#....#../..#....#../.########./.#++++++#./.########./.##+++###./.##+++###./.########./..######..',
 plate:'..##..##../.########./##+####+##/#.#+##+#.#/..######../..#+##+#../..######../..#+##+#../..######../..##..##..',
 spikes:'....+...../.#..#..#../..#####.../..#++##..+/+##+####.#/..######../..#####.../.#..#..#../....+...../..........',
 shield:'##########/#++++++++#/#+######+#/#+######+#/#+######+#/.#+####+#./.#+####+#./..#+##+#../...#++#.../....##....',
 elem:'....+...../....#...../..#####.../.##+####../##+######./#+########/....#...../....#...../....#.#.../.....#....',
 bulk:'........../......##../.....####./..#######./.##+#####./##+######./#+######../########../.#####..../..........',
 rest:'........../#........./#........./#++......./#+++######/##########/##########/#........#/#........#/..........',
 eat:'........../...####.../.##++####./##+#####+#/.........#/#+#+#+#+#./##########/........../##########/.########.',
 weight:'........../.##....##./.##....##./###....###/#+######+#/#+######+#/###....###/.##....##./.##....##./..........',
 tricks:'....#...../....#...../...+++..../####+#####/.##+++##../..#####.../..#####.../.###.###../.##...##../.#.....#..'};
const wbThIcon=(th:string)=>{const S=WB_TH[th].split('/'),at=(x:number,y:number)=>(S[y]||'')[x]||'.',R:string[]=[];
 for(let y=-1;y<=10;y++){let q='';for(let x=-1;x<=10;x++){const c=at(x,y);q+=c==='#'?'m':c==='+'?'l':[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)!=='.')?'o':'.'}R.push(q)}return R};
function wbDisc(r:any,cx:number,cy:number,R:number,c:string){for(let y=-R;y<=R;y++){const w=Math.floor(Math.sqrt(R*R+R*.8-y*y));r(cx-w,cy+y,w*2+1,1,c)}}
/* felt coaster in the middle of a ring of talents */
/* th = theme of the ring (its mastery), on = an effect is chosen: a filled, golden-edged coaster */
function wbCoaster(c:string,R:number,th='',on=false){const[d,b,l,ll]=wbTones(c);return wbDraw(`co|${c}|${R}|${th}|${+on}`,R*2+3,R*2+3,(r)=>{const m=R;
 wbDisc(r,m+1,m+1,R,'rgba(16,10,20,.45)');wbDisc(r,m,m,R,'#1b1b22');wbDisc(r,m,m,R-1,d);if(on){wbDisc(r,m,m,R-1,'#faea9c');wbDisc(r,m,m,R-2,d)}else wbDisc(r,m,m,R-2,'#2a1d14');
 if(R>10)for(let k=0;k<32;k+=2){const a=k*Math.PI/16;r(Math.round(m+(R-4)*Math.cos(a)),Math.round(m+(R-4)*Math.sin(a)),1,1,d)} /* stitches */
 const z=R>=17?2:1,o=m-6*z+(z===1?0:1);(th?wbThIcon(th):WB_IC[wbIcOf(c)]).forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.')r(o+x*z,o+y*z,z,z,ch==='o'?'#1b1b22':ch==='l'?(on?ll:th?l:b):on?l:th?b:d)}))})}

/* the pins. on = learned, can = can be learned now */
const WB_SZ:Dict<number>={small:9,notable:17,key:21,portal:17,socket:19,skill:21,special:21};
function wbPin(k:string,c:string,on:boolean,can:boolean){const S=WB_SZ[k]||9,m=(S-1)/2,[d,b,l,ll]=wbTones(c),K='#1b1b22',W='#fbf7ee',A=g0L(b)[0]>78?K:W; /* A: the sign on a learned pin, dark on light pins */
 return wbDraw(`pin|${k}|${c}|${+on}|${+can}`,S+1,S+1,(r,x)=>{
  const oct=(R:number,col:string,ox=0)=>{const cut=Math.round(R*.58);for(let y=-R;y<=R;y++){const w=R-Math.max(0,Math.abs(y)-(R-cut));r(m-w+ox,m+y+ox,w*2+1,1,col)}};
  const dia=(R:number,col:string,ox=0)=>{for(let y=-R;y<=R;y++){const w=R-Math.abs(y);r(m-w+ox,m+y+ox,w*2+1,1,col)}};
  const art=(rows:string[],col:string)=>{const w=rows[0].length,h=rows.length;rows.forEach((q,j)=>[...q].forEach((ch,i)=>{if(ch==='#')r(m-(w-1)/2+i,m-(h-1)/2+j,1,1,col)}))};
  if(k==='small'){
   if(on){wbDisc(r,m+1,m+1,4,'rgba(16,10,20,.5)');wbDisc(r,m,m,4,K);wbDisc(r,m,m,3,d);wbDisc(r,m-0,m,2,b);r(m-2,m-2,3,2,l);r(m-2,m-2,1,1,W);r(m-1,m-1,2,1,ll)} /* a glossy pin head */
   else{wbDisc(r,m,m,4,K);wbDisc(r,m,m,3,can?b:d);wbDisc(r,m,m,2,'#2a1d14');r(m,m,1,1,can?l:d)}} /* an empty eyelet */
  else if(k==='notable'){ /* bottle cap with a crimped edge */
   if(on)wbDisc(r,m+1,m+1,7,'rgba(16,10,20,.5)');
   for(let i=0;i<16;i++){const a=i*Math.PI/8;r(Math.round(m+7.2*Math.cos(a))-1,Math.round(m+7.2*Math.sin(a))-1,3,3,K)}
   for(let i=0;i<16;i++){const a=i*Math.PI/8;r(Math.round(m+7.2*Math.cos(a)),Math.round(m+7.2*Math.sin(a)),1,1,on?l:can?b:d)}
   wbDisc(r,m,m,7,K);wbDisc(r,m,m,6,on?l:d);wbDisc(r,m,m,5,on?b:'#2a1d14');if(on){r(m-3,m-5,4,1,l);r(m-5,m-3,1,3,l)}
   art(['...#...','...#...','#######','.#####.','..###..','.##.##.','.#...#.'],on?A:b)}
  else if(k==='key'||k==='special'){ /* road sign */
   if(on)oct(9,'rgba(16,10,20,.5)',1);oct(10,K);oct(9,on?W:b);oct(8,on?W:can?l:b);oct(7,on?b:'#2a1d14');if(on){r(m-3,m-7,7,1,l);r(m-7,m-3,1,7,l)}
   art(k==='key'?['..###..','.#####.','.##.##.','.#####.','..###..','...#...','...##..','...#...','...##..']:['.###.','.###.','.###.','.###.','.###.','..#..','.....','.###.','.###.'],on?(k==='key'?A:K):l)}
  else if(k==='skill'){ /* warning sign with a bolt */
   if(on)dia(9,'rgba(16,10,20,.5)',1);dia(10,K);dia(9,on?W:b);dia(7,on?b:'#2a1d14');art(['...##','..##.','.##..','####.','..##.','.##..','##...'],on?A:l)}
  else{ /* portal: a drain that swirls */
   for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){const dx=xx-m,dy=y-m,R=Math.hypot(dx,dy);if(R>8.3)continue;
    if(R>7.1){r(xx,y,1,1,K);continue}if(R>5.9){r(xx,y,1,1,on?l:b);continue}
    const t=((Math.atan2(dy,dx)/Math.PI*2+R*.62)%2+2)%2;r(xx,y,1,1,R<1.2?W:t<1?(on?b:d):(on?ll:'#2a1d14'))}}})}

/* a slot: an empty button badge backing (round) or the corners of a postcard; filled: the badge or postcard itself */
function wbSlot(big:boolean,J:any,on:boolean,can:boolean){const c=J?wjCol(J):big?'#e8c088':'#9fd6ef',card=J?J.k==='c':big,[d,b,l,ll]=wbTones(c),K='#1b1b22';
 return wbDraw(`slot|${+big}|${J?J.k+(J.u||''):''}|${c}|${+on}|${+can}`,20,20,(r)=>{const m=9,e=on||can?b:d;
  if(!J){if(big){r(0,3,19,13,K);r(1,4,17,11,'#2a1d14');for(const[x,y]of[[1,4],[14,4],[1,14],[14,14]])r(x,y,4,1,e);for(const[x,y]of[[1,4],[17,4],[1,11],[17,11]])r(x,y,1,4,e);r(9,7,1,5,e);r(7,9,5,1,e)}
   else{wbDisc(r,m,m,8,K);wbDisc(r,m,m,7,e);wbDisc(r,m,m,5,'#2a1d14');r(9,7,1,5,e);r(7,9,5,1,e)}return}
  if(card){if(on)r(1,4,19,13,'rgba(16,10,20,.5)');r(0,3,19,13,K);r(1,4,17,11,on?'#f4efe6':'#a99b8b');r(2,5,9,9,d);r(2,10,9,4,b);r(4,7,3,3,l);r(13,5,4,4,on?'#c8323b':'#5c1a24');r(13,11,4,1,'#7d7267');r(13,13,3,1,'#7d7267');return}
  if(on)wbDisc(r,m+1,m+1,8,'rgba(16,10,20,.5)');wbDisc(r,m,m,8,K);wbDisc(r,m,m,7,on?l:d);wbDisc(r,m,m,6,on?b:'#2a1d14');const q=on?K:b;
  if(J.k==='u'){r(8,4,3,11,q);r(4,8,11,3,q);r(6,6,7,7,q);r(8,8,3,3,on?ll:d)}else{r(6,7,2,2,q);r(11,7,2,2,q);r(6,11,7,1,q);r(5,10,1,1,q);r(13,10,1,1,q)}
  if(on)r(4,4,3,1,ll)})}

/* the board itself: cork with flecks, each direction tinted, thin chalk lines between them, a wooden frame at the edge */
function wbBoard(key:string,secs:WbSec[],RS:number){const S=WB_HALF*2/WB_BG,H=S/2;return wbDraw('board|'+key,S,S,(_,x)=>{
 const im=x.createImageData(S,S),D=im.data,rgb=(h:string)=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
 let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
 const base=rgb('#3e2a1f'),fl=[rgb('#4c3426'),rgb('#33221a'),rgb('#5e3f28')],T=secs.map(s=>{const q=rgb(wbTones(s.c)[0]),l=q[0]*.3+q[1]*.59+q[2]*.11;return q.map(v=>v*58/l)}) /* every tint equally dark, so learned yarn and pins stand out */;
 const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const N1=new Uint8Array(S*S);for(let i=0;i<S*S*.045;i++){const px=rnd()*S|0,py=rnd()*S|0,v=1+(rnd()*2.25|0),len=1+(rnd()*3|0);for(let k=0;k<len&&px+k<S;k++)N1[py*S+px+k]=v}
 for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){const dx=xx-H+.5,dy=y-H+.5,R=Math.hypot(dx,dy)*WB_BG/RS,o=(y*S+xx)*4,v=N1[y*S+xx];let c=v?fl[v-1]:base;
  let si=0,best=1e9,edge=1e9;const a=Math.atan2(dy,dx)*180/Math.PI;for(let i=0;i<secs.length;i++){let q=Math.abs(((a-secs[i].a)%360+540)%360-180);if(q<best){best=q;si=i}}
  edge=(secs[si].half-best)*Math.PI/180*R*RS/WB_BG;
  /* tint in steps, edges of the steps dithered */
  const f=R>1.02?0:Math.min(1,Math.max(0,(R-.1)/.5)),st4=Math.floor(f*4+(B[(y&3)*4+(xx&3)]+.5)/16)/4,t=.5*Math.min(1,st4);
  c=[c[0]+(T[si][0]-c[0])*t,c[1]+(T[si][1]-c[1])*t,c[2]+(T[si][2]-c[2])*t];
  if(edge<.6&&R>.12&&R<1&&(Math.hypot(dx,dy)|0)%5<3)c=rgb('#7d7267').map((q,i)=>q*.6+c[i]*.4);
  D[o]=c[0];D[o+1]=c[1];D[o+2]=c[2];D[o+3]=255}
 x.putImageData(im,0,0);
 /* frame */
 const W=9,rr=(a:number,b:number,w:number,h:number,c:string)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
 for(const[a,b,w,h]of[[0,0,S,W],[0,S-W,S,W],[0,0,W,S],[S-W,0,W,S]])rr(a,b,w,h,'#5e3f28');
 for(let i=0;i<S;i+=1){if(i%37<22){rr(i,3,1,1,'#3e2a1f');rr(3,i,1,1,'#3e2a1f')}if((i+13)%41<19){rr(i,S-4,1,1,'#3e2a1f');rr(S-4,i,1,1,'#3e2a1f')}}
 rr(0,0,S,1,'#1b1b22');rr(0,0,1,S,'#1b1b22');rr(0,S-1,S,1,'#1b1b22');rr(S-1,0,1,S,'#1b1b22');rr(1,1,S-2,1,'#8a6142');rr(1,1,1,S-2,'#8a6142');
 rr(W-1,W-1,S-2*W+2,1,'#1b1b22');rr(W-1,W-1,1,S-2*W+2,'#1b1b22');rr(W-1,S-W,S-2*W+2,1,'#1b1b22');rr(S-W,W-1,1,S-2*W+2,'#1b1b22');
 x.fillStyle='rgba(16,10,20,.4)';x.fillRect(W,W,S-2*W,4);x.fillRect(W,W+4,3,S-2*W-4)})}

/* a torn paper strip w x h pixels with a stripe in the direction's colour and tape on top */
function wbPaper(w:number,h:number,c:string,tape:boolean){return wbDraw(`pa|${w}|${h}|${c}|${+tape}`,w+1,h+4,(r)=>{let s=w*7+h;const q=()=>{s=(s*75+74)%65537;return s%(tape?3:9)===0?1:0},b=wbTones(c)[1];
 for(let x=0;x<w;x++){const t=3+q(),e=3+h-q();r(x+1,t+1,1,e-t,'rgba(16,10,20,.45)')}s=w*7+h;
 for(let x=0;x<w;x++){const t=3+q(),e=3+h-q();r(x,t,1,e-t,x===0||x===w-1?'#d8ccbf':'#f4efe6');r(x,t,1,1,'#fbf7ee');r(x,e-1,1,1,'#a99b8b')}
 r(2,h,w-4,1,b);
 if(tape){const tx=(w>>1)-5;r(tx,0,10,5,'rgba(232,192,136,.85)');r(tx,0,1,5,'rgba(251,247,238,.6)');r(tx+9,0,1,5,'rgba(160,112,58,.6)')}})}
/* a label: paper strip with text; fs = letter size in web units, px = size of one paper pixel */
function wbLabel(x:number,y:number,n:string,c:string,fs:number,px:number,tilt:number,tape:boolean){const w=Math.round((n.length*fs*(tape?.56:.6)+fs*1.1)/px),h=Math.round(fs*1.5/px);
 return `<g transform="translate(${Math.round(x)} ${Math.round(y)}) rotate(${tilt})" pointer-events="none"><image href="${wbPaper(w,h,c,tape)}" x="${-w*px/2}" y="${-(h/2+3)*px}" width="${(w+1)*px}" height="${(h+4)*px}"/><text class="${tape?'wbt':'wbs'}" text-anchor="middle" y="${Math.round(fs*.3)}" font-size="${fs}">${esc(n)}</text></g>`}

/* the hero on an instant photo in the middle of the board: the head of the big hero sprite with the gear worn now (1 pixel = 1 web unit) */
function wbPhoto(){const h=heroImg();return wbDraw('me|'+h.name,68,82,(r,x)=>{r(3,7,64,74,'rgba(16,10,20,.5)');r(0,4,64,74,'#1b1b22');r(2,6,60,70,'#fbf7ee');r(2,74,60,2,'#d8ccbf');r(6,10,52,52,'#1b1b22');r(8,12,48,48,'#6fa0f0');r(8,48,48,12,'#5a8a44');
 const s=sprCanvas(h.name,h.ov);let top=0;const d=s.getContext('2d')!.getImageData(0,0,s.width,s.height).data;for(let i=3;i<d.length;i+=4)if(d[i]){top=(i>>2)/s.width|0;break}
 x.drawImage(s,(s.width>>1)-24,Math.max(0,top-3),48,48,8,12,48,48);wbDisc(r,32,5,5,'#1b1b22');wbDisc(r,32,5,4,'#97242c');wbDisc(r,31,4,3,WB_YARN);r(29,2,2,2,'#f6a5a8')})}

/* the whole picture; o: nodes, links ([a,b,arc radius]), rings, sectors, learned / can be learned / on the chosen path / selected */
function webBoard(o:{key:string,cls?:boolean,label:string,act:string,nodes:WbNode[],links:any[],rings:any[],secs:WbSec[],RS:number,at:(id:string)=>WbNode,on:(id:string)=>boolean,can:(id:string)=>boolean,path:Set<string>,sel:any,tags:string,labels:string,flash?:string[]}){const v=ui.vb;
 const L={off:'',half:'',on:'',path:''};
 for(const[a,b,arc]of o.links){const A=o.at(a),B=o.at(b),x=o.on(a),y=o.on(b),k=x&&y?'on':(o.path.has(a)||x)&&(o.path.has(b)||y)&&(o.path.has(a)||o.path.has(b))?'path':x||y?'half':'off',R=Math.round(arc||0);L[k]+=`M${A.x} ${A.y}`+(R?`A${R} ${R} 0 0 1 ${B.x} ${B.y}`:`L${B.x} ${B.y}`)}
 const p=(d:string,c:string,w:number,x='')=>d?`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`:'';
 /* bare board: pencil lines; next step: a light thread; chosen path: gold dashes; learned: thick red yarn with a twist */
 const lines=p(L.off,'#1b1b22',7,'stroke-opacity=".35"')+p(L.off,'#7d7267',3)+p(L.half,'#1b1b22',8,'stroke-opacity=".5"')+p(L.half,'#cc9450',4)+p(L.path,'#1b1b22',10,'stroke-opacity=".7"')+p(L.path,'#faea9c',5,'stroke-dasharray="9 9"')
  +p(L.on,'#101014',13,'stroke-opacity=".55" transform="translate(3 4)"')+p(L.on,'#5c1a24',11)+p(L.on,WB_YARN,8)+p(L.on,'#f6a5a8',2.5,'stroke-dasharray="5 9"');
 const rings=o.rings.map(w=>{const R=w.r<48?8:w.r<65?12:18,s=(R*2+3)*WB_PX,h=(R+.5)*WB_PX;const M=!o.cls&&MAST[w.m],pk=M&&mastPick(M),im=`<image href="${wbCoaster(w.c,R,M?M.th:w.th||'',!!pk)}" x="${Math.round(w.x-h)}" y="${Math.round(w.y-h)}" width="${s}" height="${s}"/>`;
  if(!M)return im;const cir=(q:number,c:string,sw:number,x='')=>`<circle cx="${M.x}" cy="${M.y}" r="${R*WB_PX+q}" fill="none" stroke="${c}" stroke-width="${sw}" ${x}/>`;
  return `<g class="node mast" data-a="${o.act}" data-v="${M.id}">${im}${!pk&&mastOpen(M)&&stats().pts>0?cir(3,'#faea9c',4,'class="pulse"'):''}${o.sel===M.id?cir(4,'#1b1b22',8)+cir(4,'#faea9c',4):''}</g>`}).join('');
 const nodes=o.nodes.map(n=>{const X=n.x,Y=n.y,me=o.on(n.id),can=o.can(n.id),S=WB_SZ[n.k]||9,h=S*WB_PX/2,s=(S+1)*WB_PX,fi=o.flash?o.flash.indexOf(n.id):-1;
  const box=(g:number,c:string,w:number,x='')=>`<rect x="${X-h-g}" y="${Y-h-g}" width="${(h+g)*2}" height="${(h+g)*2}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
  const body=n.k==='start'?`<image href="${wbPhoto()}" x="${X-32}" y="${Y-42}" width="68" height="82" transform="rotate(-3 ${X} ${Y})"/>`:`<image ${n.k==='portal'?`class="portalfx" style="transform-origin:${X}px ${Y}px"`:''} href="${n.k==='socket'?wbSlot(!!N[n.id].sz,wjIn(n.id),me,can):wbPin(n.k,n.c,me,can)}" x="${X-h}" y="${Y-h}" width="${s}" height="${s}"/>`;
  return `<g class="node" data-a="${o.act}" data-v="${n.id}"><circle cx="${X}" cy="${Y}" r="${h+8}" fill="transparent"/>${can?`<circle class="pulse" cx="${X}" cy="${Y}" r="${h+5}" fill="none" stroke="#faea9c" stroke-width="4"/>`:''}${body}${o.sel===n.id&&n.k==='socket'&&(wjIn(n.id)||{}).k==='u'?`<circle cx="${X}" cy="${Y}" r="${BADGE_R*U}" fill="#faea9c" fill-opacity=".07" stroke="#faea9c" stroke-width="4" stroke-dasharray="14 12" pointer-events="none"/>`:''}${o.sel===n.id?box(6,'#1b1b22',8)+box(6,'#faea9c',4):''}${fi>=0?`<circle class="tflash${n.k==='key'?' big':''}" cx="${X}" cy="${Y}" r="${h}" fill="none" stroke="${n.k==='key'?'#fff':n.c}" stroke-width="4" style="animation-delay:${fi*70}ms;transform-origin:${X}px ${Y}px"/>`:''}</g>`}).join('');
 const tags=o.secs.map((q,i)=>{const r=o.RS*(o.cls?1.1:1.01),a=q.a*Math.PI/180,fs=o.cls?56:72,mx=(o.cls?1573:1890)-(q.n.length*.56+1.1)*fs/2;return wbLabel(clamp(r*Math.cos(a),-mx,mx),r*Math.sin(a),q.n,q.c,fs,WB_BG,[-2,1.5,-1,2,-1.5,1][i%6],true)}).join('');
 return `<svg class="tree wboard" viewBox="${v.x} ${v.y} ${v.w} ${v.w}" role="group" aria-label="${o.label}"><image href="${wbBoard(o.key,o.secs,o.RS)}" x="${-WB_HALF}" y="${-WB_HALF}" width="${WB_HALF*2}" height="${WB_HALF*2}"/>${rings}${lines}${tags}${o.tags}${nodes}${o.labels}</svg>`}

/* the small label of each direction near the middle: the free spot in its sector closest to the old place (fewest pins and links under it) */
const wbFs=(n:string)=>n.length>9?19:22; /* long names a little smaller, so they fit between the pins */
let wbSpots:{x:number,y:number}[]|null=null;
function wbSpot(i:number){if(!wbSpots){const pts=(Object.values(N) as WbNode[]).filter(n=>n.k!=='mastery'&&Math.hypot(n.x,n.y)<10*U).map(n=>[n.x,n.y,1,n.k==='small'?14:26]);
  for(const[a,b,z]of E){if(z<0)continue;const A=N[a],B=N[b];if(Math.hypot(A.x,A.y)<10*U)for(let t=.2;t<.9;t+=.2)pts.push([A.x+(B.x-A.x)*t,A.y+(B.y-A.y)*t,.15,2])}
  wbSpots=BR.map((b,j)=>{const w=(b.n.length*wbFs(b.n)*.6+wbFs(b.n)*1.1)/2,h=wbFs(b.n)*.7;let best={x:0,y:0},bc=1e9;
   for(let r=3.4;r<=8;r+=.1)for(let o=-24;o<=24;o+=1){const p=P(r,-90+j*60+o);let c=Math.abs(r-LABR)*.12+Math.abs(o)*.012+(Math.abs(p.x)+w>285?.6:0); /* stay inside the first view on phones */
    for(const[x,y,k,m]of pts)if(Math.abs(x-p.x)<w+m&&Math.abs(y-p.y)<h+m*.68){c+=k;if(c>=bc)break}if(c<bc){bc=c;best=p}}return best})}
 return wbSpots[i]}
function treeSvgW(S:any){const fl_=Date.now()-(ui.flashT||0)<1500?ui.flash||[]:[];
 return webBoard({key:'web',label:'Talent web',act:'sel',nodes:(Object.values(N) as WbNode[]).filter(n=>n.k!=='mastery'),links:E.filter(x=>x[2]>=0),rings:RINGS,RS:WEB_R*U,at:id=>N[id],on:id=>!!st.tree[id],can:id=>canAlloc(id,S),path:ui.path,sel:ui.sel,flash:fl_,
  secs:BR.map((b,i)=>({a:-90+i*60,half:30,c:b.c,n:b.n})),
  labels:'',tags:BR.map((b,i)=>{const p=wbSpot(i);return wbLabel(p.x,p.y,b.n,b.c,wbFs(b.n),WB_PX,i%2?2:-2,false)}).join('')})}
function cTreeSvgW(){const T=clsTree(st.cls);
 return webBoard({key:'cls|'+st.cls,cls:true,label:'Class tree',act:'csel',nodes:Object.values(T.N) as WbNode[],links:T.E,rings:T.rings,RS:23*CU,at:id=>T.N[id],on:id=>id==='R'||!!st.ctree[id],can:id=>cCanAlloc(id),path:new Set(ui.cpath||[]),sel:ui.csel,
  secs:T.secs.map((q:any)=>({a:q.a,half:60,c:q.c,n:q.n})),
  tags:wbLabel(0,62,clsName(st.cls),clsCol(st.cls),24,WB_PX,1,false),
  labels:(Object.values(T.N) as any[]).filter(n=>n.k!=='small'&&n.k!=='notable'&&n.k!=='start').map(n=>`<text class="wbn" x="${n.x}" y="${n.y+(n.y<0?-44:58)}" text-anchor="middle" fill="${palSnap(n.c)}" font-size="26">${esc(n.n)}</text>`).join('')})}
