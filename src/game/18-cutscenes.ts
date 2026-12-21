/* ---------- 0.83: cutscenes. Short pixel scenes in panels (click or Next to go on, Skip ends them); each plays once.
   Queued in st.csq so that a scene triggered while away or in fast simulation plays when the player looks again ---------- */
const CUTS={
 intro:[{bg:'block',tint:'night',a:[{s:'@hero',x:44,y:72}],t:'The form said “suitable home”. Nobody came to check.'},
  {bg:'block',tint:'night',a:[{s:'dale',x:30,y:70},{s:'sharon',x:42,y:70},{s:'@hero',x:58,y:74}],t:'Dale and Sharon Pruitt took you in the same month the city raised the foster allowance. You got the box room. They got a monthly payment.'},
  {bg:'block',a:[{s:'@hero',x:44,y:74}],who:'vance:n',t:'Mrs Birzer owns the block. A real caretaker costs money. You cost nothing. She pays per problem solved, in cash, and she has a lot of problems.'},
  {bg:'block',a:[{s:'@hero',x:30,y:40,anim:'walkr'},{s:'mouse',x:42,y:30,flip:1}],t:'Sharon hands you a broom handle without looking up. There are mice in the old boxing club behind the block.'}],
 gate:[{bg:'block',tint:'night',a:[{s:'@hero',x:30,y:70,anim:'walkr'}],who:'vance:n',t:'Mrs Birzer hands you the key to the front gate. “Across the road is the market square. It is ruining my rents. Same deal as always.”'},
  {bg:'block',tint:'night',a:[{s:'@hero',x:62,y:88,anim:'walkr'}],t:'The gate squeaks like it has not been opened since the council still had money. Behind it: the road.'},
  {bg:'square',a:[{s:'@hero',x:12,y:20,anim:'walkr'},{s:'pigeon',x:46,y:56,anim:'fly'},{s:'pigeon',x:58,y:60,anim:'fly'},{s:'lad',x:36,y:26,flip:1}],t:'For the first time, you are off the property. Pigeons, a fountain, a discounter called Morna. On the bench by the bus shelter, the lads put their cans down to look at you.'}],
 pidge:[{bg:'square',a:[{s:'pidge',x:50,y:30,anim:'flyaway'}],t:'Saint Pidge rises into the sky and takes the flock with her. The square goes very quiet.'},
  {bg:'square',a:[{s:'lad',x:36,y:26,flip:1},{s:'leglad',x:44,y:28,flip:1}],who:'vance:h',t:'Mrs Birzer rings the local paper. They will send a photographer “once the whole square is sorted”. She looks across at the bus shelter, where the Bench Council has not moved an inch.'},
  {bg:'street',a:[{s:'eileen',x:22,y:80},{s:'commando',x:34,y:82},{s:'whisperer',x:46,y:80}],t:'Up the street, behind the windows of the Sunny Days Home, a lot of pensioners are looking at an empty sky. They are not happy.'}],
 eileen:[{bg:'square',a:[{s:'bus',x:-20,y:24,anim:'busin'}],t:'Down on the square, a bus pulls up at the shelter. It has never stopped here before.'},
  {bg:'square',a:[{s:'bus',x:34,y:24},{s:'gaz',x:48,y:30,anim:'walkl'},{s:'lad',x:56,y:30,anim:'walkl'},{s:'leglad',x:62,y:30,anim:'walkl'}],who:'gaz:a',t:'Big Gaz gets off, followed by the whole Bench Council. “Somebody upset my gran,” he says, to nobody in particular.'}],
 gaz:[{bg:'square',a:[{s:'gaz',x:48,y:30}],who:'gaz:h',t:'Big Gaz sits down hard on the bench. “Gran says you fight like you mean it. She’s never wrong.”'},
  {bg:'paper',head:'MARKET SQUARE CLEANED UP AT LAST',sub:()=>'Local landlady: “We all did our bit”',photo:'busstop',ads:()=>endAds(),who:'vance:h',t:'Next morning the Gazette finally sends its photographer: Mrs Birzer, new coat, in front of the empty bench. You are not in the photo.'},
  {bg:'square',a:[{s:'@hero',x:44,y:30,anim:'walkl'},{s:'bus',x:30,y:24}],who:'gaz:h',t:'“Go on then. Get on it. Somebody should.” Big Gaz nods at the bus.'},
  {bg:'square',tint:'dusk',a:[{s:'bus',x:30,y:24,anim:'busout'}],t:'The doors hiss shut. For the first time, the bus leaves with someone on it. (To be continued.)'}],
 /* J1 (18.12.2026): after Big Gaz the Jeweller moves into the empty shop on the street (queued when you open the street map or her shop) */
 jeweller:[{bg:'street',a:[{s:'@hero',x:44,y:30}],t:'Somebody is prying the boards off the empty shop between the Walentino and MKD. A woman with a loupe screwed into one eye is pushing a safe through the door on a sack truck, alone.'},
  {bg:'street',a:[{s:'@hero',x:44,y:30}],who:'krystal:h',t:'“Krystal. Jeweller. Your landlady says you clean up; I clean up after you. Gems out of sockets, affixes thrown again. For coins, obviously.”'},
  {bg:'street',a:[{s:'@hero',x:44,y:30}],who:'vance:h',t:'Mrs Birzer, from the doorway: “Three months rent-free, then we talk. A jeweller raises the tone of a street.” She looks across at the Sunny Days Home and does some sums.'},
  {bg:'paper',head:'JEWELLER BRINGS SPARKLE TO SUNNY DAYS STREET',sub:'Landlady: “This street was always ready for luxury”',photo:'mkd',ads:()=>['NOW OPEN: Krystal Clear Jewellers. Gems cut, set and unset. Cash only.','TO LET: more creative retail opportunities. Boards included. Ask Mrs Birzer.'],who:'krystal:n',t:'The Gazette prints it on page three: Mrs Birzer cutting a ribbon in front of the shop. Krystal is not in the photo. She was busy working.'}],
 /* F1 (18.12.2026): once Gate 3 is cleared, both Hafenost factions introduce themselves (text from FACTIONS) */
 h_gate:[{bg:'hafenost',a:[{s:'@hero',x:44,y:72}],t:'The leaflet from the Gate 3 hut says ONE HARBOUR, TWO SIDES. Behind the barrier the harbour splits down the middle: the canteen on the left, the glass office on the right.'},
  ...['union','mgmt'].map(k=>{const F=FACTIONS[k],L=k==='union';return {bg:'hafenost',tint:L?'night':'',a:[{s:F.s,x:L?30:56,y:56},...(L?[{s:'urn',x:16,y:60},{s:'locker',x:42,y:58}]:[{s:'drone',x:70,y:46},{s:'poster',x:44,y:58}])],
   who:L?'brunhilde:h':'fkevin:h',t:`${F.lead} of the ${F.n}: “${L?'We keep this harbour running while they sleep. Help us and you get':'We are a family here. A lean one. Help us and you get'}: ${F.perks.map(p=>p[0].toLowerCase()+p.slice(1)).join(', ')}.”`}}),
  {bg:'hafenost',a:[{s:'brunhilde',x:24,y:56},{s:'@hero',x:44,y:70},{s:'kevin',x:64,y:56,flip:1}],t:'Both sides want you. Their first areas are open now. Around level 290 their first bosses come for you: whoever you beat decides it. Beat Brunhilde and management takes you on; beat Kevin and the union does. That holds for this journey.'},
  {bg:'hafenost',a:[{s:'@hero',x:44,y:72}],who:'vance:h',t:'Mrs Birzer rings. “Whichever side wins, they will need someone to sell the quay to. Make sure it is me.”'}]};
