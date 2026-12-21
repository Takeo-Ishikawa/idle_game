const vm=require('vm'),open=require('./game.cjs'),store=new Map([['laminas.save','original']]);
function run(code){vm.runInContext(code,open(store))}
run(`
assert(visit);assert.equal(level,1);assert.equal(raidTypes.length,3);
enterCave();for(let i=0;i<160;i++)walkCamp(.035);
assert(!visit);
switchTab(1);switchTab(5);switchTab(0);
for(let i=0;i<4;i++){update(.03);render()}
player.grace=0;hurtHero(8,'teste');render();assert.equal(player.hp,92);saveGame();
`);
run(`
assert(!visit);assert.equal(player.hp,92);
player.grace=0;hurtHero(200,'teste');for(let i=0;i<105;i++)update(.03);assert(visit);assert.equal(player.hp,maxLife());saveGame()
`);
run(`
assert(visit);leaveVisit();
for(let i=0;i<3;i++){enterRaid(i);update(.03);render();finishRaid(false)}
for(const n of [1,50,51,100,101,150,151,200,201,250,251,300,301,350,351,400,401,450,451,500]){
 level=n;enterFloor(true);auto=true;
 for(let i=0;i<30;i++)update(.03);
 render();
}
assert.equal(localStorage.getItem('laminas.save'),'original')
`)
run(`
assert.equal(level,500);
level=1;enterFloor();auto=false;
for(const m of world.enemies){m.hp=0;rewardKill(m)}
Object.assign(player,center(world.exit));update(.03);
assert.equal(level,2);
assert.equal(raidBook.keys[0],1);
missionState.merges=3;$('missionMenu').showModal();collectMission(missions[1]);
assert.equal(raidBook.gems,10);$('missionMenu').close();
switchTab(1);points=5;skillRows[7].button.listeners.click();assert.equal(ranks[7],1);
$('refund').listeners.click();$('refund').listeners.click();assert.equal(points,5);
const now=Date.now();offlineState.lastSeenAt=now-3600000;settleOffline(now);collectOffline();
assert.equal(raidBook.gems,12);
paintRaids();paintLuck();paintChronicle();paintEquipment();
assert(saveGame());
`)
run(`
assert.equal(level,2);assert.equal(raidBook.gems,12);
assert.equal(skillNames.length,8);
const data=JSON.parse(localStorage.getItem(saveKey))
for(const key of ['town','pet','retinue','relics','bars','heroSkin','ownedHeroes','heroShards','heroUpgrades'])assert(!(key in data));
assert(!('buddy' in data.scene))
`)
console.log('Lyra OK')
