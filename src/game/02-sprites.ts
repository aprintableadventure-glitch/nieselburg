/* ---------- pixel sprites ---------- */
const PAL={k:'#1b1b22',w:'#f4efe6',s:'#e8b48c',h:'#6b3f22',r:'#c8323b',g:'#5aa845',y:'#f2c14e',b:'#3b6fd1',a:'#8a8f9c',A:'#5a5f6b',n:'#8c5a34',e:'#e9e3c8',t:'#5b3d22',o:'#d9a24b'};
const SPR=withX<{dale?:any;sharon?:any;crop_tomato?:any;crop_wheat?:any;crop_mush?:any;crop_coffee?:any;crop_marrow?:any;crop_rose?:any;crop_basil?:any;crop_rosemary?:any;crop_chilli?:any;wiki?:any}>()({
hero:["....kkkk....","...khhhhk...","...khsshk...","...kskksk...","...kssssk...","..knnnnnnk.n",".ksknnnnkskn","..knnyynnk..","..kttttttk..","..kttkkttk..","..ksk..ksk..","..kkk..kkk.."],
mouse:["............","............","............","............","............","......kk....","..kkkkaak...",".kaaaaaaakk.","kaaaaaaaaar.",".kakkkkak...","............","............"],
rat:["............","............","............","............","........kk..","...kkkkkaak.","..kaaaaaakak",".kaaaaaaaaar","k.kaaaaaaak.","k..kakkakk..",".k..k..k....","............"],
roomba:["............","............","............","............","...kkkkkk...",".kkaaaaaakk.","kaaaayyaaaak","kaaaaaaaaaak",".kkAAAAAAkk.","...kkkkkk...","............","............"],
hen:["............","....rr......","...kwwk.....","..ykwkwk....","...kwwwk..k.","...kwwwwkkwk","..kwwwwwwwwk","..kwwwwwwwk.","...kwwwwwk..","....kyykk...","....y..y....","...yy..yy..."],
rabbit:["...kk..kk...","...kak.kak..","...kak.kak..","....kaaak...","...karaaak..","...kaaaaak..","..kaaaaaaak.",".kaawaaaaak.",".kaaaaaaaak.","..kaakkaak..","..kk....kk..","............"],
spider:["............","k..........k",".k..kkkk..k.","..kkAAAAkk..","kk.kArrAk.kk","..kAAAAAAk..",".kkAAAAAAkk.","k..kAAAAk..k","..k.kkkk.k..",".k........k.","k..........k","............"],
marten:["............","............","..kk........",".knnk.......","knrnnkkkkk..",".knennnnnnk.","..keennnnnnk","...knnnnnnkk","...kn.kn.knn","...kk.kk..kk","............","............"],
cat:["............",".k...k......",".kk.kk......",".kaaak......","kayayak....k","kaaaaak...ka",".kaaaakkkka.","..kaaaaaaaak","..kaaaaaaak.","..kak.kak...","..kk..kk....","............"],
sword:["......kk",".....kak","....kak.","k..kak..",".kkak...","..yk....",".kyk....","kk......"],
armour:[".kk..kk.","kaakkaak","kaaaaaak",".kaaaak.",".kaaaak.",".kayyak.",".kaaaak.",".kkkkkk."],
ring:["........","..kbbk..",".kykkyk.","kyk..kyk","ky....yk","kyk..kyk",".kykkyk.","..kkkk.."],
bread:["........","........","..kkkk..",".kooook.","koeoeook","kooooook",".kkkkkk.","........"],
coin:["..kkkk..",".kyyyyk.","kyywyyyk","kyyyyyyk","kyyyyyyk","kyyyyyyk",".kyyyyk.","..kkkk.."],
house:["kkkkkkkk","kayaayak","kaaaaaak","kayaayak","kaaaaaak","kayaayak","kaakkaak","kkkkkkkk"],
meat:["........","..kkkk..",".krrrrk.","krrwrrrk","krrrrwrk",".krrrrk.","..kkkk..","........"],
chips:["........",".y.y.y..","kyyyyyk.","kryyyrk.","krrrrrk.","krrrrrk.",".krrrk..","..kkk..."],
kebab:["........","..kkkk..",".kooook.","kgrgrgok","kntntnok",".kooook.","..kkkk..","........"],
meal:["kkkkkkk.","kwwwwwk.","kwbbbwk.","kwwwwwk.","kyyyyyk.","kooooook","kooooook","kkkkkkkk"],
shop:["kkkkkkkk","kyyyyyyk","kkkkkkkk","kwawawak","kawawawk","kwakkawk","kaakkaak","kkkkkkkk"],
jar:["........","..kkkk..",".kwwwwk.",".kyyyyk.","kyyyyyyk","kyyyyyyk","kyyyyyyk",".kkkkkk."],
plate:["........","........","..kyyk..",".kyyyyk.","kyyyyyyk","kwwwwwwk",".kkkkkk.","........"],
rod:["......kk","......k.",".....k..","....k..y","...k...y","..k....y",".k.....k","kk......"],
can:["..kkkk..",".kaaaak.",".kggggk.",".kgyygk.",".kgyygk.",".kggggk.",".kaaaak.","..kkkk.."],
steak:["..kkkk..",".kooook.","koeoeook","kggggggk","knnnnnnk","kyyyyyyk",".kooook.","..kkkk.."],
book:["kkkkkkk.","kbbbbbwk","kbyybbwk","kbbbbbwk","kbyyybwk","kbbbbbwk","kkkkkkwk",".kkkkkkk"],
cap:["........","..kkkk..",".kaaaak.","kaaaaaak","kaaaaaak","kkkkkkkk","...kaaak","...kkkk."],
shield:[".kkkkkk.","kaaaaaak","kaayyaak","kayaayak","kaayyaak","kaaaaaak",".kaaaak.","..kkkk.."],
pants:["kkkkkkkk","kaaaaaak","kaaaaaak","kaakkaak","kaakkaak","kaakkaak","kaakkaak","kkk..kkk"],
boot:["........","..kkk...","..kak...","..kak...","..kaakk.","..kaaaak",".kkkkkkk","........"],
amulet:["..kkkk..",".k....k.","k......k","k......k",".k....k.","..kaak..","..kaak..","...kk..."],
clip:["..kkkk..",".kkyykk.","kwwwwwwk","kwkkkkwk","kwwwwwwk","kwkkkwwk","kwwwwwwk","kkkkkkkk"],
star:["...kk...","...ky...","kkkyykkk",".kyyyyk.","..kyyk..",".kykkyk.",".kk..kk.","........"]});
const SIL={__all:'#3a424c'}; /* silhouette: every pixel one colour */
const sprC={};
/* a sprite that does not exist is drawn as one empty pixel, so a wrong name can never take a whole map down (a unit test checks the names) */
function sprCanvas(name,ov){const m=SPR[name]||['.'],c=document.createElement('canvas');c.width=m[0].length;c.height=m.length;const x=c.getContext('2d');m.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;x.fillStyle=palSnap((ov&&(ov.__all||ov[ch]))||(SPAL[name]&&SPAL[name][ch])||PAL[ch]||'#f0f');x.fillRect(i,j,1,1)}});return c}
function sprUrl(name,ov?){name=stBig(name);const key=name+(ov?JSON.stringify(ov):'');let u=sprC[key];if(!u)u=sprC[key]=sprCanvas(name,ov).toDataURL();return u}
/* animation sheets for the fight stage, made from one sprite: 4 frames side by side. 0-1 idle (breathing, flapping or rolling), 2 wind-up, 3 strike.
   dir = +1 when the figure faces right (the hero), -1 for foes. kind: walk (upper body moves), fly (whole body bobs), roll (jiggles), still */
