const vm=require('node:vm'),open=require('./game.cjs'),save=new Map();
const check=s=>vm.runInContext(s,open(save,undefined,'?teste=1',class{naturalWidth=0}));
check(`
$('demoFloor').value=851;$('demoGo').listeners.click();rootSeed=42;prepareFloor();turnAuto(false);
assert(world.sky&&world.chapter===17&&world.giant);
assert.equal(new Set(world.enemies.map(m=>m.owl)).size,6);
for(let k=0;k<6;k++){
 const m={id:0,owl:k,x:0,y:0,hp:1},seen=new Set();
 trackStride(m,17);
 for(let x=1;x<=27;x++){m.x=x;trackStride(m,17);seen.add(Math.floor(gaitState.get(m).phase*4))}
 assert.equal(seen.size,4)
}
const s=world.scopes.find(p=>world.cells[p.id-1]&&world.cells[p.id+1]);
assert(s);
const m=world.enemies.find(m=>m.owl===1);
Object.assign(m,center(s.id-1),{cool:0});Object.assign(player,center(s.id+1));
assert(skyCovered(m,player));owlStep(.02);assert(!m.watch);
Object.assign(player,s);owlStep(.02);assert(m.watch);
Object.assign(player,center(s.id+1));owlStep(.02);assert(!m.watch&&m.dazzled>0);
Object.assign(player,center(world.exit));update(0);
assert.equal(level,900);assert(world.throne&&world.sky);
const q=world.enemies.find(m=>m.king);Object.assign(player,{x:456,y:507});
let c=skyCast(q,0);assert(!skyRisk(c,player));assert(skyRisk(c,{x:456,y:390}));
c=skyCast(q,1);assert(skyRisk(c,player));
world.ritual={index:2,rest:0};skyFight(q,.54);assert(q.air);saveGame()
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(world.ritual.cast.kind,2);assert(q.air);skyFight(q,1);assert.equal(world.ritual.cast.step,1);
skyFight(q,1);assert(!q.air&&!world.ritual.cast);
q.hp=q.max*.45;skyFight(q,1.5);assert(q.furious);
const c=world.ritual.cast;
assert.equal(c.kind,3);assert.equal(c.copies.length,3);assert(c.copies.every(p=>distance(p,q)>100));
assert(skyRisk(c,c.copies[1]));assert(!skyRisk(c,q));saveGame()
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(world.ritual.cast.copies.length,3);skyFight(q,4);assert(skyArmor(q)>1);
for(const m of world.enemies)m.hp=0;
rewardKill(q);q.deathTime=2.5;assert(!portalOpen());saveGame()
`);
check(`
assert.equal(world.enemies.find(e=>e.king).deathTime,2.5);
for(let n=0;n<72;n++)update(1/30);
assert(speaking());assert.equal($('audienceName').textContent,'Senhora das Constelações');
advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert.equal(level,901);assert(!world.sky&&world.clock);
console.log('OK Observatório, seis voos, cobertura, mira, quatro ataques, fúria, recarga, diálogo e portal 901.')
`)
check(`
$('demoFloor').value=900;$('demoGo').listeners.click();turnAuto(false);
const q=world.enemies.find(m=>m.king);
for(const furious of [false,true]){
 q.furious=furious;
 for(let kind=0;kind<4;kind++){
  const cast=skyCast(q,kind),seen=new Set();
  for(let j=0;j<100;j++){
   cast.left=cast.duration*(1-j/100);
   seen.add(eyePose({cast}))
  }
  seen.add(eyePose({flash:{kind,life:.31}}));
  assert.deepEqual([...seen],[kind*3,kind*3+1,kind*3+2])
 }
}
assert.equal(eyePose(null),-1);
assert.equal(eyePose({cast:skyCast(q,2,1),flash:{kind:2,life:.3}}),8);
assert.equal(eyePose({cast:skyCast(q,2,1),flash:{kind:2,life:.1}}),6);
const o={x:456,y:312},p={x:456,y:752};
assert.equal(skyRayEnd(o,p).y,447);
world.ritual={index:1,rest:0};skyFight(q,.01);
world.ritual.cast.left=world.ritual.cast.duration*.5;
assert.equal(eyePose(world.ritual),4);saveGame()
`);
check(`
assert.equal(eyePose(world.ritual),4);
const q=world.enemies.find(m=>m.king);skyFight(q,1.2);
assert.equal(eyePose(world.ritual),5);skyFight(q,.32);assert.equal(eyePose(world.ritual),-1);
console.log('OK 12 poses, fúria, pouso entre mergulhos, recarga e limite dos feixes.')
`)
check(`
$('demoFloor').value=900;$('demoGo').listeners.click();turnAuto(false);
const q=world.enemies.find(m=>m.king);
assert.equal(starBeats.length,12);
starBeats.forEach((t,i)=>{assert.equal(starFrame(t),i);if(i)assert.equal(starFrame(t-.001),i-1)});
q.hp=0;rewardKill(q);q.deathTime=1.81;assert(!speaking()&&!portalOpen());saveGame()
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(starFrame(q.deathTime),4);q.deathTime=4.8;
assert.equal(starFrame(q.deathTime),11);assert(!audienceStep(0));
for(const e of world.enemies)e.hp=0;
audienceStep(0);assert(speaking());assert.equal($('audienceName').textContent,'Senhora das Constelações');
console.log('OK 12 quadros, retomada da purificação e guardas.')
`)
