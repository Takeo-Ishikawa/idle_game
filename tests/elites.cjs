const vm=require('node:vm'),open=require('./game.cjs'),store=new Map();
const check=code=>vm.runInContext(code,open(store,undefined,'?teste=1',class{naturalWidth=0}));
check(`
for(let c=0;c<20;c++){
 const map=expedition(123,c*50+1);
 let last=0;
 for(let z=0;z<6;z++){
   const a=formStats(c,z),b=formStats(c,z,true),mobs=map.enemies.filter(m=>m.zone===z);
   assert(a.max>last&&b.max===Math.round(a.max*1.25));last=a.max;
   assert(b.contact===Math.round(a.contact*1.25)&&b.value>a.value&&b.xpBase>a.xpBase);
   assert(mobs.some(isElite));
   const entry=formEntry(c*7+z,{kills:0});
   for(const m of mobs){
     const expected=isElite(m)?b:a;
     assert.equal(m.max,expected.max);assert.equal(contactDamage(m),expected.contact);
     assert.equal(m.value,expected.value);assert.equal(m.xpBase,expected.xpBase);
     assert.equal(attackPeriod(m,map),entry.period);
   }
 }
 for(const m of map.room.enemies.filter(m=>!m.king)){
   const a=formStats(c,m[species[c]]);
   assert.equal(m.max,a.max);assert.equal(contactDamage(m),a.contact)
 }
}
start(8);const elite=world.enemies.find(isElite),id=beastId(elite);
eliteCrown(elite);meetBeast(elite);openGuide();
$('guideKind').value='elite';guideRefresh();assert.equal($('guideList').children.length,1);
$('guideClose').listeners.click();elite.hp=0;rewardKill(elite);
const m=world.enemies.find(m=>beastId(m)===id&&!isElite(m));
assert(m);meetBeast(m);assert.equal(bestiary[id].hp,m.max);assert.equal(bestiary[id].eliteKills,1);
m.hp=Math.round(m.max*.4);saveGame()
`);
check(`
const e=world.enemies.find(isElite);assert.equal(e.hp,0);
assert.equal(bestiary[beastId(e)].eliteKills,1);
const m=world.enemies.find(m=>beastId(m)===beastId(e)&&!isElite(m));
assert.equal(m.hp,Math.round(m.max*.4));
console.log('OK 120 formas e 120 elites, contato, intervalo, guardas, filtro, abates e recarga')
`)
