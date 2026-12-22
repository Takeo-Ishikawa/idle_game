const vm=require('node:vm'),open=require('./game.cjs'),save=new Map();
const check=s=>vm.runInContext(s,open(save,undefined,'?teste=1',class{naturalWidth=0}));
check(`
$('demoFloor').value=951;$('demoGo').listeners.click();turnAuto(false);
assert(world.festival&&world.giant&&world.chapter===19);
assert.equal(new Set(world.enemies.map(e=>e.fox)).size,6);
for(let k=0;k<6;k++){
 const m={id:0,fox:k,x:0,y:0,hp:1},frames=new Set();
 for(let x=0;x<31;x++){m.x=x;trackStride(m,19);frames.add([0,1,2,1][Math.floor(gaitState.get(m).phase*4)])}
 assert.equal(frames.size,3)
}
const a=world.altars[0];assert(a&&!world.cells[a.gate]);Object.assign(player,center(a.id));kindleFox();assert(!a.lit);
for(const m of world.enemies.slice(0,4)){m.hp=0;rewardKill(m)}
assert.equal(world.flames,3);kindleFox();assert(a.lit&&world.cells[a.gate]);assert.equal(world.flames,2);
assert(world.cells[a.gate-a.d]&&world.cells[a.gate+a.d]);
kindleFox();assert.equal(world.flames,2);saveGame()
`);
check(`
const a=world.altars[0];assert(a.lit&&world.cells[a.gate]&&world.field[a.gate]===a.n);
Object.assign(player,center(world.exit));update(0);assert.equal(level,1000);
assert(world.festival&&world.throne);assert.equal(world.flames,2);assert.equal(foxLights(),0);
const q=world.enemies.find(m=>m.king);
for(let n=0;n<=3;n++){
 if(n){world.flames=1;Object.assign(player,world.altars[n-1]);kindleFox()}
 assert.equal(foxLights(),n);
 assert(Math.abs(foxArmor(q)-(.69+n*.24))<.0001);
 for(let k=0;k<4;k++){
  player.grace=12;q.hp=n<2?q.max:q.max*.45;
  world.ritual={index:k,rest:0};foxFight(q,.02);
  const c=world.ritual.cast;assert.equal(c.kind,k);
  if(k===2)assert.equal(c.lamps.length,n<2?4:6);
  for(let j=0;j<120&&world.ritual.cast;j++)foxFight(q,1/30);
  assert(!world.ritual.cast);if(k===1)assert.equal(c.phase,3)
 }
}
assert(q.furious);world.ritual={index:2,rest:0};foxFight(q,.33);saveGame()
`);
check(`
assert.equal(foxLights(),3);assert.equal(world.ritual.cast.lamps.length,6);
const q=world.enemies.find(e=>e.king);q.hp=0;rewardKill(q);assert(!world.ritual);
q.deathTime=4.8;assert(!audienceStep(0));for(const e of world.enemies)e.hp=0;
audienceStep(0);assert(speaking());assert.equal($('audienceName').textContent,'Senhora das Travessias');
advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert.equal(level,1001);assert(!world.festival);
console.log('OK Festival, 6 raposas, passarela, recarga, 3 altares, 4 ataques, fúria, diálogo e portal 1001.')
`)
check(`
$('demoFloor').value=1000;$('demoGo').listeners.click();turnAuto(false);
const q=world.enemies.find(e=>e.king);
assert.equal(foxPose(null),-1);
for(const fury of [false,true])for(let k=0;k<4;k++){
 q.hp=q.max*(fury?.4:1);player.grace=12;
 const b=world.ritual={index:k,rest:0},seen=new Set();
 for(let j=0;j<150;j++){
  foxFight(q,1/30);
  const pose=foxPose(b);if(pose>=0)seen.add(pose);
  if(b.cast?.kind===1)assert.equal(pose,3+b.cast.phase);
  if(b.cast?.kind===2&&b.cast.left<=b.cast.duration*.28)assert.equal(pose,8);
  if(!b.cast)break
 }
 assert.deepEqual([...seen],[k*3,k*3+1,k*3+2]);
 foxFight(q,.4);assert.equal(foxPose(b),-1)
}
world.ritual={index:1,rest:0};foxFight(q,.9);
assert.equal(foxPose(world.ritual),4);saveGame()
`);
check(`
assert.equal(foxPose(world.ritual),4);
const q=world.enemies.find(e=>e.king);
foxFight(q,.8);assert.equal(foxPose(world.ritual),5);
q.hp=0;rewardKill(q);assert.equal(foxPose(world.ritual),-1);
console.log('OK 12 poses da Imperatriz, três cortes, fúria, recarga e interrupção.')
`)
check(`
$('demoFloor').value=1000;$('demoGo').listeners.click();turnAuto(false);
const q=world.enemies.find(e=>e.king);
assert.equal(foxBeats.length,12);
foxBeats.forEach((t,i)=>{assert.equal(foxFrame(t),i);if(i)assert.equal(foxFrame(t-.001),i-1)});
world.ritual={cast:foxCast(q,2)};q.hp=0;rewardKill(q);assert(!world.ritual);
q.deathTime=1.64;saveGame()
`);
check(`
const q=world.enemies.find(e=>e.king);
assert.equal(foxFrame(q.deathTime),4);assert(!speaking()&&!portalOpen());
for(const e of world.enemies)e.hp=0;
q.deathTime=4.7;assert(!audienceStep(0));assert(!portalOpen());
for(let j=0;j<6;j++)update(1/30);
assert.equal(foxFrame(q.deathTime),11);assert(speaking());
assert.equal($('audienceName').textContent,'Senhora das Travessias');
console.log('OK 12 poses da purificação, interrupção do ataque, recarga e diálogo.')
`)
