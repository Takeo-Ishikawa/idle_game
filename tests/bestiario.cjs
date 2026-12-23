const vm=require('node:vm'),open=require('./game.cjs'),db=new Map();
const check=code=>vm.runInContext(code,open(db,undefined,'?teste=1',class{naturalWidth=0}));
check(`
assert.deepEqual(Object.keys(bestiary),[]);
const targets=world.enemies;
for(const m of targets)m.x+=5000;
scanBeasts();assert.equal(Object.keys(bestiary).length,0);
const m=targets[0];Object.assign(m,player,{hp:10,max:10});
const id=beastId(m);scanBeasts();assert.equal(bestiary[id].kills,0);
m.hp=0;rewardKill(m);assert.equal(bestiary[id].kills,1);start(58);
assert.equal(bestiary[id].kills,1);saveGame()
`);
check(`
assert.equal(Object.values(bestiary)[0].kills,1);
const ids=new Set();
for(let i=0;i<20;i++){
 $('demoFloor').value=i*50+1;$('demoGo').listeners.click();
 for(const m of world.enemies){
  const id=beastId(m);ids.add(id);
  assert.equal(id,i*7+m.zone);meetBeast(m);
  assert(Number.isFinite(bestiary[id].period))
 }
 Object.assign(player,center(world.exit));update(0);scanBeasts();
 const boss=world.enemies.find(e=>e.king);
 assert.equal(beastId(boss),i*7+6);ids.add(beastId(boss));
 assert.equal(bestiary[i*7+6].kills,0);
 assert(guideMoves(i).length>10)
}
assert.equal(ids.size,140);
$('demoFloor').value=1001;$('demoGo').listeners.click();
for(let i=1;i<=40;i++){
 const m={id:i,hp:15,max:15,monsterType:i};
 assert.equal(beastId(m),139+i);meetBeast(m)
}
assert.equal(Object.keys(bestiary).length,180);
for(let id=0;id<180;id++){assert(guideName(id));assert(guideSprite(id)[0])}
saveGame()
`);
check(`
assert.equal(Object.keys(bestiary).length,180);
const data=JSON.parse(localStorage.getItem(saveKey));delete data.bestiary;
localStorage.setItem(saveKey,JSON.stringify(data))
`);
check(`assert.equal(level,1001);assert.equal(Object.keys(bestiary).length,0);
assert.equal(Object.keys(readBestiary({0:{},900:{}})).length,0);
console.log('OK 180 registros, 20 chefes, abate, descoberta, salvamento e migração.')`)
