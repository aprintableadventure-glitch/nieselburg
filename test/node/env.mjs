// A stand-in browser for running the game in Node: the game logic runs for real, anything about the screen
// (elements, canvas, audio) is an inert stub that swallows every call.
import vm from 'node:vm';
const stub=()=>{const cache=new Map();const f=function(){};return new Proxy(f,{
  get(t,k){if(k===Symbol.toPrimitive)return()=>'';if(k===Symbol.iterator)return function*(){};if(k==='length')return 0;if(k==='then')return undefined;
    if(k==='toString'||k==='valueOf')return()=>'';if(!cache.has(k))cache.set(k,stub());return cache.get(k)},
  set(t,k,v){cache.set(k,v);return true},apply(){return stub()},construct(){return stub()},has(){return true}})};
export function makeContext(){
  const store=new Map();
  const localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k),clear:()=>store.clear(),key:i=>[...store.keys()][i]??null,get length(){return store.size}};
  const el=()=>stub();
  const document={querySelector:el,querySelectorAll:()=>[],getElementById:el,createElement:el,createElementNS:el,addEventListener(){},removeEventListener(){},body:stub(),head:stub(),documentElement:stub(),hidden:false,activeElement:null,
    fonts:{ready:Promise.resolve(),load:()=>Promise.resolve()}};
  const ctx={console,Math,Date,JSON,Promise,Map,Set,WeakMap,Array,Object,String,Number,Boolean,RegExp,Error,Symbol,Proxy,Reflect,parseInt,parseFloat,isNaN,isFinite,
    encodeURIComponent,decodeURIComponent,escape,unescape,btoa,atob,TextEncoder,TextDecoder,structuredClone,performance,
    document,localStorage,sessionStorage:localStorage,location:{hash:'',pathname:'/sim.html',search:'',href:'file:///sim.html',reload(){}},history:{replaceState(){},pushState(){}},
    navigator:{userAgent:'node',clipboard:{writeText:()=>Promise.resolve()},vibrate(){}},matchMedia:()=>({matches:false,addEventListener(){},addListener(){}}),
    setInterval:()=>0,clearInterval(){},setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,cancelAnimationFrame(){},
    Image:function(){return stub()},Audio:function(){return stub()},getComputedStyle:()=>stub(),addEventListener(){},removeEventListener(){},
    innerWidth:1280,innerHeight:800,devicePixelRatio:1,alert(){},confirm:()=>true,prompt:()=>null,open(){},scrollTo(){}};
  ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;
  return vm.createContext(ctx);
}
export function load(context,code,name){new vm.Script(code,{filename:name}).runInContext(context)}
/* measuring only: CLS_ROOT='{"0":{"md":0.2}}' replaces the start-node bonus (CT_ROOT in 13-classes.ts) of single classes; other classes keep the game values.
   Used by bot.mjs and strength.mjs, so a class value can be tried without a rebuild */
export function tryRoot(sim){if(!process.env.CLS_ROOT)return sim;const R=JSON.parse(process.env.CLS_ROOT),i=sim.indexOf('const CT_ROOT={'),j=sim.indexOf('}};',i);
  if(i<0||j<0)throw new Error('CLS_ROOT: CT_ROOT not found in test/sim.js');return sim.slice(0,j+2)+';Object.assign(CT_ROOT,'+JSON.stringify(R)+')'+sim.slice(j+2)}
