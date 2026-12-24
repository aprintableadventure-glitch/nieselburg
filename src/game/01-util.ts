const $=(s:string):any=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* random numbers: R() is the game's dice. The bot can swap in a seeded generator (seedRng) so runs can be repeated exactly */
let RNG:()=>number=Math.random;
const R=():number=>RNG(),fl=Math.floor,clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const mulberry32=(a:number)=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const seedRng=(s:number)=>{RNG=mulberry32(s)};
const fmt=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1)+'k':String(fl(n));
const fx=v=>v<100?(Math.round(v*10)/10).toFixed(1):fmt(v);
/* typesetting for finished HTML (only the text between tags): keeps numbers with their units, "3 / 5", "level 7" and separators together at line ends, curly apostrophes */
const typo=(h:string)=>h.replace(/>[^<]+</g,t=>t.replace(/([A-Za-z])(?:'|&#39;)(?=[a-z])/g,'$1’').replace(/([a-z])\. · /g,'$1 · ').replace(/ · /g,'\u00a0· ').replace(/[\d.,]+[kM%]?(?: \/ [\d.,]+[kM%]?)+/g,m=>m.split(' / ').length===2?m.replace(' / ','\u00a0/\u00a0'):m) /* no lookbehind: older iPhones cannot read it */
 .replace(/(\d[kM]?) (?=(?:c|HP|XP|s|h|min|dmg|coins)\b)/g,'$1\u00a0').replace(/(\dh) (?=\d\dm)/g,'$1\u00a0').replace(/\b([Ll]evel|Lv) (?=\d)/g,'$1\u00a0').replace(/(\d)–(?=\d)/g,'$1\u2060–\u2060').replace(/([▲▼]|\d×) /g,'$1\u00a0')).replace(/(<\/(?:b|span)>|[^>\s])(?=<span class="tag)/g,'$1 ');
const pct=n=>{const v=n*100,a=Math.abs(v);return (a<1&&v!==0?+v.toFixed(2):a<10?+v.toFixed(1):Math.round(v))+'%'}; /* 0.109: small shares keep their decimals (1.5%, 0.05%) */
/* money: Mrs Birzer pays in small change. Coin values in the data (foe coins, +coin bonuses, item worth, job pay) are multiplied by COIN_SCALE; amounts keep two decimals */
const COIN_SCALE=.05,r2=v=>Math.round(v*100)/100,money=n=>n>=1e4?fmt(n):n.toFixed(2);
/* B7 / N3 part 2 (20.12.2026): fewer coins. FIGHT_COIN scales what Mrs Birzer pays per foe (bosses too), SELL_COIN the sell value of new items
   (items already in a save keep their value) */
const FIGHT_COIN=.7,SELL_COIN=.7;

