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
const originalMap=world,tiles=world.cells;
assert(!portalOpen());assert(world.enemies.length>100);
assert(world.enemies.every(m=>m.depth===depthAt(world,m.id)));
assert(world.enemies.some(m=>m.depth>=45));
assert(world.enemies.some(m=>m.depth<=5));
assert(world.enemies.every(m=>chamberRoute(world).depths[m.id]>0));
Object.assign(player,center(world.exit));update(.03);
assert.equal(level,50);assert(world.throne);assert.equal(world,originalMap);assert.equal(world.cells,tiles);
assert(!portalOpen());assert(world.enemies.some(m=>m.king));
for(const m of world.enemies){m.hp=0;rewardKill(m)}
world.passageGranted=true;assert(portalOpen());
Object.assign(player,center(world.exit));update(.03);
assert.equal(level,51);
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
assert.equal(level,51);assert.equal(raidBook.gems,12);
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
start(123);equipment.equipped.fill(null);refreshEquipmentBoosts();world.cells.fill(1);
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
for(let i=0;i<6000&&(!kills||level===1);i++)update(.03);
assert(level>1);assert(kills>0);
`)
run(`
start(91);
assert.deepEqual(inventory.filter(Boolean),[1]);
const found=missionState.drops;
const first=world.enemies[0];first.hp=0;
rewardKill(first);
assert.equal(inventory[1],2);assert.equal(missionState.drops,found+1);
assert.equal(lootEffects.length,2);render();
assert.equal(dropChance({}),.1);assert.equal(dropChance({brute:true}),.25);
assert.equal(dropChance({king:true}),1);assert.equal(dropChance({summoned:true}),0);
swordOptions.autoEquip=true;runSwordAutomation(1);
assert.equal(inventory[0],2);
assert(equipment.equipped.some(id=>id!==null));
assert(saveGame());
`);
run(`
assert(progress.foundSword);assert.equal(inventory[0],2);
assert(equipment.equipped.some(id=>id!==null));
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
assert(equipment.equipped.some(id=>id!==null));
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
run(`
start(31);equipment.equipped.fill(null);refreshEquipmentBoosts();slotLevels[0]=1;
for(const [i,roll] of [.1,.56,.83,.96,.999].entries()){
  const mods=rollLootMods({},()=>roll);
  assert.equal(tierOf(mods),i);
  assert(validMods([mods],[1]));
}
for(const odds of tierOdds)assert.equal(odds.reduce((a,b)=>a+b,0),100);
assert.equal(tierOf(rollLootMods({king:true},()=>0)),2);
assert.equal(tierOf(rollLootMods({brute:true},()=>.98)),4);
assert(!validMods([{power:25}],[1]));
assert(!validMods([{other:5}],[1]));
assert(!validMods([{guard:8}],[0]));
assert(!validMods([{coins:10,learning:10,stride:7,power:10,guard:5}],[1]));
inventory[1]=1;
swordMods[1]={haste:10,power:20,guard:10,crit:15};
protectedItems[1]=true;
assert.equal(bestSword(),1);assert.equal(bladeDamage(0),12);
equipBest(true);assert(protectedItems[0]);assert.equal(bladeDamage(0),14);
assert(Math.abs(swordDps(1,swordMods[0])-14*2*1.10*1.15)<.001);
player.grace=0;hurtHero(20,'teste');assert.equal(player.hp,82);
inventory[2]=1;swordMods[2]={learning:25,coins:20,stride:10};
chooseItem(2);assert.equal($('comparison').children.length,9);
chooseItem(0);assert.equal(dropAmount(100,1),120);assert.equal(dropAmount(100,2),125);
const previous=forgeRank();ranks[3]++;adjustSwords(previous);
assert.equal(inventory[0],2);assert.equal(swordMods[0].stride,10);
assert.equal(swordMods[2].guard,10);
assert(saveGame());
`)
run(`
assert.equal(swordMods[0].learning,25);assert.equal(swordMods[2].crit,15);
assert.equal(tierOf(swordMods[2]),4);assert(protectedItems[2]);
equipBest(true);assert.equal(swordMods[0].crit,15);
chooseItem(2);sellSword();assert.equal(inventory[2],0);assert.equal(tierOf(swordMods[2]),0);
const oldRandom=Math.random;
Math.random=()=>.999;
dropSword({king:true,x:100,y:100});
Math.random=oldRandom;
assert.equal(tierOf(swordMods[2]),4);assert.equal(lootEffects.at(-1).tier,4);
assert(saveGame());
`)
const legacy=JSON.parse(store.get(key));
legacy.version=15;delete legacy.swordMods;
store.set(key,JSON.stringify(legacy));
run(`
assert(swordMods.every(m=>tierOf(m)===0));
assert.equal(inventory[0],2);assert(protectedItems[0]);assert(saveGame());
`)
run(`
start(19);equipment.equipped.fill(null);refreshEquipmentBoosts();world.cells.fill(1);
const target={x:player.x+15,y:player.y,hp:400,max:400,hit:0};
world.enemies=[target];
swordMods[0]={crit:10,haste:15};
const damage=bladeDamage(0),random=Math.random;
Math.random=()=>.01;
for(let i=0;i<6;i++)stepSword(.03);
Math.random=random;
assert.equal(target.hp,400-2*damage);
assert(player.swing.phase>.40);
`)
const previousGame=JSON.parse(store.get(key));
previousGame.version=16;
previousGame.equipment={items:[0,1,2,3].map((rarity,i)=>({
  slot:i%3,id:i+1,set:0,rarity,level:3
})),equipped:[4,2,3],nextId:5,free:0,shards:51};
store.set(key,JSON.stringify(previousGame));
run(`
assert.equal(equipment.items.map(i=>i.rarity).join(','),'0,2,3,4');
assert.equal(equipment.equipped.join(','),'4,2,3');
assert.equal(equipment.shards,51);assert.equal(gearById(4).level,3);
assert(validEquipment(equipment));assert(!('free' in equipment));
assert.equal(tierOf(gearById(4).mods),4);
assert(saveGame());
`);
const migrated=JSON.parse(store.get(key)).equipment;
run(`
assert.equal(JSON.stringify(equipment),'${JSON.stringify(migrated)}');
equipment={items:[],equipped:[null,null,null],shards:100,nextId:1};
refreshEquipmentBoosts();start(42);
const gemCount=raidBook.gems;
const mob={x:player.x+24,y:player.y};
assert(!dropEquipment({...mob,summoned:true},()=>0));
assert.equal(dropEquipment(mob,()=>.99).rarity,4);
assert(!dropEquipment(mob,()=>.1));
assert(!dropEquipment({...mob,brute:true},()=>.25));
raidBook.keys[0]=1;enterRaid(0);assert(raid);assert(!dropEquipment({...mob,king:true},()=>0));finishRaid(false);
for(const [slot,roll] of [.01,.5,.99].entries()){
  const draws=[0,roll,0,.98];
  const piece=dropEquipment({...mob,king:true},()=>draws.shift()??0);
  assert.equal(piece.slot,slot);
  assert.equal(piece.rarity,4);
  assert.equal(tierOf(piece.mods),4);
  assert.equal(piece.mods.power,6);
}
assert.equal(raidBook.gems,gemCount);
$('gearOpen').listeners.click();
assert.equal($('gearInventory').children.length,4);
for(const id of [2,3,4]){
  gearSelection=id;paintEquipment();equipGear();
}
assert.equal(gearMods.power,18);assert.equal(gearMods.guard,12);
assert.equal(gearMods.crit,12);assert.equal(gearMods.haste,15);
assert.equal(completeGearSet(equipment.equipped.map(gearById)).name,'Vigia');
swordMods[0]={power:10,guard:12};
assert.equal(combinedMod('power'),28);
assert.equal(combinedMod('guard'),24);
assert.equal(bladeDamage(0),Math.round(12*1.28*1.66*1.2));
player.grace=0;hurtHero(50,'teste');assert.equal(player.hp,62);
const before=JSON.stringify(gearById(4).mods);
upgradeGear();assert.equal(gearById(4).level,2);
assert.equal(JSON.stringify(gearById(4).mods),before);
equipGear();assert.equal(gearMods.power,12);
equipGear();assert.equal(gearMods.power,18);
assert.equal(raidBook.gems,gemCount);assert(saveGame());
`);
run(`
assert.equal(gearMods.crit,12);
assert.equal(gearById(4).level,2);
$('gearOpen').listeners.click();gearSelection=4;gearConfirming=true;dismantleGear();
assert.equal(gearMods.crit,8);assert.equal(equipment.equipped[2],null);
$('gearClose').listeners.click();
for(let i=equipment.items.length;i<gearCapacity;i++)dropEquipment({king:true,x:90,y:90},()=>0);
const snapshot=JSON.stringify(equipment.items),shards=equipment.shards;
const spare=dropEquipment({king:true,x:90,y:90},()=>.95);
assert.equal(equipment.shards,shards+gearSalvageValue(spare));
assert.equal(JSON.stringify(equipment.items),snapshot);
assert(validEquipment(equipment));assert(saveGame());
`);
// A automação deve escolher o conjunto inteiro e respeitar configurações e menus.
run(`
start(12);slotLevels[0]=1;
function piece(id,slot,set,mods={},level=1){
  return {id,slot,set,mods,level,rarity:tierOf(mods)};
}
equipment={nextId:6,items:[piece(1,0,0),piece(2,1,0),piece(3,2,0),
  piece(4,0,1,{power:6}),piece(5,0,2,{coins:10})],
  equipped:[4,null,null],shards:0};
refreshEquipmentBoosts();
swordOptions.autoEquip=false;
runSwordAutomation(2);assert.equal(equipment.equipped.join(','),'4,,');
$('gearOpen').listeners.click();$('gearAuto').listeners.click();
runSwordAutomation(2);assert.equal(equipment.equipped.join(','),'4,,');
$('gearClose').listeners.click();
selected=0;runSwordAutomation(2);assert.equal(equipment.equipped.join(','),'4,,');selected=-1;
runSwordAutomation(1);assert.equal(equipment.equipped.join(','),'1,2,3');
assert(completeGearSet(equipment.equipped.map(gearById)));
const stable=lastSave;
runSwordAutomation(1);assert.equal(lastSave,stable);
equipment.items.push(piece(6,0,1,{power:22,haste:18,crit:16,guard:16}));
equipment.nextId=7;runSwordAutomation(1);
assert.equal(equipment.equipped.join(','),'6,2,3');
assert.equal(gearMods.crit,16);assert.equal(gearMods.guard,16);
assert(!completeGearSet(equipment.equipped.map(gearById)));
assert.equal(bestSword(),0);
`);
run(`
assert.equal(equipment.equipped.join(','),'6,2,3');assert.equal(gearMods.haste,18);
for(const [key,[,min,max]] of Object.entries(attributes)){
  equipment={nextId:3,items:[{id:1,slot:1,set:0,level:1,rarity:1,mods:{[key]:min}},
    {id:2,slot:1,set:0,level:1,rarity:1,mods:{[key]:max}}],equipped:[null,1,null],shards:0};
  refreshEquipmentBoosts();runSwordAutomation(1);
  assert.equal(equipment.equipped[1],2,key);
  assert.equal(gearMods[key],max);
  equipment.items[0].mods[key]=max;
  assert.equal(bestLoadout().equipped[1],2);
}
$('gearOpen').listeners.click();$('gearAuto').listeners.click();
equipment.items[0].level=20;
$('gearBest').listeners.click();assert.equal(equipment.equipped[1],1);
assert(!swordOptions.autoEquip);
$('gearClose').listeners.click();
`)
run(`
assert(!swordOptions.autoEquip);assert.equal(equipment.equipped[1],1);
swordOptions.autoEquip=true;inventory[1]=4;equipment.items[1].level=40;
const equippedBefore=equipment.equipped.join(','),before=inventory.slice();
const write=localStorage.setItem;localStorage.setItem=()=>{throw Error('falha de gravação')};
runSwordAutomation(1);localStorage.setItem=write;
assert.deepEqual(inventory,before);assert.equal(equipment.equipped.join(','),equippedBefore);
assert(!swordOptions.autoEquip);
`)
// Uma expedição completa com arma de teste, sem saltar salas ou mover a personagem.
store.clear();
run(`
leaveVisit();start(31);
assert(!revealMap);
$('miniMap').listeners.click();
const explored=visited.slice(),stats=$('atlasStats').textContent;
const chart=document.createElement('canvas');chart.clientWidth=chart.width;
drawChart(chart,false);
const normal=chart.toBuffer('image/png');
$('mapPlus').listeners.click();
$('mapReveal').listeners.click();
assert(revealMap);assert.equal(atlasCamera.zoom,1);
assert.equal(mapMarkers().enemies.length,world.enemies.length);
drawChart(chart,false);assert(!normal.equals(chart.toBuffer('image/png')));
drawMini();assert.deepEqual(visited,explored);
assert.equal($('atlasStats').textContent,stats);
assert(saveGame());assert(!localStorage.getItem(saveKey).includes('revealMap'));
$('mapReveal').listeners.click();
drawChart(chart,false);assert(normal.equals(chart.toBuffer('image/png')));
$('atlasClose').listeners.click();
const initialKeys=raidBook.keys.reduce((a,b)=>a+b);
const first=world,route=chamberRoute(world),seed=mapSeed;
assert.deepEqual(generate(seed,1).cells,world.cells);
assert.equal(route.queue.length,world.cells.reduce((a,b)=>a+b,0));
assert(world.length>100);
assert.equal(depthAt(world,world.entry),1);
const early=world.enemies[0],late=world.enemies.find(m=>m.depth>=46);
assert(early.max<late.max);assert(contactDamage(early)<contactDamage(late));
inventory[0]=35;refreshArmedSlots();auto=true;
for(let t=0;t<3000&&level<12;t++)update(.04);
assert.equal(world,first);assert.equal(mapSeed,seed);assert.equal(level,12);
assert.equal(world.checkpoint,11);assert.equal(raidBook.keys.reduce((a,b)=>a+b),initialKeys+2);
player.grace=0;hurtHero(maxLife()*2,'teste');
for(let i=0;i<100&&!visit;i++)update(.04);
assert(visit);assert.equal(level,11);assert.equal(cellAt(player.x,player.y),world.entry);
assert(saveGame());
`)
run(`
assert(visit);assert.equal(world.checkpoint,11);leaveVisit();
const original=world,entrance=world.entry;
assert(visited[entrance]);assert(world.enemies.some(m=>m.hp<=0));
for(let t=0;t<10000&&!world.throne;t++)update(.04);
assert.equal(world,original);assert.equal(level,50);assert(world.throne);assert(visited[entrance]);
assert.equal(world.cells[world.gate+world.cols],0);
assert(saveGame());
`)
run(`
assert(world.throne);assert.equal(level,50);
for(let t=0;t<4000&&level===50;t++)update(.04);
assert.equal(level,51);assert.equal(world.base,51);assert(world.forest);
const old=JSON.parse(localStorage.getItem(saveKey));
old.version=17;old.level=24;old.progress.highest=24;
const previous=throneRoom(50);
old.scene.world={cols:19,rows:13,cells:Array.from(previous.cells),exit:previous.exit,objects:[],enemies:[]};
old.scene.player={...tileCenter(previous.entry,19),dx:1,hp:100};
old.scene.visited=Array(19*13).fill(0);
localStorage.setItem(saveKey,JSON.stringify(old));
`)
run(`
assert.equal(level,24);assert(world.giant);assert.equal(world.checkpoint,24);
assert.equal(depthAt(world,cellAt(player.x,player.y)),24);assert.equal(inventory[0],35);
`)
console.log('Lyra OK')
