const vm=require('node:vm'),open=require('./game.cjs'),save=new Map();
const check=s=>vm.runInContext(s,open(save,undefined,'?teste=1',class{naturalWidth=0}));
check(`
start(15);heroLevel=560;level=751;enterFloor();
assert(world.marsh&&world.chapter===15&&world.giant);
assert.equal(new Set(world.enemies.map(m=>m.frog)).size,6);
assert(world.fords.length>0);
const g=world.fords[0];
assert(!world.cells[g.id]);marshWater(9.1);assert(world.ebb&&world.cells[g.id]);
Object.assign(player,center(g.id));saveGame()
`);
check(`
const g=world.fords[0];
assert(world.ebb);marshWater(9);assert(!world.ebb&&world.cells[g.id]);
Object.assign(player,center(world.entry));marshWater(.1);assert(!world.cells[g.id]);
assert(flood(world.cells,world.entry).depths[world.exit]>0);
Object.assign(player,center(world.exit));update(0);
assert(level===800&&world.throne&&world.marsh);
const q=world.enemies.find(e=>e.king);
for(let i=0;i<4;i++){
 Object.assign(player,{x:q.x+62,y:q.y});
 world.ritual={index:i,rest:0};stepQueen(.01);
 const b=world.ritual;assert.equal(b.cast.kind,i);render();
 if(i<3){assert(frogRisk(b.cast,player));assert(Array.from({length:64},(_,k)=>({x:456+145*Math.cos(k*.1),y:312+145*Math.sin(k*.1)})).some(p=>!frogRisk(b.cast,p)))}
 if(i===3)world.enemies.filter(m=>!m.king).slice(0,2).forEach(m=>m.hp=0);
 let count=0;
 while(b.cast&&count<4){b.cast.left=.001;stepQueen(.01);count++}
 assert.equal(count,i===0?3:1);assert(!q.air)
}
assert(world.ritual.bell>0);assert.equal(world.enemies.filter(m=>m.summoned).length,2);
assert.equal(frogArmor(q),.55);saveGame()
`);
check(`
assert(world.ritual.bell>0);
const q=world.enemies.find(e=>e.king);
frogStep(.01,[frogBell]);assert.equal(frogArmor(q),1.85);
assert(world.ritual.silence>3);q.hp=1;stepQueen(.1);assert(q.furious);
for(const m of world.enemies)if(m.hp>0){m.hp=0;rewardKill(m)}
assert(!portalOpen());
for(let j=0;j<12;j++){
 assert.equal(springFrame(springBeats[j]),j);
 if(j)assert.equal(springFrame(springBeats[j]-.001),j-1)
}
q.deathTime=2.39;render();assert(!speaking());saveGame();
`);
check(`
const q=world.enemies.find(e=>e.king);
assert.equal(q.deathTime,2.39);assert.equal(springFrame(q.deathTime),6);
for(let n=0;n<72;n++)update(1/30);
assert(!portalOpen());assert(!speaking());assert.equal(springFrame(q.deathTime),11);
update(.02);render();assert(speaking());
advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert(level===801&&!world.marsh);
console.log('OK Manguezal, marés, recarga, quatro golpes, sino, fúria, diálogo e saída 801.')
`)
check(`
for(const furious of [false,true]){
 const q={x:456,y:312,furious};
 for(let i=0;i<4;i++){
  const c=frogCast(q,i);
  assert.equal(amberFrame(c),i*3);
  c.left=.34*c.duration;
  assert.equal(amberFrame(c),i*3+1);
  assert.equal(amberFrame(c,true),i*3+2);
 }
 for(let j=1;j<=2;j++)assert.equal(amberFrame(frogCast(q,0,j)),1)
}
assert.equal(amberRects.length,12);assert.equal(amberEffects.length,8);
console.log('OK Rainha, 12 poses, 8 efeitos, cantos sucessivos e fúria.')
`)
