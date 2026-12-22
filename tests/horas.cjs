const vm=require('node:vm'),open=require('./game.cjs'),save=new Map();
const check=s=>vm.runInContext(s,open(save,undefined,'?teste=1',class{naturalWidth=0}));
check(`
$('demoFloor').value=901;$('demoGo').listeners.click();turnAuto(false);
assert(world.clock&&world.giant&&world.chapter===18);
assert.equal(new Set(world.enemies.map(m=>m.scarab)).size,6);
for(let k=0;k<6;k++){
 const m={id:0,scarab:k,x:0,y:0,hp:1},frames=new Set();
 for(let x=0;x<26;x++){m.x=x;trackStride(m,18);frames.add([0,1,2,1][Math.floor(gaitState.get(m).phase*4)])}
 assert.equal(frames.size,3)
}
Object.assign(player,center(world.exit));update(0);assert.equal(level,950);
assert(world.clock&&world.throne);
const q=world.enemies.find(m=>m.king);
for(const m of world.enemies)m.cool=100;
Object.assign(player,{x:456,y:502,grace:10});
const m=world.enemies.find(e=>!e.king);Object.assign(m,{x:456,y:385});
world.ritual={index:2,rest:0};
hourFight(q,.01);assert.equal(world.ritual.cast.kind,2);hourFight(q,1.4);
assert.equal(world.orbs.length,6);
for(let i=0;i<44;i++)hourStep(1/30);
assert(!m.cracked);assert(world.orbs[0].hit);saveGame()
`);
check(`
assert(world.orbs[0].hit);
for(let i=0;i<46;i++)hourStep(1/30);
assert(world.ritual.open>0);assert(world.enemies.some(e=>e.cracked>0));
const q=world.enemies.find(m=>m.king);assert(hourArmor(q)>1);
q.hp=q.max*.4;
for(const kind of [0,1,3]){
 world.ritual={index:kind,rest:0};hourFight(q,.01);
 const c=world.ritual.cast;assert.equal(c.kind,kind);assert(q.furious);
 for(let i=0;i<120&&world.ritual.cast;i++)hourFight(q,1/30);
 if(kind===0)assert(c.hit);
 if(kind===1){hourFight(q,.02);assert(world.ritual.slow&&world.ritual.powder)}
 if(kind===3)assert.equal(c.beat,13)
}
q.hp=0;rewardKill(q);assert(!world.orbs.length);q.deathTime=2.7;saveGame()
`);
check(`
const q=world.enemies.find(m=>m.king);assert.equal(q.deathTime,2.7);
q.deathTime=4.8;assert(!audienceStep(0));
for(const m of world.enemies)m.hp=0;
audienceStep(0);assert(speaking());assert.equal($('audienceName').textContent,'Senhor das Horas');
advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();assert(portalOpen());
Object.assign(player,center(world.exit));update(0);assert.equal(level,951);assert(!world.clock&&world.festival);
console.log('OK Cidade, seis ciclos, reversão, pêndulo, quatro ataques, fúria, recarga e saída 951.')
`)
check(`
$('demoFloor').value=950;$('demoGo').listeners.click();turnAuto(false);
const q=world.enemies.find(m=>m.king);
assert.equal(tempoPose(null),-1);
for(const furious of [false,true])for(let k=0;k<4;k++){
 q.furious=furious;
 player.grace=10;
 const b=world.ritual={index:k,rest:0},seen=new Set();
 let tolls=0,prev;
 for(let i=0;i<150;i++){
  hourFight(q,1/30);
  seen.add(tempoPose(b));
  if(b.toll&&b.toll!==prev){prev=b.toll;tolls++}
  if(!b.cast)break
 }
 assert.deepEqual([...seen],[3*k,3*k+1,3*k+2]);
 assert.equal(tolls,k===3?13:0);
 hourFight(q,.34);assert.equal(tempoPose(b),-1)
}
world.ritual={index:3,rest:0};hourFight(q,1.15);assert.equal(tempoPose(world.ritual),10);saveGame()
`);
check(`
assert.equal(tempoPose(world.ritual),10);
const q=world.enemies.find(m=>m.king);
while(world.ritual.cast)hourFight(q,.02);
assert(world.ritual.toll.last);assert.equal(tempoPose(world.ritual),11);
q.hp=0;rewardKill(q);assert.equal(tempoPose(world.ritual),-1);
console.log('OK 12 poses, fúria, 13 badaladas, retorno, interrupção e recarga.')
`)
check(`
$('demoFloor').value=950;$('demoGo').listeners.click();turnAuto(false);
const king=world.enemies.find(e=>e.king);
assert.equal(hourBeats.length,12);
hourBeats.forEach((t,i)=>{assert.equal(hourFrame(t),i);if(i)assert.equal(hourFrame(t-.001),i-1)});
world.ritual={cast:hourCast(king,2)};
king.hp=0;rewardKill(king);assert(!world.ritual);king.deathTime=1.64;saveGame()
`);
check(`
const king=world.enemies.find(e=>e.king);
assert.equal(hourFrame(king.deathTime),4);
for(const e of world.enemies)e.hp=0;
king.deathTime=4.7;assert(!audienceStep(0));assert(!portalOpen());
for(let j=0;j<6;j++)update(1/30);
assert.equal(hourFrame(king.deathTime),11);assert(speaking());assert(king.rainTime>0);
console.log('OK 12 quadros do Senhor das Horas, retomada, chuva e diálogo.')
`)