const ANIM_KIND={pet_phrodo:'fly',pet_glint:'fly',pet_slugsworth:'still',pigeon:'fly',gull:'fly',pidge:'fly',carp:'fly',mergran:'fly',roomba:'roll',alarm:'roll',trolley:'roll',bus:'roll',squadron:'roll',pudding:'roll',kiosk:'still',door:'still',dryer:'still',clothesbin:'still',
 /* 22.12.2026: big bosses that are one solid thing lean as a whole instead of splitting at a waist they do not have */
 showhome:'still',algorithm:'still',sharedfridge:'still',selfgrant:'still',generalmeeting:'still',repaymentplan:'still',houserules:'still',onemorefloor:'still'};
/* the tail in the big sprites, from this column and row on: it flicks up while the body breathes */
const ANIM_TAIL={mouse:[71,60],rat:[73,76],wetrat:[73,76],heaprat:[73,76]};
function sheetUrl(name,ov?,dir=-1){const base=name;name=stBig(name);const key='sh:'+name+(ov?JSON.stringify(ov):'')+dir;if(sprC[key])return sprC[key];const src=sprCanvas(name,ov),w=src.width,h=src.height,c=document.createElement('canvas');c.width=w*4;c.height=h;const x=c.getContext('2d');
 const kind=ANIM_KIND[base]||'walk',low64=kind==='walk'&&name.startsWith('bf_')&&h===96&&SPR[name].slice(0,32).every(q=>/^\.*$/.test(q)),cut=low64?h-11:Math.round(h*.58),[tx,ty]=(low64&&ANIM_TAIL[base])||[w,0],band=(f,y0,y1,dx,dy)=>x.drawImage(src,0,y0,w,y1-y0,f*w+dx,y0+dy,w,y1-y0);
 /* animals and things (64x64, sitting low in the 96 box): cut just above the feet, not at a person's waist; legs first, the body moves over them */
 const critter=(f,top,low)=>{const part=(x0,y0,x1,y1,[dx,dy])=>{if(x1>x0&&y1>y0)x.drawImage(src,x0,y0,x1-x0,y1-y0,f*w+x0+dx,y0+dy,x1-x0,y1-y0)},te=h-5;
  x.save();x.beginPath();x.rect(f*w,0,w,h);x.clip();part(0,cut,tx,h,low);part(tx,te,w,h,low);part(0,0,tx,cut,top);part(tx,0,w,ty,top);part(tx,ty,w,te,f===1?[0,-u]:top);x.restore()};
 const frame=(f,top,low,whole=[0,0])=>{x.save();x.beginPath();x.rect(f*w,0,w,h);x.clip(); /* wide sprites must not reach into the next frame */
  if(low64)critter(f,top,low);else if(kind==='walk'){band(f,0,cut,top[0]+whole[0],top[1]+whole[1]);band(f,cut,h,low[0]+whole[0],low[1]+whole[1])}else band(f,0,h,top[0]+whole[0],top[1]+whole[1]);x.restore()};
 /* G1 (Paket 5): offsets grow with the sprite, so big 64x96 / 128x128 figures move as visibly as the small ones did (u = 1 per 48 px) */
 const u=Math.max(1,Math.round(h/48));
 frame(0,[0,0],[0,0]);
 frame(1,kind==='fly'?[0,-2*u]:kind==='roll'?[u,0]:kind==='still'?[0,0]:[0,u],[0,0]);
 frame(2,[-dir*(kind==='walk'?2:1)*u,0],[0,0],kind==='fly'?[0,-u]:[0,0]);
 frame(3,[dir*(kind==='walk'?3:2)*u,0],[dir*u,0],kind==='fly'?[dir*2*u,u]:[0,0]);
 return sprC[key]=c.toDataURL()}