/* Story of the choice (18.12.2026): riding your line for the first time. Mrs Birzer hands over the ticket, the other lines leave without you
   (their bye texts), and the bus drops you at the region. One scene list per built region, queued by regionPick */
for(const k in REGIONS){const r=REGIONS[k];if(!r.built)continue;const o=Object.keys(REGIONS).filter(x=>x!==k).map(x=>REGIONS[x].bye),h=Math.ceil(o.length/2);
 CUTS['ride_'+k]=[{bg:'square',a:[{s:'@hero',x:44,y:30},{s:'bus',x:30,y:24}],who:'vance:h',t:`Mrs Birzer presses a monthly ticket into your hand: Line ${r.line}, ${r.n}, nowhere else. “An investment,” she says. “You clean up, I buy in. ${r.plan}”`},
  {bg:'square',tint:'dusk',a:[{s:'bus',x:30,y:24,anim:'busout'}],t:o.slice(0,h).join(' ')},
  {bg:'square',tint:'dusk',a:[{s:'@hero',x:44,y:30}],t:`${o.slice(h).join(' ')} Then the ${r.line} pulls in. The driver looks at your ticket for a long time.`},
  {bg:k,a:[{s:'@hero',x:44,y:72}],t:`Terminus: ${r.n}. ${r.d.split('. ')[0]}. Somewhere behind you, a phone starts ringing. It is Mrs Birzer, asking what the land costs here.`}]}
