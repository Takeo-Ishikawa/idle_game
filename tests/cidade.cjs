const vm=require('node:vm'),open=require('./game.cjs'),store=new Map();
const check=s=>vm.runInContext(s,open(store,undefined,'?teste=1',class{naturalWidth=0}));
check(`
start(17);heroLevel=420;level=551;enterFloor();assert(world.city&&world.chapter===11);
assert.equal(new Set(world.enemies.map(m=>m.crab)).size,6);
assert(world.enemies.every(m=>m.hp>0&&m.zone===m.crab));
Object.assign(player,center(world.exit));update(0);
assert(world.city&&world.throne&&level===600);
const q=world.enemies.find(m=>m.king);
startCovers();assert.equal(world.covers.length,4);
const layout=world.cells.join();
Object.assign(player,{x:q.x+140,y:q.y,grace:0});const life=player.hp;
world.ritual={index:3,rest:0};stepQueen(.01);
const cast=world.ritual.cast,shield=palaceCover(cast,player);
assert(shield&&shield.hp===2);assert(palaceRisk(cast,player));
cast.left=.01;stepQueen(.02);
assert.equal(shield.hp,1);assert.equal(player.hp,life);
assert(world.ritual.flash.blocked);assert.equal(palacePhase(world.ritual).id,11);
assert(crabFactor(q)>1);assert.equal(layout,world.cells.join());saveGame()
`);
check(`
assert(world.city&&world.throne&&world.covers.some(a=>a.hp===1));
const q=world.enemies.find(m=>m.king);
player.grace=0;
world.ritual={index:3,rest:0};stepQueen(.01);world.ritual.cast.left=.01;stepQueen(.02);
assert.equal(world.covers.length,3);
const life=player.hp;
world.ritual={index:3,rest:0};stepQueen(.01);world.ritual.cast.left=.01;stepQueen(.02);
assert(player.hp<life);
for(let i=0;i<4;i++){
 world.ritual={index:i,rest:0};stepQueen(.01);assert.equal(world.ritual.cast.kind,i);
 assert(palaceRisk(world.ritual.cast,player))
 for(const scale of [1,.8]){
  const duration=scale*(i===3?2.45:1.85);
  const frame=u=>palacePhase({cast:{kind:i,duration,left:duration*(1-u)}}).id;
  assert.equal(frame(0),3*i);assert.equal(frame(.65),3*i+1);assert.equal(frame(.999),3*i+1);
  assert.equal(palacePhase({flash:{kind:i,left:.38}}).id,3*i+2);
 }
}
q.hp=1;stepQueen(.01);assert(q.furious);
for(const m of world.enemies){m.hp=0;rewardKill(m)}
for(let i=0;i<12;i++){
 assert.equal(refugeFrame(refugeBeats[i]),i);
 if(i)assert.equal(refugeFrame(refugeBeats[i]-.001),i-1)
}
q.deathTime=2.1;assert.equal(refugeFrame(q.deathTime),5);
assert(!audienceStep(0)&&!portalOpen());saveGame();
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(q.deathTime,2.1);assert.equal(refugeFrame(q.deathTime),5);
assert(!speaking()&&!portalOpen());
for(let j=0;j<80;j++)update(1/30);
assert(!speaking()&&!portalOpen());
update(.04);assert.equal(refugeFrame(q.deathTime),11);
assert(speaking()&&!portalOpen());
advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert(level===601&&world.dunes&&!world.city);
console.log('OK Cidade, seis formas, cobertura, recarga, quatro ataques, fúria e saída 601.');
`);
