const vm=require('node:vm'),open=require('./game.cjs'),clock={now:1000000},db=new Map();
const play=code=>vm.runInContext(code,open(db,clock,'',class{naturalWidth=0}),{displayErrors:false});
play(`
start(77);
assert.equal(swordDamage(),12);assert.equal(typeof refineSword,"undefined");assert.equal(typeof applyXP,"undefined");assert.equal(typeof enterRaid,"undefined");
document.hidden=true;const before=JSON.stringify([gold,kills,player,timer]);
loop(999999);assert.equal(JSON.stringify([gold,kills,player,timer]),before);
window.listeners.pagehide()
`);
const key='laminas.save',base=JSON.parse(db.get(key));
for(const i of [3,4]){
 const old=structuredClone(base);
 Object.assign(old,{version:17,heroSkin:9,fairies:{highest:65,rubies:54},pet:{apples:34},raid:{i,origin:old.scene},offlineState:{time:clock.now},auto:true});
 old.ranks=Array(9).fill(3);old.raidBook={gems:0};
 db.set(key,JSON.stringify(old));clock.now+=86400000;
 play(`assert.equal(restoredVersion,17);assert.equal(heroSkin,9);
 assert.equal(highest,65);assert.equal(gold,${base.gold});
 assert.equal(typeof ranks,"undefined");
 for(const field of ['auto','pet','fairies','offlineState','luck','town','artifacts'])assert(!(field in JSON.parse(localStorage.getItem(saveKey))));
 update(.01);render()`);
 play(`assert.equal(restoredVersion,22);assert.equal(gold,${base.gold})`)
}
console.log('OK campanha ativa, espada, suspensão e migração v17.');
