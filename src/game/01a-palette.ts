/* ---------- G0 palette (Paket 5): the fixed colour ramps from art/px.py (dark -> light), copied here by art/px.py --ts.
   Every colour the game makes at run time (item tints, shades, the stage, sprite fallbacks) is snapped onto these ramps,
   so the whole screen shares one palette. Shades step along the ramp of their base colour instead of mixing new colours. ---------- */
const G0_RAMPS:Dict<string[]>=/*RAMPS*/{"ink":["#1b1b22"],"steel":["#2b2f36","#474d58","#6c7380","#9aa3ad","#c9ced6"],"stone":["#4f463e","#7d7267","#a99b8b","#d8ccbf","#f4efe6","#fbf7ee"],"wood":["#3e2a1f","#5e3f28","#8a6142","#b58a62"],"tan":["#6e4a24","#a0703a","#cc9450","#e8c088"],"skin":["#6e4632","#9a6a4c","#c4926a","#e8b48c","#f6d8bc"],"red":["#5c1a24","#97242c","#c8323b","#e8636d","#f6a5a8"],"orange":["#8a3d16","#cc6526","#f09440","#f9c486"],"yellow":["#806418","#c49a22","#f2c14e","#faea9c"],"green":["#1d4a30","#2e7a3e","#52a84a","#94d26a","#d2efa6"],"teal":["#0e4650","#177d7d","#2db3a6","#70dcc9","#bdf2e6"],"blue":["#1b2550","#2c4ba6","#3b6fd1","#6fa0f0","#a8d6ff"],"purple":["#38215a","#673c92","#9a6dcf","#cdb2f0"],"pink":["#771e52","#bf3f85","#ee7ab4","#f9c2dc"],"slate":["#191c20","#262a30","#34373c","#454b54"],"sea":["#1f3a52","#2f5a7a","#4a7ea6","#7fb0d0"],"moss":["#26331f","#2e4a2b","#3d6b34","#5a8a44"]}/*RAMPS*/;
const G0_PAL:string[]=[],G0_AT:Dict<[string[],number]>={};
for(const R of Object.values(G0_RAMPS))R.forEach((c,i)=>{G0_PAL.push(c);G0_AT[c]=[R,i]});
const g0Lab=(h:string)=>{const n=parseInt(h.slice(1,7),16),f=(v:number)=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92};
 const r=f(n>>16),g=f(n>>8&255),b=f(n&255),t=(v:number)=>v>.008856?Math.cbrt(v):7.787*v+16/116;
 const X=t((r*.4124+g*.3576+b*.1805)/.95047),Y=t(r*.2126+g*.7152+b*.0722),Z=t((r*.0193+g*.1192+b*.9505)/1.08883);return[116*Y-16,500*(X-Y),200*(Y-Z)]};
const g0LabC:Dict<number[]>={},g0L=(h:string)=>g0LabC[h]||(g0LabC[h]=g0Lab(h));
const g0De=(a:string,b:string)=>{const A=g0L(a),B=g0L(b);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])};
const g0Hex=(h:any)=>{if(typeof h!=='string'||h[0]!=='#')return '';h=h.toLowerCase();if(/^#[0-9a-f]{3}$/.test(h))h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return /^#[0-9a-f]{6}$/.test(h)?h:''};
const g0Near=(h:string,L:string[])=>{let best=L[0],d=1e9;for(const p of L){const e=g0De(h,p);if(e<d){d=e;best=p}}return best};
const g0SnapC:Dict<string>={};
/* nearest palette colour; anything that is not a plain hex colour (rgba, gradients, '') passes through untouched */
function palSnap(c:any){const h=g0Hex(c);if(!h)return c;return g0SnapC[h]||(g0SnapC[h]=g0Near(h,G0_PAL))}
/* the tone of the same ramp closest to colour t, only darker (dir -1) or lighter (+1) than base; stays on base at the ramp's end */
function palStep(base:string,t:string,dir:number){const b=palSnap(base),A=G0_AT[b];if(!A)return b;const[R,i]=A,L=dir<0?R.slice(0,i):R.slice(i+1);return L.length?g0Near(g0Hex(t)||b,L):b}
