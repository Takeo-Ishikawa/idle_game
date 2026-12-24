const vm=require('node:vm'),open=require('./game.cjs'),store=new Map();
const check=s=>vm.runInContext(s,open(store,undefined,'?teste=1',class{naturalWidth=0}));
check(`
start(19);heroLevel=525;level=701;enterFloor();
assert(world.giant&&world.steppe&&world.chapter===14);
assert.equal(new Set(world.enemies.map(m=>m.bison)).size,6);
assert(world.enemies.every(m=>Number.isFinite(m.hp)&&m.hp>0&&m.bison===m.zone));
Object.assign(player,center(world.exit));update(0);
assert(level===750&&world.throne&&world.steppe);
const q=world.enemies.find(m=>m.king);
Object.assign(player,{x:q.x,y:q.y+80,grace:0});
world.ritual={index:0,rest:0};stepQueen(.01);const c=world.ritual.cast;assert(c.rod);assert.equal(c.active,0);c.left=.8;saveGame();
`);
check(`
const q=world.enemies.find(m=>m.king),hp=player.hp;
assert(world.steppe&&world.ritual.cast.rod);
Object.assign(player,{x:q.x+104,y:q.y});
for(let j=0;j<80;j++)stepQueen(1/60);
assert(q.shock>0);assert.equal(q.active,1);assert.equal(bisonArmor(q),2);assert.equal(player.hp,hp);
for(let j=0;j<240;j++)stepQueen(1/60);
assert(distance(q,center(q.id))<2);
for(let i=1;i<4;i++){
 Object.assign(player,{x:q.x+57,y:q.y});
 world.ritual={index:i,rest:0};stepQueen(.01);const b=world.ritual;
 assert.equal(b.cast.kind,i);assert(bisonRisk(b.cast,player));assert(Array.from({length:64},(_,k)=>({x:456+145*Math.cos(k*.1),y:312+145*Math.sin(k*.1)})).some(p=>!bisonRisk(b.cast,p)));
 let count=0;while(b.cast&&count<5){ b.cast.left=.001;stepQueen(.01);count++ }assert.equal(count,[0,3,1,3][i])
}
assert(player.hp<hp);q.hp=1;stepQueen(.01);assert(q.furious);
for(const m of world.enemies){m.hp=0;rewardKill(m)}
assert(!portalOpen());
for(let i=0;i<12;i++){
 assert.equal(rainFrame(rainBeats[i]),i);
 if(i)assert.equal(rainFrame(rainBeats[i]-.001),i-1)
}
q.deathTime=2.08;assert.equal(rainFrame(q.deathTime),5);saveGame();
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(q.deathTime,2.08);
for(let n=0;n<81;n++)update(1/30);
assert(!speaking()&&!portalOpen());
assert.equal(rainFrame(q.deathTime),11);update(.04);
assert(speaking());advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert(level===751&&world.marsh&&!world.steppe);
console.log('OK Estepe, seis formas, recarga, sobrecarga, esquiva, fúria, diálogo e saída para o 751.')
`)
check(`
for(const angry of [false,true]){
 const actor={x:456,y:312,furious:angry};
 for(let i=0;i<4;i++){
  const move=stormCast(actor,i);
  assert.equal(copperFrame(move),i*3);
  move.left=i===0?.92:move.duration*.4;
  assert.equal(copperFrame(move),i*3+1);
  assert.equal(copperFrame(move,true),i*3+2);
  if(!i){move.left=0;assert.equal(copperFrame(move),2)}
  if(i%2)assert.equal(copperFrame(stormCast(actor,i,1)),i*3+1)
 }
}
assert.equal(copperRects.length,12);assert.equal(thunderRects.length,8);
console.log('OK 12 poses e 8 efeitos do Patriarca, mira e fúria.')
`)
