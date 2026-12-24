/* ---------- playing with the keyboard (23.12.2026). Buttons always worked with Tab and Enter, but the page is rebuilt all the time
   and every rebuild threw the focus back to the top; the places on the maps, the talents and the foldable cards could not be reached at all.
   kbTag() makes them reachable, kbKeep() puts the focus back after a rebuild and into a window that opens. Both only move the focus while
   the keyboard was the last thing used (KB.on), so nothing changes for mouse and touch. No game rules in here. ---------- */
const KB:{on:boolean,at:Dict<()=>any>,layer:string}={on:false,at:{},layer:'#main'}; /* at: the last focus on the page and in each window, so closing a window leads back to where you were */
const KB_CAN='button:not([disabled]),a[href],input:not([disabled]),select,textarea,summary,[tabindex="0"]';
/* windows that only show something: Escape closes them. Choices and cutscenes are not on the list */
const KB_ESC=['optclose','hintok','newsok','close','dclose','cgclose','fgclose'].map(a=>`#modal [data-a="${a}"]`).join();
const kbQ=(v:any)=>String(v??'').replace(/["\\]/g,'\\$&');
/* the window on top; the page itself if there is none */
const kbLayer=()=>['#asleep','#title','#cut'].find(s=>document.querySelector(s))||($('#modal').firstElementChild?'#modal':'#main');
/* the name a screen reader says for a place or a talent: the texts drawn on it, or the talent's name */
function kbName(g:any){const v=g.dataset.v,n=g.dataset.a==='sel'?webNode(v):g.dataset.a==='csel'&&st.cls?clsTree(st.cls).N[v]:null;
 return n?n.n:[...new Set([...g.querySelectorAll('text')].map((t:any)=>t.textContent.trim()).filter(Boolean))].join(', ')}
function kbTag(){for(const g of document.querySelectorAll('#main svg.map g.node[data-a],#main svg.tree g.node[data-a]') as any){const tree=!!g.closest('.tree');
  if(!g.hasAttribute('role')){g.setAttribute('role','button');const t=kbName(g);if(t)g.setAttribute('aria-label',t);g.setAttribute('tabindex',tree?'-1':'0')}}
 /* a tree is one stop for Tab (the selected talent, or the first one); the arrow keys walk through it */
 const T=[...document.querySelectorAll('#main svg.tree g.node[data-a]')] as any[];
 if(T.length){const s=T.find(g=>g.dataset.v===(g.dataset.a==='csel'?ui.csel:ui.sel))||T[0];for(const g of T){const i=g===s?'0':'-1';if(g.getAttribute('tabindex')!==i)g.setAttribute('tabindex',i)}}
 for(const h of document.querySelectorAll('#main .foldh') as any)if(!h.hasAttribute('tabindex'))h.setAttribute('tabindex','0')}
/* how to find an element again after its part of the page was rebuilt; null if it cannot be told apart */
function kbFind(e:any):(()=>any)|null{if(!e||e===document.body||!e.closest)return null;
 const root=['#asleep','#title','#cut','#modal','#nav','#hdr','#main'].find(s=>e.closest(s));if(!root)return null;
 const c=e.closest('.card'),fold=c&&c.dataset.fold,det=e.tagName==='SUMMARY'&&e.parentElement,a=e.dataset.a;
 const sel=e.id?'#'+CSS.escape(e.id):a?`[data-a="${kbQ(a)}"]`+(e.dataset.v!=null?`[data-v="${kbQ(e.dataset.v)}"]`:''):e.classList.contains('foldh')?'.foldh':det&&det.dataset.id?`details[data-id="${kbQ(det.dataset.id)}"]>summary`:det&&det.dataset.k?`details[data-k="${kbQ(det.dataset.k)}"]>summary`:null;
 if(!sel)return null;const inCard=()=>[...document.querySelectorAll(root+' .card')].find((x:any)=>x.dataset.fold===fold);
 if(sel==='.foldh')return()=>{const k=inCard();return k&&k.querySelector('.foldh')};
 const i=[...document.querySelectorAll(root+' '+sel)].indexOf(e);
 /* a button that is gone after it was pressed (sold, collected) hands over to the heading of its card */
 return()=>{const L=document.querySelectorAll(root+' '+sel),x:any=L[i]||L[0];if(x&&!x.disabled)return x;const k=fold&&inCard();return k?k.querySelector('.foldh'):null}}
function kbKeep(){kbTag();if(!KB.on)return;const l=kbLayer(),was=KB.layer,A=document.activeElement as any;KB.layer=l;
 if(A&&A!==document.body&&A.isConnected&&(l==='#main'?A.id!=='modal':A.closest(l)))return; /* #modal stays in the page when it is empty */
 if(l!==was&&l!=='#main')delete KB.at[l];const x=KB.at[l]&&KB.at[l]();if(x){x.focus({preventScroll:true});return}
 /* a window that has just opened gets the focus itself, not its button: a key that is still down must not choose anything */
 if(l!=='#main'){const b=document.querySelector(l) as any;b.setAttribute('tabindex','-1');b.focus({preventScroll:true})}}
/* the nearest place or talent in the direction of an arrow key */
function kbNext(g:any,dx:number,dy:number){const mid=(e:any)=>{const r=(e.firstElementChild||e).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},[x,y]=mid(g);let best:any=null,bd=1e9;
 for(const n of g.closest('svg').querySelectorAll('g.node[data-a]')){if(n===g)continue;const[a,b]=mid(n),f=(a-x)*dx+(b-y)*dy,s=Math.abs((a-x)*dy)+Math.abs((b-y)*dx);if(f<2||s>f*2)continue;const d=f+s*2;if(d<bd){bd=d;best=n}}return best}
/* keep the talent you walked to in view */
function kbView(id:string,cls:boolean){const n=cls?clsTree(st.cls).N[id]:N[id],v=ui.vb;if(!n||!v)return;const m=v.w*.15;if(n.x>v.x+m&&n.x<v.x+v.w-m&&n.y>v.y+m&&n.y<v.y+v.w-m)return;ui.vb={...v,x:n.x-v.w/2,y:n.y-v.w/2};applyVB()}
document.addEventListener('pointerdown',()=>{KB.on=false},true);
document.addEventListener('focusin',(e:any)=>{const t=e.target,w=['#asleep','#title','#cut','#modal'].find(s=>t.closest(s)),f=kbFind(t);if(f&&!(w&&t.matches(w)))KB.at[w||'#main']=f});
document.addEventListener('keydown',(e:any)=>{if(e.ctrlKey||e.metaKey||e.altKey)return;KB.on=true;if(FG||CG)return;const A=document.activeElement as any,l=kbLayer();
 if(e.key==='Escape'){const b=l==='#modal'&&document.querySelector(KB_ESC) as any;if(b){e.preventDefault();b.click()}return}
 /* Tab stays inside an open window */
 if(e.key==='Tab'&&l!=='#main'){const L=[...document.querySelectorAll(l+' :is('+KB_CAN+')')].filter((x:any)=>x.getClientRects().length) as any[],i=L.indexOf(A);if(!L.length)return;
  if(i<0||(e.shiftKey?i===0:i===L.length-1)){e.preventDefault();L[e.shiftKey?L.length-1:0].focus()}return}
 if(!A||!A.matches)return;const node=A.matches('g.node[data-a]');
 if((e.key==='Enter'||e.key===' ')&&(node||A.matches('.foldh'))){e.preventDefault();if(e.repeat)return;ui.dragged=false;A.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));return}
 const D=({ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]} as Dict<number[]>)[e.key];if(!node||!D)return;e.preventDefault();const n=kbNext(A,D[0],D[1]);if(!n)return;
 n.focus({preventScroll:true});if(n.closest('.tree')){act(n.dataset.a,n.dataset.v);ui.uT=Date.now();kbView(n.dataset.v,n.dataset.a==='csel')}else n.scrollIntoView({block:'nearest'})});
