const vm=require('node:vm'),open=require('./game.cjs'),store=new Map();
const run=code=>vm.runInContext(code,open(store,undefined,'?teste=1',class{naturalWidth=0}));
run(`
start(9);level=500;enterFloor();
for(const m of world.enemies)m.hp=0;
world.passageGranted=true;Object.assign(player,center(world.exit));update(0);
assert(world.sea&&world.giant&&level===501);
assert(seaLights().length>2);
const lamp=world.lamps[0];Object.assign(player,center(lamp.id));turnTide(0,[lamp]);
assert.equal(world.lit,lamp.id);saveGame();
`);
run(`
assert(world.sea&&world.giant&&world.lightTime>0);
Object.assign(player,center(world.exit));update(0);
assert(world.sea&&world.throne&&level===550);
const q=world.enemies.find(m=>m.king);
assert.equal(seaLights().length,3);
const l=world.lamps[2];Object.assign(player,center(l.id));turnTide(0,[l]);
world.ritual={index:0,rest:0};stepQueen(.02);
assert(world.ritual.cast.bent&&q.open>0);saveGame()
`);
run(`
assert(world.ritual.cast.bent&&world.sea);
const q=world.enemies.find(m=>m.king);
for(let i=0;i<4;i++){
 world.lightTime=0;world.ritual={index:i,rest:0};stepQueen(.01);
 const c=world.ritual.cast;assert.equal(c.kind,i);
 for(const duration of [2,1.48]){
  const poseAt=u=>keeperPhase({cast:{...c,duration,left:duration*(1-u)}}).pose;
  assert.equal(poseAt(0),i*3);assert.equal(poseAt(.5),i*3+1);assert.equal(poseAt(.99),i*3+1);
  assert.equal(keeperPhase({flash:{...c,left:.36}}).pose,i*3+2);
 }
 assert(seaRisk(c,i===1?{x:q.x+96,y:q.y}:player));
}
q.hp=1;stepQueen(.1);assert(q.furious);
for(const m of world.enemies){m.hp=0;rewardKill(m)}
for(let i=0;i<12;i++){
 assert.equal(tideFrame(tideBeats[i]),i);
 if(i>0)assert.equal(tideFrame(tideBeats[i]-.001),i-1);
}
q.deathTime=2.4;assert(!audienceStep(.01)&&!portalOpen());saveGame()
`);
run(`
const q=world.enemies.find(m=>m.king);
assert.equal(q.deathTime,2.4);assert.equal(tideFrame(q.deathTime),6);assert(!portalOpen());
for(let j=0;j<71;j++)update(1/30);
assert(!speaking()&&!portalOpen());
update(.04);assert.equal(tideFrame(q.deathTime),11);
assert(speaking()&&!portalOpen());
advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert(level===551&&world.city&&world.giant);
console.log('OK Arquivo, luzes, retorno, quatro ataques, fúria, diálogo e saída do Farol.');
`);

