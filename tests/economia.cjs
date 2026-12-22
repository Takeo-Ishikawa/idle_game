const vm=require('node:vm'),open=require('./game.cjs');
const store=new Map(),session=()=>open(store,undefined,'?teste=1',class{naturalWidth=0});
vm.runInContext(`
for(let c=0;c<16;c++){
 let hp=0,price=0,experience=0;
 for(let i=1;i<=49;i++){
   const d=c*50+i,next=corridorHP(d,false,0);
   assert(next>hp);assert(corridorHP(d,true,0)>next);hp=next;
 }
 for(let z=0;z<6;z++){
   const a=territoryPrize(c,z),b=territoryPrize(c,z,true);
   assert(a.value>price&&a.xpBase>experience);
   assert(b.value>a.value&&b.xpBase>a.xpBase);
   price=a.value;experience=a.xpBase;
 }
 const room=expedition(7,c*50+1).room;
 for(const m of room.enemies){
   const expected=territoryPrize(c,5,false,m.king?'boss':'guard');
   assert.equal(m.value,expected.value);assert.equal(m.xpBase,expected.xpBase);
 }
}
start(8);
const victim=world.enemies.find(e=>e.zone===0&&!e.brute&&!e.lucky);
const prior=gold;victim.hp=0;rewardKill(victim);
assert.equal(gold-prior,22);assert.equal(heroLevel,2);assert.equal(points,2);
saveGame()
`,session());
const key='teste-territorios.save',data=JSON.parse(store.get(key));
data.version=14;
const map=data.scene.world;
for(const m of [...map.enemies,...map.room.enemies]){delete m.xpBase;m.value=7}
Object.assign(map.enemies[0],{hp:50,max:100,lucky:true});
map.enemies[1].hp=0;
store.set(key,JSON.stringify(data));
vm.runInContext(`
const first=world.enemies[0];
assert.equal(first.hp,Math.round(first.max/2));assert.equal(world.enemies[1].hp,0);
assert.equal(first.max,Math.round(Math.ceil(corridorHP(first.depth,first.brute,stageReduction(world.petMode))*1.3)*resistance(first.zone)));
assert.equal(world.room.enemies.find(e=>e.king).xpBase,1200);
assert(world.enemies.every(e=>e.value>=22&&e.xpBase>=24));
saveGame()
`,session());
assertVersion();
function assertVersion(){require('node:assert').equal(JSON.parse(store.get(key)).version,16)}
console.log('OK economia dos dezesseis territórios, primeiro abate e migração de vida e prêmios.');
// Um salvamento v15 já traz xpBase. Fortalecer uma única vez, inclusive na câmara.
const prior=JSON.parse(store.get(key));
prior.version=15;
const outer=prior.scene.world;
Object.assign(outer.enemies[0],{zone:0,hp:25,max:100,lucky:false});
const boss=outer.room.enemies.find(e=>e.king);
Object.assign(boss,{hp:3000,max:12204});
store.set(key,JSON.stringify(prior));
for(let reload=0;reload<2;reload++)vm.runInContext(`
 const mob=world.enemies[0],queen=world.room.enemies.find(e=>e.king);
 assert.equal(mob.max,220);assert.equal(mob.hp,55);
 assert.equal(world.enemies[1].hp,0);
 assert.equal(queen.max,24408);assert.equal(queen.hp,6000);
 saveGame();
`,session());
console.log('OK migração da versão 15 e recarga sem duplicação.');
