const vm=require('node:vm'),open=require('./game.cjs'),store=new Map();
const check=s=>vm.runInContext(s,open(store,undefined,'?teste=1',class{naturalWidth=0}));
check(`
start(33);heroLevel=455;level=601;enterFloor();
assert(world.giant&&world.dunes&&world.chapter===12);
assert.equal(new Set(world.enemies.map(m=>m.worm)).size,6);
assert(world.enemies.every(m=>Number.isFinite(m.hp)&&m.hp>0));
for(const quiet of [false,true]){
 const i=world.cells.findIndex((b,i)=>b&&mosaic(i)===quiet);
 Object.assign(player,center(i));vibration(.01,[],1);assert.equal(!world.noise,quiet)
}
Object.assign(player,center(world.exit));update(0);
assert(level===650&&world.throne&&world.dunes);
const q=world.enemies.find(m=>m.king),d=duneDrums()[0];
assert.equal(duneDrums().length,4);
Object.assign(player,{x:d.x+28,y:d.y});vibration(.01,[d],0);
assert(world.beat>0&&world.drum===d.id);
world.ritual={index:1,rest:0};stepQueen(.02);
assert(world.ritual.cast.diverted);saveGame();
`);
check(`
assert(world.dunes&&world.beat>0&&world.ritual.cast.diverted);
const q=world.enemies.find(m=>m.king);
Object.assign(player,{x:q.x,y:q.y+151});world.ritual.cast.left=.001;stepQueen(.02);
assert(q.exposed>0);world.beat=0;
for(let i=0;i<4;i++){
 Object.assign(player,{x:q.x+72,y:q.y});
 world.ritual={index:i,rest:0};stepQueen(.01);const c=world.ritual.cast;
 assert.equal(c.kind,i);assert(duneRisk(c,player));
 for(const speed of [1,.8]){const duration=c.duration*speed;const frame=u=>leviathanFrame({...c,duration,left:duration*(1-u)},false);assert.equal(frame(0),3*i);assert.equal(frame(.6),3*i+1);assert.equal(frame(.999),3*i+1);assert.equal(leviathanFrame(c,true),3*i+2)}
 c.left=.001;stepQueen(.02);if(i===1)assert(world.ritual.cast.repeat)
}
q.hp=1;stepQueen(.01);assert(q.furious);
for(const m of world.enemies){m.hp=0;rewardKill(m)}
for(let i=0;i<12;i++){
 assert.equal(roadFrame(roadBeats[i]),i);
 if(i)assert.equal(roadFrame(roadBeats[i]-.001),i-1)
}
q.deathTime=2.1;assert(!audienceStep(0)&&!portalOpen());saveGame();
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(q.deathTime,2.1);assert.equal(roadFrame(q.deathTime),5);
for(let j=0;j<80;j++)update(1/30);
assert(!speaking()&&!portalOpen());update(.04);assert.equal(roadFrame(q.deathTime),11);
assert(speaking());advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert(level===651&&world.jade&&!world.dunes);
console.log('OK Deserto, seis formas, vibração, tambor, recarga, quatro ataques, fúria, diálogo e saída 651.')
`)
