/* Where the names on the maps stand (23.12.2026). Every area has a level, a name and a progress line. They used to stand at fixed places
   (level above the circle, name and progress below), so on full maps they ran into each other, under other circles or off the edge.
   Now each area tries a few places (below, above, beside, long names on two lines, a little to the left or right) and the set with the
   least overlap wins. The usual place costs nothing, so labels with enough room stay where they always were.
   Widths are added up letter by letter (an average let names with many wide letters run into their neighbour), and the progress line always counts with its longest text, so nothing moves while you fight. */
type LabBox=[number,number,number,number]; /* left, top, right, bottom */
type LabLine={k:'lv'|'n'|'p',x:number,y:number,an:string,t:string};
type LabSpot={c:number,L:LabLine[],B:LabBox[]};
const MAP_W=640,MAP_H=440,LAB_FS={lv:12,n:16,p:13},LAB_CH=.63, /* letter width in Rubik 600, per font size: LAB_CW, else LAB_CH */
 LAB_LONG={lv:'Lv 000–000',p:'Cleared · ★10'};
/* letters by width in hundredths of the font size, measured in the browser */
const LAB_CW:Dict<number>={};([[22,' '],[26,'’‘'],[28,'il,:.!'],[30,'jI'],[34,'·()'],[44,'frt'],[49,'1-'],[54,'sz/'],[57,'acevykx7?–'],[60,'oL'],[73,'&U'],[70,'AOQDGNBCRVX'],[74,'H'],[83,'MWw'],[91,'m'],[104,'★']] as [number,string][])
 .forEach(([w,t])=>{for(const c of t)LAB_CW[c]=w/100});
const labW=(t:string)=>{let w=0;for(const c of t)w+=LAB_CW[c]??LAB_CH;return w};
const labBox=(x:number,y:number,t:string,fs:number,an='middle'):LabBox=>{const w=labW(t)*fs,l=an==='middle'?x-w/2:an==='end'?x-w:x;return [l,y-fs*.92,l+w,y+fs*.26]};
const labHit=(a:LabBox,b:LabBox)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
/* a long name on two lines: after a colon, else at the space that makes the lines most equal */
function labSplit(n:string):string[]|null{const c=n.indexOf(': ');if(c>0)return [n.slice(0,c+1),n.slice(c+2)];
 let best:string[]|null=null,m=1e9;for(let i=n.indexOf(' ');i>0;i=n.indexOf(' ',i+1)){const w=Math.max(i,n.length-i-1);if(w<m){m=w;best=[n.slice(0,i),n.slice(i+1)]}}return best}
/* all places for one area, with what each costs before any overlap */
function labSpots(x:number,y:number,name:string,hasLv:boolean):LabSpot[]{const out:LabSpot[]=[],two=name.length>11?labSplit(name):null;
 const add=(c:number,rows:[LabLine['k'],number,number,string,string][])=>{const L=rows.filter(r=>hasLv||r[0]!=='lv').map(([k,lx,ly,an,t])=>({k,x:lx,y:ly,an,t}));
  out.push({c,L,B:L.map(l=>labBox(l.x,l.y,l.k==='n'?l.t:LAB_LONG[l.k],LAB_FS[l.k],l.an))})};
 for(const nm of two?[[name],two]:[[name]]){const w=nm.length>1?60:0,h=(nm.length-1)*16;
  for(const d of [0,-12,12,-24,24,-34,34]){const c=w+Math.abs(d)*3,N=(y0:number)=>nm.map((t,i)=>['n',x+d,y0+i*16,'middle',t] as [LabLine['k'],number,number,string,string]);
   add(c,[['lv',x,y-30,'middle',''],...N(y+48),['p',x+d,y+64+h,'middle','']]);
   add(c+70,[['p',x+d,y-32,'middle',''],['lv',x+d,y-46,'middle',''],...N(y+48)]);
   add(c+90,[['lv',x+d,y+42,'middle',''],['p',x+d,y+56,'middle',''],...N(y-36-h)]);
   add(c+90,[['lv',x,y+42,'middle',''],...N(y-49-h),['p',x+d,y-34,'middle','']])}
  for(const [an,s] of [['start',1],['end',-1]] as [string,number][])for(const d of [0,-10,10])
   add(w+110+Math.abs(d)*3,[['lv',x+s*34,y-11-h/2+d,an,''],...nm.map((t,i)=>['n',x+s*34,y+5-h/2+i*16+d,an,t] as [LabLine['k'],number,number,string,string]),['p',x+s*34,y+20+h/2+d,an,'']])}
 return out}
