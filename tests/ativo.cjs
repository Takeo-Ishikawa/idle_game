const vm=require('node:vm'),open=require('./game.cjs'),clock={now:1000000},db=new Map();
const play=code=>vm.runInContext(code,open(db,clock,'',class{naturalWidth=0}),{displayErrors:false});
play(`
start(77);
assert.equal(armedSlots.length,1);
while(heroLevel<5)applyXP(xpNeeded());
assert.equal(armedSlots.length,2);
gold=12345;refineOrbit();assert.equal(armedSlots.length,2);assert(gold<12345);
switchTab(1);skillRows[8].button.listeners.click();assert.equal(ranks[8],1);
$('refund').listeners.click();$('refund').listeners.click();assert.equal(ranks[8],0);
switchTab(0);while(heroLevel<36)applyXP(xpNeeded());assert.equal(armedSlots.length,8);
for(let i=0;i<3;i++){
 raidBook.keys[i]=1;enterRaid(i);assert.equal(raid.i,i);raidReward();render();finishRaid(true);assert.equal(raid,null)
}
document.hidden=true;const before=JSON.stringify([gold,kills,xp,player,timer]);
loop(999999);assert.equal(JSON.stringify([gold,kills,xp,player,timer]),before);
window.listeners.pagehide()
`);
const key='laminas.save',base=JSON.parse(db.get(key));
for(const i of [3,4]){
 const old=structuredClone(base);
 Object.assign(old,{version:17,heroSkin:9,fairies:{highest:65,rubies:54},pet:{apples:34},raid:{i,origin:old.scene},offlineState:{time:clock.now},auto:true});
 old.ranks[4]=3;old.raidBook.keys.push(1,1);old.raidBook.levels.push(1,1);
 db.set(key,JSON.stringify(old));clock.now+=86400000;
 play(`assert.equal(restoredVersion,17);assert.equal(raid,null);assert.equal(heroSkin,9);
 assert.equal(highest,65);assert.equal(gold,${base.gold});assert.equal(xp,${base.xp});
 assert.equal(points,${base.points+3});assert.equal(ranks[4],0);assert.equal(raidTypes.length,3);
 for(const field of ['auto','pet','fairies','offlineState','luck','town','artifacts'])assert(!(field in JSON.parse(localStorage.getItem(saveKey))));
 update(.01);render()`);
 play(`assert.equal(restoredVersion,18);assert.equal(points,${base.points+3})`)
}
console.log('OK campanha ativa, órbita, pontos, dungeons, pausa e migração v17.');