/* Story of the choice: the end boss of your side cleans up the region; the Gazette prints Mrs Birzer's front page, the other lines run again */
const regionEndCut=(reg:string,boss:string,photo:string,t:string)=>{const E=REGION_END[reg];return [{bg:reg,a:[{s:boss,x:48,y:52}],t},
 {bg:'paper',head:E.head,sub:E.sub,photo,ads:()=>regionEndAds(reg),who:'vance:h',t:`Next morning the Gazette sends its photographer to ${REGIONS[reg].n}: Mrs Birzer, a hard hat over the new coat, in front of her latest property. You are not in the photo. Again.`},
 {bg:'city',a:[],t:E.back}]};
(CUTS as Dict).horst=regionEndCut('hafenost','horst','h_unionhall','Horst folds his strike armband like a flag after a parade. By the evening the hall has a new sign, HUB 7, and the harbour is quiet in a way that it has never been at night.');
(CUTS as Dict).unit9=regionEndCut('hafenost','unit9','h_darkstore','Unit 9’s green eye goes out. In the dark store somebody switches the lights on by hand, and the harbour is quiet in a way that it has never been at night.');
/* 0.13x (roadmap A2): the end-of-V2 front page shows what your run changed: the rents, the shops you let and your lodger on the street (W1) */
const END_ADS={rent:'NOTICE: all rents on the square have been reviewed. Upwards. Enquiries to Mrs Birzer, in writing, never.',
 bench:'FOR SALE: one bus shelter bench, slightly sat on. Collection only. Ask for Gaz.',
 lodger:n=>`LET AGREED: compact city apartment opposite Sunny Days. New tenant ${n} says the window is “basically a balcony”.`};
