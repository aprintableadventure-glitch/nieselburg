/* ---------- M3 (ROADMAP Paket 4): bingo at Sunny Days. Once a day after Chair Eileen, no stake.
   Chair Eileen calls the numbers in the common room; your card fills itself in. Every game pays in biscuits (a free meal-pocket food)
   and one piece of gossip; every third piece of gossip writes a diary page. Values are here so they are easy to tune. ---------- */
const BINGO={x:470,y:368,c:'#e8643a',n:'Sunny Days Bingo',
 max:45 /* numbers 1..max */,cells:9 /* 3 x 3 card */,calls:20 /* numbers called per game */,step:1.4 /* seconds per call */,
 bisc:{base:3,line:2,shout:1,full:8} /* biscuits: every game, per line, per line you shouted for, full house */,
 page:3 /* a diary page every 3 games of gossip */};
const BINGO_LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
/* Eileen's own calls (the committee voted on them in 2016; the minutes run to nine pages) */
const BINGO_CALL:Dict<string>={1:'Mrs Birzer’s favourite, number one',2:'Dale and Sharon, number two',3:'Three carers on a shift of nine, number three',
 5:'Forty minutes of visiting, number five',7:'One more biscuit, number seven',9:'Derek could tell the time, number nine',11:'Eleven years of minutes, eleven',
 13:'Unlucky for the pigeons, thirteen',16:'Rent goes up, sixteen',20:'Pudding trolley waits for no one, twenty',24:'Night Matron’s keys, twenty-four',
 30:'Fees up again, thirty',33:'Deck chairs at the ready, thirty-three',40:'Folder and carnations, forty',44:'Fire certificate, forty-four',45:'Last one, forty-five'};
/* one piece of gossip per game, in this order; w = who tells it (a portrait id or a plain name) */
const GOSSIP:{w:string,t:string}[]=[
 {w:'eileen:h',t:'The new manager has a clipboard for the clipboards. I have seen it. It is blue.'},
 {w:'Mr Haverly',t:'I still go up to the roof at eight. No pigeons. I just stand there. The carers think I am getting fresh air. I am waiting for Derek.'},
 {w:'Doreen, table three',t:'The man with the carnations visited Bernard on Tuesday. Bernard has a new will and a new tie. Only one of them was his idea.'},
 {w:'eileen:h',t:'The fees went up again. The letter said “to reflect the improved resident experience”. They replaced the biscuits with a cheaper biscuit.'},
 {w:'Mr Haverly',t:'Your landlady owns this building. And the chemist. And the car park where my son parks to not visit me.'},
 {w:'Doreen, table three',t:'The agency girl on nights is called Precious. She works three homes. She sleeps on the bus between them. She still remembers how I take my tea.'},
 {w:'eileen:h',t:'I wrote to the council about the staffing. They wrote back to say they had received my letter. That was in March. I have framed it.'},
 {w:'Mr Haverly',t:'There is a pigeon on the bus shelter roof with a white wing tip. Derek had a white wing tip. I am not saying anything. I am saying it is a coincidence.'},
 {w:'Doreen, table three',t:'The carnation man came again. Eileen sat next to Bernard for the whole forty minutes and read the committee minutes out loud. He left after twelve.'},
 {w:'eileen:h',t:'Mrs Birzer came to “consult the residents”. She asked what we would like. We said more staff. She wrote down “a water feature”.'},
 {w:'Mr Haverly',t:'I fed him nine years, Derek. You do not forget a face like that. I went down to the shelter. He looked at me. He knew.'},
 {w:'Doreen, table three',t:'Bernard tore up the new will. He used the carnation man’s own pen. Eileen says it was not a committee decision, but she minuted it anyway.'}];
/* diary pages, written by the gossip (DIARY ids bingo1..bingo4, field bingo so the diary does not ask you to clear an area for them) */
DIARY.push(
 {id:'bingo1',bingo:1,t:'Bingo',p:[
  `Dear Diary. Chair Eileen invited me to bingo. She said it was “to keep an eye on me”. She said it in front of the whole committee, so it is official.`,
  `There is no money on it. There never was, she says, because the home took the prize fund for “activities” in 2019 and the activity was a laminator.`,
  `They play for biscuits. Eileen wraps the biscuits in a napkin and hands them over like medals. I won three. I ate one on the stairs and felt like I had done something.`,
  `The residents talk the whole game. Not to me. Near me. I think that is how they decide if you are allowed to stay.`]},
 {id:'bingo2',bingo:1,t:'Biscuit politics',p:[
  `The biscuits changed. Everybody noticed. Nobody was asked. The new ones are a pale, sandy shape with a picture of a biscuit printed on them.`,
  `Eileen keeps the good ones in a tin under the committee table. She bought them herself. She gives them out only for full lines, and only to people who shout properly.`,
  `I asked her why she bothers, with the fees and the letters and the council that never answers. She said, “Because somebody has to write it down.”`,
  `Then she called number eleven and looked at me as if that explained it. It sort of did.`]},
 {id:'bingo3',bingo:1,t:'The carnation man',p:[
  `The man in the good suit came on a bingo day. Carnations, folder, smile. He sat with Bernard by the window and opened the folder like a menu.`,
  `Eileen moved her chair. Then Doreen moved hers. Then the whole of table three. By the time the next number was called, Bernard was in the middle of a bingo game and the folder was on the floor.`,
  `Nobody shouted. Nobody threatened anybody. They just would not stop being there.`,
  `I have been hitting things for months to solve problems. This was faster.`]},
 {id:'bingo4',bingo:1,t:'Derek',p:[
  `Mr Haverly asked me to take him to the bus shelter. He walked the whole way, slowly, with a paper bag of breadcrumbs he has been folding and unfolding since I came.`,
  `There was a pigeon on the roof with a white tip on one wing. Mr Haverly held out the bag. The pigeon looked at him for a very long time, the way pigeons do, as if they are working out your rent.`,
  `Then it came down and ate from his hand.`,
  `I do not know if it was Derek. I am not going to say it wasn’t. On the way back he said, “Same time tomorrow,” and I said yes before I thought about it.`]});