/* what the labels have to keep clear of: circles, texts and people already drawn on this map, read from its markup */
function labFixed(svg:string,life:string):LabBox[]{const O:LabBox[]=[],at=(s:string,k:string)=>+((s.match(new RegExp(' '+k+'="([-\\d.]+)"'))||[])[1]||0);
 for(const m of svg.matchAll(/<circle[^>]*>/g)){const s=m[0],r=at(s,'r');if(r>=18&&!s.includes('transparent'))O.push([at(s,'cx')-r,at(s,'cy')-r,at(s,'cx')+r,at(s,'cy')+r])}
 for(const m of svg.matchAll(/<text([^>]*)>([^<]*)</g)){const an=(m[1].match(/text-anchor="(\w+)"/)||[])[1]||'start';O.push(labBox(at(m[1],'x'),at(m[1],'y'),m[2],at(m[1],'font-size')||12,an))}
 for(const m of life.matchAll(/class="ml-fig[^>]*style="left:([\d.]+)%;top:([\d.]+)%;width:([\d.]+)%;height:([\d.]+)%/g)){const l=+m[1]*6.4,t=+m[2]*4.4;O.push([l+4,t+2,l+ +m[3]*6.4-4,t+ +m[4]*4.4])}
 return O}
const LAB_MEMO:Dict<LabLine[][]>={};
/* A: areas on this map (centre, name, whether a level is shown), O: labFixed plus extra boxes. Returns the lines for each area */
function mapLabels(A:{x:number,y:number,n:string,lv:boolean}[],O:LabBox[]):LabLine[][]{const key=JSON.stringify([A,O]);if(LAB_MEMO[key])return LAB_MEMO[key];
 const all=O.concat(A.map(a=>[a.x-28,a.y-28,a.x+28,a.y+28] as LabBox));
 const spots=A.map(a=>labSpots(a.x,a.y,a.n,a.lv).map(s=>{let c=s.c;for(const b of s.B){
   c+=300*(Math.max(0,4-b[0])+Math.max(0,b[2]-MAP_W+4)+Math.max(0,2-b[1])+Math.max(0,b[3]-MAP_H+2));for(const o of all)c+=2*labHit(b,o)}return {...s,c}}).sort((p,q)=>p.c-q.c).slice(0,40));
 const pair=(p:LabSpot,q:LabSpot)=>{let c=0;for(const a of p.B)for(const b of q.B)c+=labHit(a,b);return c*3};
 /* walk from several starts (the first is the cheapest place for everyone) and keep the best set; no real dice, so a map always looks the same */
 const memo:Dict<number>={},pc=(i:number,a:number,j:number,b:number)=>{if(i>j)return pc(j,b,i,a);const k=((i*64+a)*64+j)*64+b;return memo[k]??=pair(spots[i][a],spots[j][b])};
 let pick:number[]=[],low=1e9,r=7;
 for(let start=0;start<12;start++){const P=spots.map(s=>start?(r=(r*1103515245+12345)%2147483648)%Math.min(12,s.length):0);
  for(let round=0,moved=true;moved&&round<8;round++){moved=false;
   for(let i=0;i<A.length;i++){let best=P[i],bc=1e9;for(let a=0;a<spots[i].length;a++){let c=spots[i][a].c;if(c>=bc)break;for(let j=0;j<A.length&&c<bc;j++)if(j!==i)c+=pc(i,a,j,P[j]);if(c<bc){bc=c;best=a}}
    if(best!==P[i]){P[i]=best;moved=true}}}
  let sum=0;for(let i=0;i<A.length;i++){sum+=spots[i][P[i]].c;for(let j=0;j<i;j++)sum+=pc(i,P[i],j,P[j])}
  if(sum<low){low=sum;pick=P}}
 const K=Object.keys(LAB_MEMO);if(K.length>30)delete LAB_MEMO[K[0]];
 return LAB_MEMO[key]=pick.map((a,i)=>spots[i][a].L)}
/* labels beside a circle: one see-through box over the lines, so a tap between two lines still hits the area */
function labTap(L:LabLine[]):string{if(L[0].an==='middle')return '';const B=L.map(l=>labBox(l.x,l.y,l.k==='n'?l.t:LAB_LONG[l.k],LAB_FS[l.k],l.an)),
 x=Math.min(...B.map(b=>b[0])),y=Math.min(...B.map(b=>b[1])),r=Math.max(...B.map(b=>b[2])),b=Math.max(...B.map(b=>b[3]));
 return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(r-x).toFixed(1)}" height="${(b-y).toFixed(1)}" fill="transparent"/>`}
/* the unit shops on the block's ground floor (awning and window) */
const mapShopBoxes=(Z:string):LabBox[]=>Z==='block'?[0,1,2].map(i=>[108+i*146,331,236+i*146,380] as LabBox):[];
const mapTitle=(Z:string)=>REGIONS[Z]?`Map of ${REGIONS[Z].n}`:({square:'Map of the market square',street:'Map of the street',trades:'Map of the trade grounds',tfar:'Map of the far grounds'} as Dict<string>)[Z]||'Map of the block around Kumpfmühler Base';