function endAds(){const lo=(lodgSt().pick||{}).street,L=lo&&LODGERS[lo]?[END_ADS.lodger(LODGERS[lo].n)]:[];L.push(END_ADS.rent); /* your lodger first: small screens show only the first ad */for(const id of st.ten.slots)if(id&&GAZ_ADS[id]&&L.length<3)L.push(GAZ_ADS[id]);if(L.length<3)L.push(END_ADS.bench);return L}
function cutQueue(k){if(!CUTS[k]||st.flags['cs_'+k])return;st.flags['cs_'+k]=1;(st.csq=st.csq||[]).push(k)}
let CUT=null;
function cutShow(){if(ROUND_OLD)return;if(st.intro&&!st.flags.cs_intro)cutQueue('intro');if(CUT||sim||!st.csq||!st.csq.length||(typeof away!=='undefined'&&away)||document.querySelector('#title')||(st.csq[0]!=='intro'&&$('#modal').innerHTML.trim()))return;CUT={k:st.csq.shift(),i:0};cutDraw()}
function cutDraw(){const P=CUTS[CUT.k][CUT.i];let d=$('#cut');if(!d){d=document.createElement('div');d.id='cut';d.className='cut';document.body.append(d)}
 const bg=P.bg==='paper'?'':`<img class="cbg" src="${MAPIMG[P.bg]||MAPIMG.square}" alt="">`,h=heroImg();
 const act=(P.a||[]).map(A=>{const src=A.s==='@hero'?sprUrl(h.name,h.ov):sprUrl(A.s);return `<img class="cact ${A.anim||''}" src="${src}" alt="" style="left:${A.x}%;top:${A.y}%;${A.flip?'transform:scaleX(-1)':''}">`}).join('');
 const sub=typeof P.sub==='function'?P.sub():P.sub,ads=typeof P.ads==='function'?P.ads():null;
 const photo=P.photo?`<div class="cphoto cphoto2" style="background-image:url(${bgUrl(P.photo,false)})">${portrait('vance',56)}</div>`:`<div class="cphoto">${portrait('vance',72)}</div>`;
 const paper=P.bg==='paper'?`<div class="cpaper"><div class="cmast">The Nieselburg Gazette</div><div class="chead">${esc(P.head)}</div><div class="crow">${photo}<div class="csub">${esc(sub)}</div></div>${ads&&ads.length?`<div class="cads"><b>Classifieds</b>${ads.map(x=>`<div>${esc(x)}</div>`).join('')}</div>`:'<div class="clines"></div>'}</div>`:'';
 d.innerHTML=`<div class="cbox"><div class="cstage ${P.tint||''}">${bg}${paper}${act}${P.tint==='night'?'<div class="sfx fx-rain"></div>':''}</div>
 <div class="ccap">${P.who?`<div class="cwho">${portrait(P.who,48)}</div>`:''}<p>${esc(P.t)}</p></div>
 <div class="row" style="justify-content:flex-end;gap:8px"><span class="mute small" style="flex:1">${CUT.i+1} / ${CUTS[CUT.k].length}</span><button data-a="cutskip">Skip</button><button class="go" data-a="cutnext">${CUT.i+1<CUTS[CUT.k].length?'Next':'Done'}</button></div></div>`}
function cutNext(skip){if(!CUT)return;if(!skip&&CUT.i+1<CUTS[CUT.k].length){CUT.i++;cutDraw();return}const was=CUT.k;CUT=null;const d=$('#cut');if(d)d.remove();if(was==='intro')$('#modal').innerHTML='';dirty=true}
/* level-up: a golden banner and a flash on the hero (at most one every 3 s) */
let lvlT=0;function lvlFx(L){if(sim||typeof away!=='undefined'&&away||Date.now()-lvlT<3000)return;lvlT=Date.now();const d=document.createElement('div');d.className='lvlup';d.innerHTML=`<b>LEVEL UP</b><span>Level ${L} · +1 talent point</span>`;document.body.append(d);setTimeout(()=>d.remove(),2600);sfx('lvl')}
function addXp(x){st.xp=Math.round((st.xp+x)*1000)/1000;if(st.lvl>=1&&st.xp>=need(st.lvl))hint('talents');while(st.xp>=need(st.lvl)){st.xp=Math.round((st.xp-need(st.lvl))*1000)/1000;st.lvl++;SC=null;dirty=true;note(`Level ${st.lvl}! +1 talent point`,'good',true);lvlFx(st.lvl);if(st.lvl>=4)hint('wiki');if(BEAT['l'+st.lvl])story('l'+st.lvl);xpWarn()}}
/* roadmap P4: say once per area and shift when it pays less than half the XP (XP_PEN) */
function xpWarn(){const a=st.act;if(!a||a.k!=='fight'||a.boss||!AR[a.a])return;const sh=shiftOf(a.a),p=xpPen(a.a,sh),k=a.a+':'+sh;if(p>=.5)return;st.xpWarned=st.xpWarned||{};if(st.xpWarned[k])return;st.xpWarned[k]=1;note(`${AR[a.a].n} only pays ${pct(p)} of the XP now. A harder area or shift would pay more.`,'story')}

