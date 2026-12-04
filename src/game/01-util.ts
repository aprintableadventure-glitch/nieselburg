const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=Math.random,fl=Math.floor,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1)+'k':String(fl(n));
const fx=v=>v<100?(Math.round(v*10)/10).toFixed(1):fmt(v);
const pct=n=>{const v=n*100,a=Math.abs(v);return (a<1&&v!==0?+v.toFixed(2):a<10?+v.toFixed(1):Math.round(v))+'%'}; /* 0.109: small shares keep their decimals (1.5%, 0.05%) */
/* money: Mrs Birzer pays in small change. Coin values in the data (foe coins, +coin bonuses, item worth, job pay) are multiplied by COIN_SCALE; amounts keep two decimals */
const COIN_SCALE=.05,r2=v=>Math.round(v*100)/100,money=n=>n>=1e4?fmt(n):n.toFixed(2);

