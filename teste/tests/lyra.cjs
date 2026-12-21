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
missionState.drops=3;$('missionMenu').showModal();collectMission(missions[1]);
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
// Simula uma partida da versão anterior com mochila cheia e melhorias distribuídas.
const key='laminas.lyra.teste.v1.save';
const old=JSON.parse(store.get(key));
old.version=13;
old.missionState={kills:20,merges:3,claimed:["fusoes-3"]};
old.slotLevels=[1,2,3,1,1,1,1,1];
old.gold=100;
old.inventory=Array(32).fill(1);
old.inventory[5]=4;
old.inventory[18]=6;
old.protectedItems=old.inventory.map((_,i)=>i===5);
store.set(key,JSON.stringify(old));
run(`
assert.equal(missionState.drops,3);assert(missionState.claimed.includes('armas-3'));
assert.equal(gold,140);assert.equal(slotLevels[0],3);
assert.equal(inventory[0],4);assert.equal(inventory.filter(Boolean).length,32);
assert(protectedItems[0]);assert.equal(armedSlots.length,1);
chooseItem(18);$('equipOne').listeners.click();assert.equal(inventory[0],6);
assert(protectedItems[18]);saveGame();
`);
run(`
assert.equal(gold,140);assert.equal(inventory[0],6);
start(123);world.cells.fill(1);
player.x=240;player.y=240;
for(const [dir,[dx,dy]] of [[0,1],[-1,0],[1,0],[0,-1]].entries()){
  player.swing=null;
  const mob=(d)=>({x:240+d*dx,y:240+d*dy,hp:100,max:100,hit:0});
  const front=mob(24),back=mob(-27),far=mob(60);
  world.enemies=[front,back,far];
  for(let i=0;i<5;i++)stepSword(.03);
  assert.equal(player.swing.dir,dir);assert.equal(front.hp,100);
  for(let i=0;i<11;i++)stepSword(.03);
  assert.equal(front.hp,100-totalPower());
  assert.equal(back.hp,100);assert.equal(far.hp,100);
}
player.swing=null;world.enemies=[{x:300,y:240,hp:100}];
ranks[4]=100;world.cells[cellAt(270,240)]=0;
stepSword(.03);assert(!player.swing);
world.cells.fill(1);world.ritual={seal:1};stepSword(.03);assert(!player.swing);
world.ritual=null;world.enemies=[];world.archive=true;
world.ink=[{a:{x:260,y:225},b:{x:260,y:270},age:.2,wet:1}];
for(let i=0;i<9;i++)advanceInk(.03,stepSword(.03));
assert.equal(world.ink.length,0);
start(15);auto=true;
for(let i=0;i<6000&&level===1;i++)update(.03);
assert(level>1);assert(kills>0);
`)
run(`
start(91);
assert.deepEqual(inventory.filter(Boolean),[1]);
const found=missionState.drops;
const first=world.enemies[0];first.hp=0;
rewardKill(first);
assert.equal(inventory[1],2);assert.equal(missionState.drops,found+1);
assert.equal(lootEffects.length,1);render();
assert.equal(dropChance({}),.1);assert.equal(dropChance({brute:true}),.25);
assert.equal(dropChance({king:true}),1);assert.equal(dropChance({summoned:true}),0);
swordOptions.autoEquip=true;runSwordAutomation(1);
assert.equal(inventory[0],2);
assert(saveGame());
`);
run(`
assert(progress.foundSword);assert.equal(inventory[0],2);
assert.equal(lootEffects.length,0);
const data=JSON.parse(localStorage.getItem(saveKey));
assert(!('purchases' in data));assert(!('autoMerge' in data.swordOptions));
assert(!('autoBuy' in data.swordOptions));assert(!('merges' in data.missionState));
enterRaid(0);assert.equal(dropChance({king:true}),0);finishRaid(false);
inventory.fill(1,1);protectedItems.fill(false);protectedItems[1]=true;
selected=2;
const cash=gold;
dropSword({king:true,x:100,y:200});
assert.equal(gold,cash+resale(1));assert.equal(inventory[0],2);
assert.equal(inventory[1],1);assert.equal(inventory[2],1);assert.equal(inventory[3],3);
protectedItems.fill(true);
const full=inventory.slice();
dropSword({king:true,x:100,y:200});assert.deepEqual(inventory,full);
sellSword();assert.deepEqual(inventory,full);
protectedItems[2]=false;sellSword();assert.equal(inventory[2],0);
selected=-1;chooseItem(4);chooseItem(5);
assert.equal(inventory[4],1);assert.equal(inventory[5],1);
level=50;enterFloor();const boss=world.enemies.find(m=>m.king);
boss.hp=0;rewardKill(boss);assert(inventory[2]>3);
const drops=missionState.drops;rewardKill(boss);assert.equal(missionState.drops,drops);
`);
console.log('Lyra OK')
