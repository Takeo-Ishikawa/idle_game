const vm=require('node:vm'),open=require('./game.cjs'),save=new Map();
const check=s=>vm.runInContext(s,open(save,undefined,'?teste=1',class{naturalWidth=0}));
check(`
$('demoFloor').value=801;$('demoGo').listeners.click();rootSeed=42;prepareFloor();
turnAuto(false);assert(world.mines&&world.giant&&world.chapter===16);
assert.equal(new Set(world.enemies.map(e=>e.tatu)).size,6);
for(let k=0;k<6;k++){
 const m={id:0,tatu:k,hp:1,x:0,y:0},seen=new Set();
 trackStride(m,16);
 for(let j=1;j<=29;j++){m.x++;trackStride(m,16);seen.add(stridePose(m).frame)}
 assert.equal(seen.size,3)
}
const g=world.seams.find(s=>world.cells[s.id-2*s.d]&&world.cells[s.id-s.d]);
assert(g&&!world.cells[g.id]&&flood(world.cells,world.entry).depths[world.exit]>0);
const m=world.enemies.find(e=>e.tatu===2);
Object.assign(m,center(g.id-2*g.d),{cool:0});Object.assign(player,center(g.id-g.d),{grace:2});
oreStep(.02);assert.equal(m.roll.block,g.id);
oreStep(1.7);assert(world.cells[g.id]&&world.field[g.id]===g.n);assert(!openSeam(g.id));saveGame()
`);
check(`
assert(world.seams.some(s=>world.cells[s.id]));
Object.assign(player,center(world.exit));update(0);
assert(world.throne&&world.mines&&level===850);
const q=world.enemies.find(e=>e.king);
Object.assign(player,{x:456,y:425,grace:2});world.ritual={index:0,rest:0};northFight(q,.02);
assert.equal(world.ritual.cast.kind,0);
for(let i=0;i<65;i++)northFight(q,1/30);
assert(world.ritual.broken>0&&oreArmor(q)>1);
for(let k=1;k<4;k++){
 world.ritual={index:k,rest:0,sign:1};northFight(q,.01);assert.equal(world.ritual.cast.kind,k);
 northFight(q,3);assert(!world.ritual.cast)
}
assert(oreArmor(q)<.5);
q.hp=q.max*.48;northFight(q,.02);assert(q.furious);
for(const m of world.enemies)m.hp=0;
rewardKill(q);q.deathTime=2.3;assert(!portalOpen());saveGame()
`);
check(`
assert.equal(world.enemies.find(m=>m.king).deathTime,2.3);
for(let i=0;i<79;i++)update(1/30);
assert(speaking()&&!portalOpen());advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();
assert(portalOpen());Object.assign(player,center(world.exit));update(0);assert(level===851&&!world.mines);
console.log('OK Minas, seis ciclos, atalho por investida, recarga, quatro golpes, polo oposto, fúria e portal 851.')
`)
check(`
for(const furious of [false,true]){
 const q={x:456,y:312,furious};
 for(let k=0;k<4;k++){
  const cast=northCast(q,k,1),b={cast},seen=new Set();
  for(let i=0;i<100;i++){
   cast.left=cast.duration*(1-i/100);seen.add(ironFrame(b))
  }
  if(!k){cast.left=-.1;seen.add(ironFrame(b))}
  seen.add(ironFrame({impact:{kind:k,left:.42}}));
  assert.deepEqual([...seen].sort((a,b)=>a-b),[k*3,k*3+1,k*3+2])
 }
}
assert.equal(ironFrame({shield:1}),11);assert.equal(ironFrame({}),-1);
console.log('OK 12 poses do Rei em combate normal e em fúria.')
`)

check(`
$('demoFloor').value=850;$('demoGo').listeners.click();turnAuto(false);
const q=world.enemies.find(m=>m.king);world.ritual={index:2,rest:0};
northFight(q,.2);assert.equal(ironFrame(world.ritual),6);saveGame()
`);
check(`
assert.equal(ironFrame(world.ritual),6);const q=world.enemies.find(m=>m.king);northFight(q,1.29);assert.equal(ironFrame(world.ritual),7);
northFight(q,.15);assert.equal(ironFrame(world.ritual),8);saveGame()
`);
check(`
assert.equal(ironFrame(world.ritual),8);assert.equal(world.ritual.impact.spots.length,6);
northFight(world.enemies.find(m=>m.king),.43);assert.equal(ironFrame(world.ritual),-1);console.log('OK retomada da preparação, impacto e retorno')
`)
check(`
assert.equal(northBeats.length,12);
northBeats.forEach((t,i)=>{
 assert.equal(northFrame(t),i);
 if(i)assert.equal(northFrame(t-.001),i-1)
});
assert.equal(northFrame(4.8),11);
$('demoFloor').value=850;$('demoGo').listeners.click();turnAuto(false);
const q=world.enemies.find(m=>m.king);
q.hp=0;rewardKill(q);q.deathTime=1.81;
assert(!world.ritual&&!portalOpen()&&!speaking());saveGame()
`);
check(`
const q=world.enemies.find(m=>m.king);
assert.equal(northFrame(q.deathTime),4);
q.deathTime=4.8;assert(!audienceStep(0));assert(!portalOpen());
for(const e of world.enemies)e.hp=0;
assert(audienceStep(0));assert(speaking());assert(!portalOpen());
assert.equal($('audienceName').textContent,'Senhor do Norte');
console.log('OK 12 quadros, retomada da purificação, espera pelos guardas e diálogo do Senhor do Norte.')
`)