const BINGO_PAGES=['bingo1','bingo2','bingo3','bingo4'];
const bingoOpen=()=>DEV_OPEN||!!(typeof st!=='undefined'&&st&&st.flags&&st.flags.eileen);
const bingoInit=()=>{st.bingo=Object.assign({day:'',n:0,gos:0,g:null,last:null,at:{},best:0},st.bingo||{});return st.bingo};
const bingoToday=()=>bingoInit().day===today();
/* how many numbers of the running game have been called so far (the first one at once) */
const bingoShown=g=>g?Math.min(g.calls.length,fl((Date.now()-g.t0)/1000/BINGO.step)+1):0;
const bingoMarked=(g,n)=>{const c=new Set(g.calls.slice(0,n));return g.card.map(x=>c.has(x))};
const bingoLines=(g,n)=>{const m=bingoMarked(g,n);return BINGO_LINES.filter(L=>L.every(i=>m[i])).length};
const bingoBiscuits=(lines,shout,full)=>BINGO.bisc.base+BINGO.bisc.line*lines+BINGO.bisc.shout*Math.min(shout,lines)+(full?BINGO.bisc.full:0);
const drawNums=(k)=>{const a=Array.from({length:BINGO.max},(_,i)=>i+1);for(let i=a.length-1;i>0;i--){const j=fl(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k)};
function bingoStart(){const B=bingoInit();if(!bingoOpen()||B.g||B.day===today())return false;
 B.g={card:drawNums(BINGO.cells),calls:drawNums(BINGO.calls),t0:Date.now(),sh:0};B.day=today();st.flags.bingo=1;dirty=true;return true}
/* shout BINGO for every complete line not shouted for yet: Eileen adds a biscuit per line for proper etiquette */
function bingoShout(){const B=bingoInit(),g=B.g;if(!g)return false;const L=bingoLines(g,bingoShown(g));if(L<=g.sh)return false;g.sh=L;note(`“BINGO!” Chair Eileen checks your card and nods. ${L} line${L>1?'s':''}.`,'good');dirty=true;return true}
/* the game ends a moment after the last call; also when you come back after closing the game */
function bingoEnd(){const B=bingoInit(),g=B.g;if(!g)return;const L=bingoLines(g,g.calls.length),full=bingoMarked(g,g.calls.length).every(x=>x),b=bingoBiscuits(L,g.sh,full);
 st.stock.biscuit=(st.stock.biscuit||0)+b;B.n++;B.best=Math.max(B.best||0,L);let gos=null,page=null;
 if(B.gos<GOSSIP.length){gos=B.gos;B.gos++;
  if(B.gos%BINGO.page===0){const id=BINGO_PAGES[B.gos/BINGO.page-1];if(id&&!st.flags[id]){st.flags[id]=1;B.at[id]=Math.max(...DIARY_ORDER.filter(k=>st.flags[k]&&!BINGO_PAGES.includes(k)).map(k=>DIARY_ORDER.indexOf(k)),0);page=id}}}
 B.last={L,b,full,sh:Math.min(g.sh,L),gos,page,day:B.day};B.g=null;
 note(`Bingo is over: ${L?`${L} line${L>1?'s':''}${full?', full house':''}`:'no line today'}. Chair Eileen hands you ${b} Committee Biscuits.`,'good',true);
 if(page){const d=DIARY.find(e=>e.id===page);if(d)note(`New diary entry: ${d.t}`,'story',true)}
 if(!(st.act&&st.act.k==='fight'))packMeal();dirty=true}
function bingoTick(){const B=st.bingo;if(!B||!B.g)return;const g=B.g;if(Date.now()-g.t0>=(g.calls.length*BINGO.step+2)*1000)bingoEnd();else dirty=true}
const bingoCallTx=n=>BINGO_CALL[n]||`Number ${n}`;
const gossipWho=w=>w.includes(':')?whoName(w):w;
function bingoNode(lab){if(!bingoOpen())return '';const sel=st.area==='bingo',x=BINGO.x,y=BINGO.y,ready=!bingoToday()||!!(st.bingo&&st.bingo.g);
 return `<g class="node" data-a="area" data-v="bingo"><circle cx="${x}" cy="${y}" r="30" fill="transparent"/>${sel?`<circle cx="${x}" cy="${y}" r="27" fill="none" stroke="#f2c14e" stroke-width="3"/>`:''}<circle cx="${x}" cy="${y}" r="20" fill="#16211c" stroke="${BINGO.c}" stroke-width="4"/><image href="${sprUrl('ic:bingocard',{a:BINGO.c,b:dk(BINGO.c),c:lt(BINGO.c)})}" x="${x-14}" y="${y-14}" width="28" height="28" style="image-rendering:pixelated"/>${ready?`<circle cx="${x+16}" cy="${y-16}" r="6" fill="#f2c14e" stroke="#0b110e" stroke-width="2"/>`:''}${lab(x,y+36,'Bingo','#f4a07a',13)}</g>`}
/* the card: called numbers get a red dab */
function bingoCard(g,n){const m=bingoMarked(g,n);
 return `<div class="bcard">${g.card.map((x,i)=>`<div class="bcell${m[i]?' on':''}"><span>${x}</span></div>`).join('')}</div>`}
function bingoInfo(){const B=bingoInit(),g=B.g,last=B.last;
 const head=`<div class="card">${SHOPDECO.bingo()}</div><div class="card stackv"><div class="row">${portrait('eileen:h',48)}<div style="flex:1"><h3 style="color:${BINGO.c}">${esc(BINGO.n)}</h3><span class="mute small">The common room · Chair Eileen calls · once a day, no stake · ${B.n} game${B.n===1?'':'s'} played</span></div></div>
  <p class="small">Every day the Residents’ Committee plays one game in the common room, and since Chair Eileen you have a seat. Your card fills itself in. Biscuits for every game, more for every line (rows, columns, diagonals), and the residents talk while they play.</p></div>`;
 let body='';
 if(g){const n=bingoShown(g),L=bingoLines(g,n),c=g.calls[n-1];
  body=`<div class="card stackv"><div class="row" style="gap:14px;align-items:center;flex-wrap:wrap">${bingoCard(g,n)}<div class="stackv" style="flex:1;min-width:160px"><div class="bball">${c}</div><div><b>“${esc(bingoCallTx(c))}”</b></div><div class="mute small">Call ${n} of ${g.calls.length} · ${L} line${L===1?'':'s'}${g.sh?` · shouted for ${g.sh}`:''}</div>
   <div class="bcalls small mute">${g.calls.slice(0,n).join(' · ')}</div>
   <button class="go" data-a="bingoshout" ${L>g.sh?'':'disabled'}>BINGO!</button><span class="small mute">Shout when you have a new line: Chair Eileen gives one extra biscuit per line for proper etiquette. Your card counts either way.</span></div></div></div>`}
 else if(!B.day||B.day!==today())body=`<div class="card stackv"><h3>Today’s game</h3><p class="small">Eileen is setting out the cards. ${BINGO.calls} numbers from 1 to ${BINGO.max}, about ${Math.round(BINGO.calls*BINGO.step)} seconds.</p><button class="go" data-a="bingostart">Take a seat</button></div>`;
 else body=`<div class="card stackv"><h3>Done for today</h3><p class="small mute">The cards are back in the committee tin. Come back tomorrow; a new game starts at midnight.</p></div>`;
 const res=last&&!g?`<div class="card stackv"><h3>Last game</h3><p class="small">${last.L?`${last.L} line${last.L>1?'s':''}${last.full?', full house!':'.'}`:'No line.'} ${last.b} Committee Biscuits${last.sh?` (${last.sh} for shouting)`:''}, now in your food at home.</p>${last.gos!=null&&GOSSIP[last.gos]?gossipLine(GOSSIP[last.gos]):''}${last.page?`<p class="small" style="color:var(--xp)">New diary entry: ${esc((DIARY.find(e=>e.id===last.page)||{}).t||'')}</p>`:''}</div>`:'';
 const heard=GOSSIP.slice(0,B.gos);
 const gos=`<div class="card stackv"><h3>Gossip heard</h3><p class="small mute">${B.gos} of ${GOSSIP.length}. One piece a game; every ${BINGO.page} pieces write a diary page.</p>${heard.length?heard.slice().reverse().map(gossipLine).join(''):'<p class="small mute">Nothing yet. Play a game.</p>'}</div>`;
 return head+body+res+gos}
const gossipLine=G=>G.w.includes(':')?`<div class="say">${portrait(G.w,32)}<div><div class="who">${esc(gossipWho(G.w))}</div>${esc(G.t)}</div></div>`:`<div class="say"><div><div class="who">${esc(G.w)}</div>${esc(G.t)}</div></div>`;
