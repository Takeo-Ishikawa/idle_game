const vm=require('node:vm'),open=require('./game.cjs'),store=new Map();
const check=s=>vm.runInContext(s,open(store,undefined,'?teste=1',class{naturalWidth=0}));
check(`
start(19);heroLevel=490;level=651;enterFloor();
assert(world.giant&&world.jade&&world.chapter===13);
assert.equal(new Set(world.enemies.map(m=>m.mantis)).size,6);
assert(world.enemies.every(m=>m.hp>0&&m.mantis===m.zone));
const n=world.enemies.find(m=>m.mantis===0);
Object.assign(player,center(n.id));n.wait=0;riceAmbush(.01);assert(n.ambush);
Object.assign(player,center(world.exit));update(0);
assert(level===700&&world.throne&&world.jade);
const q=world.enemies.find(m=>m.king);
Object.assign(player,{x:q.x+82,y:q.y,grace:0});
world.ritual={index:0,rest:0};stepQueen(.01);assert(jadeRisk(world.ritual.cast,player));
saveGame()
`);
check(`
assert(world.jade&&world.ritual.cast.kind===0);
const q=world.enemies.find(m=>m.king),hp=player.hp;
Object.assign(player,{x:q.x-90,y:q.y});
world.ritual.cast.left=.001;stepQueen(.01);assert.equal(player.hp,hp);assert(q.opening>0);
for(let i=0;i<4;i++){
 Object.assign(player,{x:q.x+82,y:q.y});
 world.ritual={index:i,rest:0};stepQueen(.01);
 const b=world.ritual;assert.equal(b.cast.kind,i);
 let count=0;
 while(b.cast&&count<5){
  assert(jadeRisk(b.cast,player));assert(Array.from({length:64},(_,k)=>({x:456+145*Math.cos(k*.1),y:312+145*Math.sin(k*.1)})).some(p=>!jadeRisk(b.cast,p)));
  for(const speed of [1,.82]){const duration=b.cast.duration*speed;const frame=(u,r=false)=>jadeFrame({...b.cast,duration,left:duration*(1-u)},false,r);assert.equal(frame(0),i*3);assert.equal(frame(.3,true),i*3+1);assert.equal(frame(.3),i*3);assert.equal(frame(.6),i*3+1);assert.equal(frame(.8,true),i*3+2);assert.equal(frame(.999),i*3+1);assert.equal(jadeFrame(b.cast,true),i*3+2)}
  b.cast.left=.001;stepQueen(.01);count++
 }
 assert.equal(count,[1,3,1,2][i])
}
assert(player.hp<hp);q.hp=1;stepQueen(.01);assert(q.furious);
for(const m of world.enemies){m.hp=0;rewardKill(m)}
for(let i=0;i<12;i++){
 assert.equal(harvestFrame(harvestBeats[i]),i);
 if(i)assert.equal(harvestFrame(harvestBeats[i]-.001),i-1)
}
q.deathTime=2.16;assert(!audienceStep(0)&&!portalOpen());saveGame();
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(q.deathTime,2.16);assert.equal(harvestFrame(q.deathTime),5);
for(let j=0;j<78;j++)update(1/30);
assert(!speaking()&&!portalOpen());update(.05);assert.equal(harvestFrame(q.deathTime),11);
assert(speaking());advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert(level===701&&world.steppe&&!world.jade);
console.log('OK Arrozais, emboscada, recarga, quatro ataques, esquiva, fúria, diálogo e saída para o 701.')
`)
