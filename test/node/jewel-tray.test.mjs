// Jewelcraft scrap tray (21.12.2026): the jewelcraft session at Krystal's bench, like cooking at the Walentino.
// Run: npm run build && npm test  (uses test/sim.js, the bot build that exposes the game's insides as __ew).
import {test} from 'node:test';import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';
import {makeContext,load} from './env.mjs';
const here=path.dirname(new URL(import.meta.url).pathname);
const SIM=fs.readFileSync(path.join(here,'../sim.js'),'utf8');
const game=()=>{const C=makeContext();load(C,SIM,'sim.js');C.__ew.seedRng(1);return C.__ew};

test('scrap tray: closed before the jeweller, costs coins, gives XP, stops without coins', ()=>{
  const G=game(),st=G.st;
  const tot=()=>{let x=st.jc.xp;for(let L=1;L<st.jc.lv;L++)x+=G.jcNeed(L);return x};
  st.coins=1000;G.act('jcw');assert.ok(!(st.act&&st.act.k==='jcw'),'closed before Big Gaz');
  st.flags.boss_busstop=1;G.jewelInit();st.jc={lv:1,xp:0,t:0,on:0};
  G.act('jcw');assert.equal(st.act&&st.act.k,'jcw','the session starts at the bench');assert.equal(st.area,'jeweller');
  /* level 1: one piece every 12 s for 2.1 coins and 4.12 XP */
  const c0=st.coins;for(let i=0;i<24;i++)G.tick(.5);
  assert.equal(st.jc.tray,1,'one piece after 12 s');assert.ok(Math.abs((c0-st.coins)-2.1)<1e-9,`2.1 coins, paid ${c0-st.coins}`);assert.ok(Math.abs(tot()-4.12)<.51,`about 4 XP, got ${tot()}`);
  for(let i=0;i<24*9;i++)G.tick(.5);assert.equal(st.jc.tray,10,'ten pieces after two minutes');
  /* faster and better paid with the level */
  st.jc.lv=50;st.jc.xp=0;st.act.t=0;const n0=st.jc.tray,c1=st.coins;for(let i=0;i<30;i++)G.tick(.5);
  assert.equal(st.jc.tray-n0,2,'level 50: a piece every 7.3 s');assert.ok(Math.abs((c1-st.coins)-2*7)<1e-9,'7 coins a piece at level 50');assert.ok(st.jc.xp>=2*10-1,'about 10 XP a piece at level 50');
  /* out of coins: the session ends, nothing goes below zero */
  st.coins=3;for(let i=0;i<40;i++)G.tick(.5);assert.ok(st.coins>=0,'no debt');assert.ok(!(st.act&&st.act.k==='jcw'),'stops when the coins run out');
  st.coins=0;G.act('jcw');assert.ok(!st.act,'does not start without the coins');
});
test('scrap tray: no running from a boss fight', ()=>{
  const G=game(),st=G.st;st.flags.boss_busstop=1;G.jewelInit();st.coins=1000;
  st.act={k:'fight',a:'hall',boss:1};st.c={};G.act('jcw');assert.equal(st.act.k,'fight');
});
