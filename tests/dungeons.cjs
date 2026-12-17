const vm = require('vm');
const fs = require('fs');
const assert = require('node:assert/strict');
const {createCanvas,Image} = require('@napi-rs/canvas');

function element() {
  return {style:{},listeners:{},classList:{toggle(){}},hidden:true,children:[],
    append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},
    showModal(){this.open=true},close(){this.open=false},focus(){},setAttribute(){},addEventListener(name,handler){this.listeners[name]=handler}};
}
function openGame(savedStore = new Map(),clock) {
  const elements = new Map();
  const main = createCanvas(912,624);
  Object.assign(main,element());
  main.getBoundingClientRect = () => ({left:0,top:0,width:912,height:624});
  const window = element();
  const document = {
    hidden:false,
    listeners:{},
    addEventListener(name,handler){this.listeners[name]=handler;},
    querySelector: () => main,
    getElementById(id) {
      if (!elements.has(id)) elements.set(id,element());
      return elements.get(id);
    },
    createElement: tag => tag === 'canvas' ? createCanvas(912,624) : element()
  };
  const localStorage = {getItem:k=>savedStore.get(k)??null,setItem:(k,v)=>savedStore.set(k,v)};
  const context = vm.createContext({localStorage,console,document,window,crypto,assert,Image,requestAnimationFrame(){}});
  if(clock) context.Date=class extends Date {
    constructor(...args){super(...(args.length?args:[clock.now]));}
    static now(){return clock.now;}
  };
  const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
  vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
  return context;
}
const context = openGame();
vm.runInContext(`
start(12);inventory.fill(3,0,MAX_BLADES);refreshArmedSlots();
for(let i=0;i<5;i++){
 const old=world,loc=player,orig=raidBook.keys[i];$('dungeons').listeners.click();$('raidList').children[i].children[2].listeners.click();
 assert.equal(raid.i,i);assert.equal(raidBook.keys[i],orig-1);assert.equal(world.enemies.length,raidTarget[i]);
 assert.equal(world.cells.reduce((n,v)=>n+v,0),(COLS-2)*(ROWS-2));let n=0;for(;n<25000 && raid;n++)update(1/60); console.log("segundos",n/60);
 console.log(raidTypes[i],raidBook.levels[i],raid?.killed);assert.equal(raidBook.levels[i],2);assert.equal(raid,null);assert.equal(world,old);assert.equal(player,loc);
}
assert.ok(raidBook.gems>0);
raidBook.keys[2]=2;enterRaid(2);$('dungeons').listeners.click();assert.equal(raid,null);
enterRaid(2);
inventory.fill(0,0,MAX_BLADES);refreshArmedSlots();buddy.cooldown=100;
const maxHP=world.enemies.reduce((total,mob)=>total+mob.max,0);
assert.equal($('enemyHealthMeter').value,maxHP);
const invader=world.enemies[0];
Object.assign(invader,{x:player.x,y:player.y});
for(let i=0;i<100;i++)update(.05);
assert.equal(raid.i,2);assert.equal('hp' in player,false);
assert.equal($('enemyHealthMeter').value,maxHP);
$('dungeons').listeners.click();assert.equal(raid,null);
console.log('OK');
`,context);

const storage = new Map([
  ['laminas.pet.v1',JSON.stringify({level:25,apples:140,form:2,failures:1,schema:2})],
  ['laminas.fadas.v1',JSON.stringify({copies:[4,...Array(23).fill(0)],rubies:75,highest:6,day:'2025-01-01',free:1})],
  ['laminas.dungeons.v1',JSON.stringify({keys:[2,2,2,2,2],levels:[2,1,1,1,1],gems:30,next:0})],
  ['laminas.artefatos.v1',JSON.stringify({levels:[1,0,0,0,0,0],bars:800})]
]);
const session = openGame(storage);
vm.runInContext(`
  assert.equal(pet.level,25);assert.equal(fairies.rubies,75);
  assert.equal(bars,800);assert.equal(raidBook.gems,30);assert.equal(relics[0],1);
  start(12);level=8;enterFloor();
  gold=287;xp=10;points=4;purchases=3;ranks[0]=5;
  inventory.fill(5,0,MAX_BLADES);refreshArmedSlots();
  const firstEnemy=world.enemies[0];
  firstEnemy.hp-=7;update(0);
  assert.equal(portalOpen(),false);
  const explorationPosition={x:player.x,y:player.y};
  enterRaid(0);
  assert.equal(raid.origin.player.x,explorationPosition.x);
  // Use a nearby enemy so one kill is committed before closing the page.
  const target=world.enemies[0];
  Object.assign(target,{x:buddy.x,y:buddy.y,hp:1});buddy.cooldown=0;
  update(0);
  assert.equal(raid.killed,1);assert.equal(raidBook.keys[0],1);
  window.listeners.pagehide();
`,session);
const resumed = openGame(storage);
vm.runInContext(`
  assert.equal(level,8);assert.equal(raid.i,0);assert.equal(raid.killed,1);
  assert.equal(raidBook.keys[0],1);assert.equal(world.enemies.filter(m=>m.hp<=0).length,1);
  assert.equal(gold,299);assert.equal(xp,10);assert.equal(points,4);assert.equal(purchases,3);
  assert.equal(inventory[armedSlots[0]],5);assert.equal(ranks[0],5);
  for(let n=0;n<25000 && raid;n++)update(1/60);
  assert.equal(raid,null);assert.equal(raidBook.levels[0],3);assert.equal(gold,887);
  assert.equal(world.enemies[0].hp,world.enemies[0].max-7);assert.equal('hp' in player,false);
  assert.equal(world.cells.length,COLS*ROWS);assert.equal(visited.length,COLS*ROWS);
`,resumed);
vm.runInContext('gold=1;window.listeners.pagehide()',session);
const returned = openGame(storage);
vm.runInContext(`
  assert.equal(raid,null);assert.equal(raidBook.levels[0],3);assert.equal(gold,887);
  const before={bars,apples:pet.apples,rubies:fairies.rubies,keys:raidBook.keys[0]};
  const portal=center(world.exit);
  player.x=portal.x;player.y=portal.y;world.enemies.forEach(m=>m.hp=0);update(0);
  assert.equal(level,9);
  assert.equal(bars,before.bars+10);assert.equal(pet.apples,before.apples+10);
  assert.equal(fairies.rubies,before.rubies+10);assert.equal(raidBook.keys[0],before.keys+1);
`,returned);
const nextFloor = openGame(storage);
vm.runInContext(`
  assert.equal(level,9);assert.equal(portalOpen(),false);assert.equal(bars,810);
  assert.equal(raidBook.keys[0],2);assert.equal(raidBook.levels[0],3);
  level=50;enterFloor();switchTab(4);
  $('rebirthBtn').listeners.click();window.listeners.pagehide();
`,nextFloor);
const canceled = openGame(storage);
vm.runInContext(`
  assert.equal(level,50);assert.equal(bars,810);assert.equal(!!$('rebirthDialog').open,false);
  switchTab(4);$('rebirthBtn').listeners.click();
  $('rebirthConfirm').listeners.click();$('rebirthConfirm').listeners.click();
  assert.equal(level,25);assert.equal(bars,2085);
`,canceled);
vm.runInContext(`
  assert.equal(level,25);assert.equal(bars,2085);assert.equal(inventory[0],5);
  $('reset').listeners.click();window.listeners.pagehide();
`,openGame(storage));
const defeatedSave=new Map(storage);
const defeatedV9=JSON.parse(defeatedSave.get('laminas.save'));
defeatedV9.version=9;
defeatedV9.dead=true;
Object.assign(defeatedV9.scene.player,{hp:0,invulnerable:.5});
defeatedV9.scene.world.objects.push({id:20,x:72,y:72,kind:'heal',value:25});
defeatedSave.set('laminas.save',JSON.stringify(defeatedV9));
vm.runInContext(`
  assert.equal(level,25);assert.equal(paused,false);assert.equal(bars,2085);
  assert.equal($('overlay').hidden,true);
  assert.equal('hp' in player,false);assert.equal('invulnerable' in player,false);
  assert.ok(!world.objects.some(o=>o.kind==='heal'));
  const migrated=JSON.parse(localStorage.getItem(saveKey));
  assert.equal(migrated.version,11);assert.equal('dead' in migrated,false);
  assert.equal('hp' in migrated.scene.player,false);

  start(2);angle=0;
  const hit=bladeAt(0);
  world.enemies=[{id:START,...hit,hp:100,max:100,hit:0,brute:false,value:7},
    {id:START,...hit,hp:-12,max:20,hit:0,brute:false,value:7}];
  buddy.cooldown=2;
  update(0);
  const expected=100-bladeDamage(0);
  assert.equal(world.enemies[0].hp,expected);
  assert.equal($('enemyHealthMeter').max,120);
  assert.equal($('enemyHealthMeter').value,expected);
  assert.equal($('enemyHealthValue').textContent,expected+' / 120');
  $('reset').listeners.click();$('overlayButton').onclick();
  assert.equal($('overlay').hidden,true);
  assert.equal(level,1);assert.equal(bars,2085);
`,openGame(defeatedSave));

const previousSave=new Map(storage);
const old=JSON.parse(previousSave.get('laminas.save'));
old.version=1;
delete old.slotLevels;
old.gold=150;
old.inventory[6]=3;
previousSave.set('laminas.save',JSON.stringify(old));
const migrated=openGame(previousSave);
vm.runInContext(`
  assert.equal(gold,150);assert.equal(inventory[6],3);
  assert.equal(slotLevels.join(','),'1,1,1,1,1,1,1,1');
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
  $('upgradeSlots').listeners.click();slotRows[6].button.listeners.click();
  assert.equal(gold,110);assert.equal(slotLevels[6],2);
`,migrated);
vm.runInContext(`
  assert.equal(gold,110);assert.equal(inventory[6],3);
  assert.equal(slotLevels.join(','),'1,1,1,1,1,1,2,1');
`,openGame(previousSave));
console.log('OK: migração, retomada da dungeon, portal, renascimento, recuperação de salvamento antigo e proteção contra gravação de uma aba antiga.');

const missionSave=new Map(previousSave);
const v2=JSON.parse(missionSave.get('laminas.save'));
v2.version=2;
delete v2.missionState;
v2.kills=24;
Object.assign(v2.pet,{level:24,apples:500,form:1});
v2.fairies.highest=4;
v2.raidBook.levels.fill(1);
v2.raidBook.keys.fill(2);
missionSave.set('laminas.save',JSON.stringify(v2));
const adventurer=openGame(missionSave);
vm.runInContext(`
  assert.equal(missionState.kills,24);
  assert.equal(slotLevels[6],2);
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
  const rowFor=id=>missionRows.find(row=>row.mission.id===id);
  const claim=id=>rowFor(id).button.listeners.click();
  $('missions').listeners.click();
  assert.equal($('missionMenu').open,true);
  assert.equal(rowFor('abates-25').bar.value,24);
  assert.equal(rowFor('abates-25').button.disabled,true);
  claim('abates-25');
  assert.equal(missionState.claimed.length,0);
  $('missionClose').listeners.click();

  level=4;enterFloor();
  world.enemies=[{id:START,x:buddy.x,y:buddy.y,hp:1,max:1,hit:0,brute:false,value:7}];
  buddy.cooldown=0;update(0);
  assert.equal(missionState.kills,25);
  for(let i=0;i<3;i++){
    const a=MAX_BLADES+i*2,b=a+1;
    inventory[a]=inventory[b]=1;
    itemButtons[a].listeners.click();itemButtons[b].listeners.click();
  }
  assert.equal(missionState.merges,3);
  switchTab(2);
  const originalRandom=Math.random;Math.random=()=>0;
  $('petFeed').listeners.click();Math.random=originalRandom;
  assert.equal(missionProgress().forms,1);

  world.enemies.forEach(m=>m.hp=0);Object.assign(player,center(world.exit));update(0);
  assert.equal(missionProgress().floor,5);
  inventory.fill(5,0,MAX_BLADES);refreshArmedSlots();
  enterRaid(2);$('dungeons').listeners.click();
  assert.equal(missionProgress().raids,0);
  enterRaid(2);
  for(let n=0;n<25000 && raid;n++)update(1/60);
  assert.equal(missionProgress().raids,1);
  assert.equal(missionProgress().kills,35);
  assert.equal($('missions').textContent,'Missões (5)');
  $('missions').listeners.click();
  assert.equal(rowFor('formas-1').button.textContent,'Coletar');
  assert.equal(rowFor('dungeons-10').bar.value,1);
`,adventurer);

const staleAdventurer=openGame(missionSave);
vm.runInContext(`
  const beforeGems=raidBook.gems,beforeRubies=fairies.rubies;
  const persist=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota');};
  claim('abates-25');
  assert.equal(raidBook.gems,beforeGems);
  assert.equal(missionState.claimed.length,0);
  assert.match($('missionNotice').textContent,/Tente coletar novamente/);
  localStorage.setItem=persist;
  claim('abates-25');claim('abates-25');
  claim('fusoes-3');
  assert.equal(raidBook.gems,beforeGems+10);assert.equal(fairies.rubies,beforeRubies+10);
  assert.equal(rowFor('abates-25').button.textContent,'Coletada');
  assert.equal($('missions').textContent,'Missões (3)');
`,adventurer);
vm.runInContext(`
  const gemsInStaleTab=raidBook.gems;
  $('missions').listeners.click();
  collectMission(missions.find(m=>m.id==='abates-25'));
  assert.equal(missionState.claimed.length,0);
  assert.equal(raidBook.gems,gemsInStaleTab);
  assert.match($('missionNotice').textContent,/salvamento mais recente/);
`,staleAdventurer);
vm.runInContext(`
  const receivedGems=raidBook.gems;
  const receivedRubies=fairies.rubies;
  $('missions').listeners.click();
  const abates=missionRows.find(row=>row.mission.id==='abates-25');
  assert.equal(abates.button.textContent,'Coletada');
  abates.button.listeners.click();
  assert.equal(raidBook.gems,receivedGems);
  assert.equal(fairies.rubies,receivedRubies);
  assert.equal(missionState.claimed.join(','),'abates-25,fusoes-3');
  $('missionClose').listeners.click();
  start(12);
  assert.equal(missionState.kills,35);
  assert.equal(missionState.merges,3);
  assert.equal(missionState.claimed.length,2);
  assert.equal(missionProgress().floor,5);
  assert.equal(missionProgress().forms,1);
  assert.equal(missionProgress().raids,1);
`,openGame(missionSave));
console.log('OK: cinco tipos de missão, migração, progresso cumulativo, coleta única, recarga e reversão de falha de gravação.');

const offlineStorage=new Map();
const initialTime=Date.UTC(2026,11,9,12);
const clock={now:initialTime};
const away=openGame(offlineStorage,clock);
vm.runInContext(`
  assert.equal(offlineState.pending.minutes,0);
  assert.equal($('offlineMenu').open,undefined);
  level=8;enterFloor();ranks[2]=10;
  $('pause').listeners.click();
  document.hidden=true;document.listeners.visibilitychange();
`,away);
clock.now+=150*60_000;
vm.runInContext(`
  loop(100);
  window.listeners.pagehide();
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).offlineState.lastSeenAt,Date.UTC(2026,11,9,12));
`,away);
const returnedOffline=openGame(offlineStorage,clock);
vm.runInContext(`
  assert.equal($('offlineMenu').open,true);
  assert.match($('offlineTime').textContent,/2 h 30 min acumulados/);
  assert.equal(offlineState.pending.gold,1800);
  assert.equal(offlineState.pending.xp,900);
  assert.equal($('offlineRewards').children.map(row=>row.children[1].textContent).join(','),'1.800,900,30,5,7');
  assert.equal(gold,12);assert.equal(xp,0);
  $('offlineLater').listeners.click();
  assert.equal($('offlineMenu').open,false);
  assert.equal($('offlineOpen').hidden,false);
`,returnedOffline);
clock.now+=15_000;
const collection=openGame(offlineStorage,clock);
vm.runInContext(`
  assert.equal($('offlineMenu').open,true);
  assert.equal(offlineState.pending.minutes,150);
  const fakeSetItem=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota');};
  $('offlineCollect').listeners.click();
  assert.equal(offlineState.pending.minutes,150);
  assert.equal(gold,12);assert.equal(xp,0);assert.equal(heroLevel,1);assert.equal(points,1);
  assert.equal(pet.apples,10);assert.equal(raidBook.gems,0);assert.equal(fairies.rubies,25);
  assert.match($('offlineNotice').textContent,/Tente coletar novamente/);
  localStorage.setItem=fakeSetItem;
  $('offlineCollect').listeners.click();$('offlineCollect').listeners.click();
  assert.equal(offlineState.pending.minutes,0);
  assert.equal(gold,1812);assert.equal(xp,120);assert.equal(heroLevel,11);assert.equal(points,11);
  assert.equal(pet.apples,40);assert.equal(raidBook.gems,5);assert.equal(fairies.rubies,32);
  assert.equal(paused,true);assert.equal(level,8);
`,collection);
vm.runInContext(`
  $('offlineOpen').listeners.click();$('offlineCollect').listeners.click();
  assert.equal(offlineState.pending.minutes,150);assert.equal(gold,12);
  assert.match($('offlineNotice').textContent,/salvamento mais recente/);
`,returnedOffline);
vm.runInContext(`
  assert.equal(offlineState.pending.minutes,0);
  assert.equal(gold,1812);assert.equal(raidBook.gems,5);
  assert.equal($('offlineOpen').hidden,true);
`,openGame(offlineStorage,clock));

const cappedClock={now:initialTime};
const capped=openGame(new Map(),cappedClock);
const hide="document.hidden=true;document.listeners.visibilitychange()";
const unhide="document.hidden=false;document.listeners.visibilitychange()";
vm.runInContext(hide,capped);
cappedClock.now+=59_999;
vm.runInContext(unhide,capped);
vm.runInContext("assert.equal(offlineState.pending.minutes,0)",capped);
vm.runInContext(hide,capped);
cappedClock.now+=7*60*60_000;
vm.runInContext(unhide,capped);
vm.runInContext("assert.equal(offlineState.pending.minutes,420);$('offlineLater').listeners.click();",capped);
vm.runInContext(hide,capped);
cappedClock.now+=10*60*60_000;
vm.runInContext(unhide,capped);
vm.runInContext(`
  assert.equal(offlineState.pending.minutes,480);
  assert.equal(offlineState.pending.gold,2400);
  $('offlineCollect').listeners.click();
  assert.equal(gold,2412);
  const anchor=offlineState.lastSeenAt;
  settleOffline(anchor-3600000);
  assert.equal(offlineState.lastSeenAt,anchor);
  assert.equal(offlineState.pending.minutes,0);
`,capped);


const lifecycleClock={now:initialTime};
const lifecycle=openGame(new Map(),lifecycleClock);
vm.runInContext("$('pause').listeners.click();",lifecycle);
for(let i=1;i<=31;i++){
  lifecycleClock.now+=2000;
  vm.runInContext('loop('+i*2000+');',lifecycle);
}
vm.runInContext("assert.equal(offlineState.pending.minutes,0);window.listeners.pagehide();",lifecycle);
lifecycleClock.now+=3*60_000;
vm.runInContext(`
  window.listeners.pageshow();
  assert.equal($('offlineMenu').open,true);
  assert.equal(offlineState.pending.minutes,3);
  assert.equal(paused,true);
  $('offlineLater').listeners.click();
`,lifecycle);
lifecycleClock.now+=120_000;
vm.runInContext(`
  loop(185_000);
  assert.equal(offlineState.pending.minutes,5);
  assert.equal($('offlineMenu').open,true);
  assert.equal(offlineRewards(offlineState.pending).apples,1);
`,lifecycle);

const olderStorage=new Map(offlineStorage);
const v3=JSON.parse(olderStorage.get('laminas.save'));
v3.version=3;
delete v3.offlineState;
olderStorage.set('laminas.save',JSON.stringify(v3));
clock.now+=14*60*60_000;
vm.runInContext(`
  assert.equal(offlineState.pending.minutes,0);
  assert.equal(gold,1812);
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
`,openGame(olderStorage,clock));
console.log('OK: ganhos offline, aba em segundo plano, adiamento, coleta única, limite, migração e falha de gravação.');

const gearStorage=new Map();
const gearClock={now:initialTime};
const gearSession=openGame(gearStorage,gearClock);
vm.runInContext(`
  const clickGear=id=>$(id).listeners.click();
  clickGear('gearOpen');
  assert.equal($('gearLock').hidden,false);
  assert.equal($('gearContent').hidden,true);
  clickGear('gearSummon');assert.equal(equipment.items.length,0);
  clickGear('gearClose');
  level=10;enterFloor();
  clickGear('gearOpen');
  const normalDamage=bladeDamage(0);
  assert.equal($('gearLock').hidden,true);
  assert.equal($('gearSummon').textContent,'Invocar grátis · 3');
  const originalRandom=Math.random;
  Math.random=()=>0;
  for(let i=0;i<3;i++){
    clickGear('gearSummon');clickGear('gearEquip');
  }
  assert.equal(equipment.items.map(item=>item.slot).join(','),'0,1,2');
  assert.equal(equipment.free,0);
  assert.equal(raidBook.gems,0);
  clickGear('gearSummon');assert.equal(equipment.items.length,3);
  assert.match($('gearSet').textContent,/Vigia ativo/);
  assert.ok(Math.abs(equipmentBoosts[0]-1.344)<1e-9);
  assert.ok(bladeDamage(0)>normalDamage);

  raidBook.gems=30;
  const nextRandom=[.1,.5,.999];
  Math.random=()=>nextRandom.shift();
  clickGear('gearSummon');
  Math.random=originalRandom;
  const spare=equipment.items.at(-1);
  assert.equal(spare.slot,0);assert.equal(spare.set,1);assert.equal(spare.rarity,3);
  assert.equal(raidBook.gems,20);
  assert.equal($('gearUpgrade').disabled,true);
  clickGear('gearUpgrade');assert.equal(spare.level,1);
  clickGear('gearEquip');
  assert.equal(equipment.equipped[0],spare.id);
  assert.equal(equipmentBoosts[1],1.22);
  assert.equal(dropAmount(100,1),122);
  assert.doesNotMatch($('gearSet').textContent,/Vigia ativo/);

  clickGear('gearAskDismantle');clickGear('gearCancel');clickGear('gearConfirm');
  assert.equal(equipment.shards,0);assert.equal(equipment.items.length,4);
  clickGear('gearAskDismantle');
  const write=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota');};
  clickGear('gearConfirm');
  assert.equal(equipment.equipped[0],spare.id);
  assert.equal(equipment.shards,0);assert.equal(equipment.items.length,4);
  localStorage.setItem=write;
  clickGear('gearConfirm');clickGear('gearConfirm');
  assert.equal(equipment.equipped[0],null);
  assert.equal(equipment.shards,64);assert.equal(equipment.items.length,3);

  $('gearInventory').children[0].listeners.click();
  clickGear('gearEquip');clickGear('gearUpgrade');
  assert.equal(equipment.items[0].level,2);
  assert.equal(equipment.shards,54);assert.equal(gearSalvageValue(equipment.items[0]),18);
  assert.ok(Math.abs(equipmentBoosts[0]-1.368)<1e-9);
  clickGear('gearClose');
  level=50;enterFloor();switchTab(4);
  $('rebirthBtn').listeners.click();$('rebirthConfirm').listeners.click();
  assert.equal(level,25);assert.equal(equipment.items[0].level,2);
  assert.equal(equipment.shards,54);
`,gearSession);
vm.runInContext(`
  assert.equal(level,25);assert.equal(raidBook.gems,20);
  assert.equal(equipment.items[0].level,2);
  assert.equal(equipment.equipped.join(','),'1,2,3');
  assert.equal(equipment.shards,54);
  assert.ok(Math.abs(equipmentBoosts[0]-1.368)<1e-9);
  start(123);
  assert.equal(equipment.equipped.join(','),'1,2,3');
  assert.equal(gearUnlocked(),true);
`,openGame(gearStorage,gearClock));

const priorGearSave=new Map(gearStorage);
const previousVersion=JSON.parse(priorGearSave.get('laminas.save'));
previousVersion.version=4;
delete previousVersion.equipment;
previousVersion.offlineState.pending={minutes:2,gold:24,xp:12};
priorGearSave.set('laminas.save',JSON.stringify(previousVersion));
vm.runInContext(`
  const persisted=JSON.parse(localStorage.getItem(saveKey));
  assert.equal(persisted.version,11);
  assert.equal(equipment.items.length,0);
  assert.equal(equipment.free,3);
  assert.equal(persisted.offlineState.pending.minutes,2);
  assert.equal(raidBook.gems,20);
`,openGame(priorGearSave,gearClock));
console.log('OK: três tipos de equipamento, raridades, bônus no combate, compra, desmontagem, melhoria, renascimento e migração.');

const chronicleStorage=new Map();
const chronicleClock={now:initialTime};
const chronicleGame=openGame(chronicleStorage,chronicleClock);
vm.runInContext(`
  const press=id=>$(id).listeners.click();
  const claimTrack=i=>milestoneRows[i].button.listeners.click();
  const open=()=>press('chronicleOpen');
  const close=()=>press('chronicleClose');
  const damageBefore=bladeDamage(0);
  open();
  assert.equal($('titleClaim').disabled,true);
  assert.equal($('titleFloorBar').value,1);
  assert.equal($('titleSwordBar').value,1);
  close();

  level=5;enterFloor();open();
  assert.equal($('titleFloorBar').value,5);
  press('titleClaim');assert.equal(chronicle.title,0);assert.equal(raidBook.gems,0);
  close();
  ranks[3]=1;gold=200;
  press('buy');press('buy');
  assert.equal(chronicle.sword,2);
  const purchasesAtRankTwo=inventory.flatMap((rank,i)=>i>=MAX_BLADES && rank===2?[i]:[]);
  itemButtons[purchasesAtRankTwo[0]].listeners.click();
  itemButtons[purchasesAtRankTwo[1]].listeners.click();
  assert.equal(chronicle.sword,3);

  open();
  assert.equal($('titleClaim').disabled,false);
  assert.equal($('titleSwordBar').value,3);
  const write=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota');};
  press('titleClaim');
  assert.equal(chronicle.title,0);assert.equal(raidBook.gems,0);
  assert.equal(chronicleBoosts[0],1);
  localStorage.setItem=write;
  press('titleClaim');press('titleClaim');
  assert.equal(chronicle.title,1);assert.equal(raidBook.gems,15);
  assert.match($('currentTitle').textContent,/Batedor das Ruínas/);
  assert.equal($('titleClaim').disabled,true);
  claimTrack(0);claimTrack(0);claimTrack(3);
  assert.equal(raidBook.gems,35);
  assert.equal(chronicle.milestones.join(','),'1,0,0,1');
  assert.equal(chronicleBoosts[0],1.18);
  assert.ok(bladeDamage(0)>damageBefore);
  assert.equal(dropAmount(100,1),108);
  close();

  gainXP(168);
  assert.equal(heroLevel,5);assert.equal(chronicle.hero,5);
  inventory.fill(5,0,MAX_BLADES);refreshArmedSlots();
  enterRaid(2);press('dungeons');
  assert.equal(completedRaids(),0);
  raidBook.keys[2]=1;
  enterRaid(2);
  for(let n=0;n<25000 && raid;n++)update(1/60);
  assert.equal(completedRaids(),1);
  open();
  const gemBalance=raidBook.gems;
  claimTrack(1);claimTrack(2);
  assert.equal(raidBook.gems,gemBalance+20);
  assert.equal(chronicle.milestones.join(','),'1,1,1,1');
  assert.equal(chronicleBoosts[2],1.08);
  assert.equal(dropAmount(100,2),108);
  assert.equal(chronicleBoosts[4],1.12);
  close();
  level=50;enterFloor();
  assert.equal(rebirthDrop(),1428);
  switchTab(4);press('rebirthBtn');press('rebirthConfirm');
  assert.equal(level,25);assert.equal(fairies.highest,50);

  start(55);assert.equal(heroLevel,1);
  open();
  assert.equal($('titleFloorBar').value,12);
  assert.equal($('titleSwordBar').value,3);
  assert.equal($('titleClaim').disabled,true);
  assert.equal(chronicle.hero,5);
  assert.equal(chronicle.sword,3);
  assert.equal(chronicle.milestones.join(','),'1,1,1,1');
`,chronicleGame);
vm.runInContext(`
  assert.equal(level,1);assert.equal(fairies.highest,50);
  assert.equal(chronicle.sword,3);assert.equal(chronicle.hero,5);
  assert.equal(chronicle.title,1);
  assert.equal(chronicle.milestones.join(','),'1,1,1,1');
  assert.equal(chronicleBoosts[0],1.18);
  assert.equal(chronicleBoosts[4],1.12);
`,openGame(chronicleStorage,chronicleClock));

const oldChronicleSave=new Map(chronicleStorage);
const v5=JSON.parse(oldChronicleSave.get('laminas.save'));
v5.version=5;
delete v5.chronicle;
v5.inventory[7]=9;
v5.inventory[10]=11;
v5.heroLevel=7;
oldChronicleSave.set('laminas.save',JSON.stringify(v5));
vm.runInContext(`
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
  assert.equal(chronicle.sword,11);assert.equal(chronicle.hero,7);
  assert.equal(fairies.highest,50);assert.equal(chronicle.title,0);
  $('chronicleOpen').listeners.click();
  assert.equal($('titleClaim').disabled,false);
`,openGame(oldChronicleSave,chronicleClock));
const swordOnlySave=new Map(oldChronicleSave);
const swordOnly=JSON.parse(swordOnlySave.get('laminas.save'));
swordOnly.fairies.highest=4;
swordOnlySave.set('laminas.save',JSON.stringify(swordOnly));
vm.runInContext(`
  $('chronicleOpen').listeners.click();
  assert.equal($('titleSwordBar').value,3);
  assert.equal($('titleFloorBar').value,4);
  assert.equal($('titleClaim').disabled,true);
  $('titleClaim').listeners.click();
  assert.equal(chronicle.title,0);
`,openGame(swordOnlySave,chronicleClock));
console.log('OK: recordes, dois requisitos por título, marcos, coleta única, bônus, renascimento e migração.');

const townStorage=new Map();
const townClock={now:initialTime};
const townSession=openGame(townStorage,townClock);
vm.runInContext(`
  const press=id=>$(id).listeners.click();
  const nav=i=>townNav[i].listeners.click();
  const panel=$('townPanel');
  const activate=button=>button.listeners.click();
  press('townOpen');
  assert.equal($('townContent').hidden,true);
  mineStone(0);assert.equal(town.picks,10);
  press('townClose');

  level=15;enterFloor();press('townOpen');
  assert.equal($('townContent').hidden,false);
  assert.equal(townNav.length,5);
  nav(1);
  assert.equal(panel.children[2].children.length,24);
  const layout=mineBoard();
  const topazIndex=layout.indexOf('topaz');
  const stone=panel.children[2].children[topazIndex];
  activate(stone);activate(stone);
  assert.equal(town.topaz,1);assert.equal(town.picks,9);
  assert.equal(town.mined.length,1);
  activate(panel.children[2].children[layout.indexOf('door')]);
  activate(panel.children[3]);
  assert.equal(town.mineLevel,2);
  assert.equal(town.mined.length,0);

  nav(3);
  raidBook.gems=30;
  const market=i=>activate(panel.children[1].children[i].children[2]);
  const write=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota');};
  market(0);
  assert.equal(raidBook.gems,30);assert.equal(town.tokens,0);
  localStorage.setItem=write;
  market(0);market(0);
  assert.equal(town.picks,14);assert.equal(town.tokens,12);assert.equal(raidBook.gems,10);
  for(let i=0;i<4;i++)market(1);
  assert.equal(town.topaz,5);assert.equal(town.tokens,0);

  nav(0);
  const rng=Math.random;Math.random=()=>.01;
  activate(panel.children[2]);Math.random=rng;
  assert.equal(town.topaz,0);assert.equal(town.summons,1);
  assert.equal(town.pendingRelic.stat,0);
  assert.equal(town.relics[0],null);
  activate(panel.children[5].children[0]);
  assert.equal(town.relics[0].level,1);
  assert.equal(townBoosts[0],1.03);

  nav(2);town.emerald=10;
  for(let i=0;i<10;i++)activate(panel.children[2].children[0].children[2]);
  assert.equal(town.blessings[0],10);
  assert.equal(town.emerald,0);
  assert.equal(enemyHealth(120),100);

  nav(4);assert.match(panel.children[1].textContent,/andar 30/);
  press('townClose');
  level=30;enterFloor();
  press('townOpen');
  assert.equal(townBoosts[1],1.03);
  equipment.shards=300;equipment.nextId=26;
  Math.random=()=>.999;
  for(let i=0;i<3;i++)activate(panel.children[4]);
  assert.equal(town.shield.wins,1);assert.equal(town.shield.embers,9);
  Math.random=()=>0;
  activate(panel.children[4]);Math.random=rng;
  assert.equal(town.shield.level,2);assert.equal(town.shield.slots.length,2);
  assert.equal(equipment.shards,240);
  activate(panel.children[5].children[0].children[2].children[0]);
  assert.equal(town.shield.slots[0].rank,2);assert.equal(town.shield.embers,6);
  activate(panel.children[5].children[0].children[2].children[1]);
  assert.notEqual(town.shield.slots[0].stat,1);assert.equal(town.shield.embers,0);
  activate(panel.children[7].children[0].children[2]);
  assert.equal(town.perks[0],true);assert.equal(townPerkBonus(0),10);
  assert.equal(equipment.shards,180);
  press('townClose');
  window.listeners.pagehide();
`,townSession);
townClock.now+=30*60_000;
vm.runInContext(`
  assert.equal(town.mineLevel,2);assert.equal(town.picks,14);
  assert.equal(town.shield.level,2);assert.equal(town.shield.slots[0].rank,2);
  assert.equal(town.relics[0].stat,0);assert.equal(equipment.shards,180);
  assert.equal(offlineRewards(offlineState.pending).picks,2);
  $('offlineCollect').listeners.click();
  $('offlineCollect').listeners.click();
  assert.equal(town.picks,16);
  start(55);
  assert.equal(townUnlocked(),true);assert.equal(forgeUnlocked(),true);
  assert.equal(town.picks,16);assert.equal(town.perks[0],true);
`,openGame(townStorage,townClock));
const townLegacyStorage=new Map(townStorage);
const townLegacy=JSON.parse(townLegacyStorage.get('laminas.save'));
townLegacy.version=6;
delete townLegacy.town;
delete townLegacy.offlineState.pending.pickMinutes;
townLegacyStorage.set('laminas.save',JSON.stringify(townLegacy));
vm.runInContext(`
  assert.equal(town.picks,10);
  assert.equal(townUnlocked(),true);
  assert.equal(equipment.shards,180);
  assert.equal(offlineState.pending.pickMinutes,0);
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
`,openGame(townLegacyStorage,townClock));
console.log('OK: Cidade, cinco locais, mineração, troca, relíquias, bênçãos, escudo, picaretas offline e migração.');

const luckStorage=new Map();
const luckClock={now:initialTime};
const luckGame=openGame(luckStorage,luckClock);
vm.runInContext(`
  const press=id=>$(id).listeners.click();
  const invest=i=>luckRows[i].button.listeners.click();
  const leaveFloor=()=>{
    Object.assign(player,center(world.exit));
    world.enemies.forEach(m=>m.hp=0);
    update(0);
  };
  press('luckOpen');
  assert.equal($('luckBalance').textContent,'0 para distribuir · 0 obtidos');
  invest(0);assert.equal(luck.ranks[0],0);
  press('luckClose');

  level=25;enterFloor();
  assert.equal(cloversEarned(fairies.highest),3);
  assert.equal($('luckOpen').textContent,'Trevos (3)');
  press('luckOpen');
  invest(0);invest(1);invest(2);invest(2);
  assert.equal(luck.ranks.join(','),'1,1,1');
  assert.equal(luckEffects.map((_,i)=>luckChance(i)).join(','),'3,5,4');
  assert.ok(luckRows[1].counter.textContent.includes('50 / 50'));
  press('luckClose');

  const originalRandom=Math.random;
  gold=50_000;
  Math.random=()=>.99;
  press('buy');
  assert.equal(inventory[MAX_BLADES+2],forgeRank());assert.equal(luck.used[1],0);
  Math.random=()=>0;
  for(let i=0;i<51;i++){
    inventory.fill(0,MAX_BLADES);
    press('buy');
    assert.equal(inventory[MAX_BLADES],forgeRank()+(i<50?5:0));
  }
  assert.equal(luck.used[1],50);
  assert.equal(chronicle.sword,forgeRank()+5);
  const startingApples=pet.apples;
  leaveFloor();
  assert.equal(level,26);
  assert.equal(luck.used.join(','),'1,50,1');
  assert.equal(pet.apples,startingApples+20);
  assert.equal(world.luckyType,0);
  assert.equal(world.enemies.filter(m=>m.lucky).length,5);

  const marked=world.enemies.find(m=>m.lucky);
  Object.assign(marked,{x:buddy.x,y:buddy.y,hp:1});
  buddy.cooldown=0;
  const previousGold=gold;
  update(0);
  assert.ok(marked.hp<=0);
  assert.equal(gold,previousGold+marked.value+10);
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).luck.used.join(','),'1,50,1');
  Math.random=originalRandom;
`,luckGame);
const resumedLuck=openGame(luckStorage,luckClock);
vm.runInContext(`
  const press=id=>$(id).listeners.click();
  const originalRandom=Math.random;
  assert.equal(luck.used.join(','),'1,50,1');
  assert.equal(world.luckyType,0);
  assert.equal(world.enemies.filter(m=>m.lucky && m.hp<=0).length,1);
  enterRaid(0);
  assert.equal(world.luckyType,undefined);
  press('dungeons');
  assert.equal(world.luckyType,0);
  assert.equal(world.enemies.filter(m=>m.lucky && m.hp<=0).length,1);

  Math.random=()=>0;
  for(let i=0;i<4;i++){
    const apples=pet.apples;
    Object.assign(player,center(world.exit));
    world.enemies.forEach(m=>m.hp=0);update(0);
    assert.equal(pet.apples,apples+10);
    assert.equal(world.luckyType,i<3?0:undefined);
  }
  assert.equal(luck.used.join(','),'4,50,1');
  press('luckOpen');
  assert.ok(luckRows[0].counter.textContent.includes('0 / 4'));
  press('luckReset');
  assert.equal(luck.ranks.join(','),'0,0,0');
  assert.equal(luck.used.join(','),'4,50,1');
  luckRows[0].button.listeners.click();
  press('luckReset');assert.equal(luck.ranks[0],1);
  assert.equal(luck.resetUsed,true);
  Math.random=originalRandom;
`,resumedLuck);
luckClock.now+=24*60*60_000;
vm.runInContext(`
  paintLuck();
  loop(3000);
  assert.equal(luck.used.join(','),'0,0,0');
  assert.equal(luck.resetUsed,false);
  assert.equal(luck.ranks[0],1);
  assert.ok(luckRows[0].counter.textContent.includes('4 / 4'));
  $('luckReset').listeners.click();
  assert.equal(luck.ranks.join(','),'0,0,0');
  assert.equal(cloversEarned(fairies.highest),4);
`,resumedLuck);

const legacyLuckStorage=new Map(luckStorage);
const legacyLuck=JSON.parse(legacyLuckStorage.get('laminas.save'));
legacyLuck.version=7;
delete legacyLuck.luck;
legacyLuckStorage.set('laminas.save',JSON.stringify(legacyLuck));
vm.runInContext(`
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
  assert.equal(cloversEarned(fairies.highest),4);
  assert.equal(luck.used.join(','),'0,0,0');
  assert.equal(luck.ranks.join(','),'0,0,0');
`,openGame(legacyLuckStorage,luckClock));
console.log('OK: três efeitos de sorte, cotas diárias, redistribuição, recarga, incursão preservada e migração.');

const retinueStorage=new Map();
const retinueClock={now:initialTime};
const managerGame=openGame(retinueStorage,retinueClock);
vm.runInContext(`
  const press=id=>$(id).listeners.click();
  const menu=()=>press('retinueOpen');
  const close=()=>press('retinueClose');
  const companion=i=>companionRows[i].button.listeners.click();
  const killOne=()=>{
    world.enemies=[{id:START,x:buddy.x,y:buddy.y,hp:1,max:1,hit:0,brute:false,value:7}];
    buddy.cooldown=0;update(0);
  };
  menu();
  assert.equal($('retinueLock').hidden,false);
  press('managerToggle');assert.equal(retinue.manager.enabled,false);
  close();

  level=80;enterFloor();
  level=63;enterFloor();
  assert.equal(managerTrigger(),64);
  menu();
  assert.equal($('retinueContent').hidden,false);assert.equal(companionRows.length,8);
  press('managerToggle');close();update(0);
  assert.equal(level,63);assert.equal(retinue.manager.uses,0);

  level=64;enterFloor();
  enterRaid(0);update(0);
  assert.ok(raid);assert.equal(retinue.manager.uses,0);
  press('dungeons');
  const beforeWorld=world;
  const write=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota');};
  update(0);
  assert.equal(world,beforeWorld);assert.equal(level,64);
  assert.equal(bars,0);assert.equal(equipment.shards,0);assert.equal(town.picks,10);
  assert.equal(retinue.scrolls,0);assert.equal(retinue.manager.enabled,false);
  localStorage.setItem=write;
  menu();press('managerToggle');close();update(0);
  assert.equal(level,32);assert.equal(bars,2080);
  assert.equal(equipment.shards,10);assert.equal(town.picks,12);assert.equal(retinue.scrolls,10);
  assert.equal(retinue.manager.uses,1);assert.equal(retinue.manager.streak,1);
  assert.equal(retinue.manager.xp,1);
  update(0);assert.equal(retinue.manager.uses,1);

  const baseDamage=bladeDamage(0);
  menu();
  companion(1);assert.equal(retinue.unlocked.length,0);
  companion(0);
  assert.equal(retinue.scrolls,0);assert.equal(retinue.unlocked.length,1);
  assert.equal(companionBoosts[0],1.04);assert.ok(bladeDamage(0)>=baseDamage);
  close();killOne();assert.equal(retinue.unlocked[0].xp,0);
  menu();companion(0);close();
  for(let i=0;i<20;i++)killOne();
  assert.equal(retinue.unlocked[0].level,2);assert.equal(retinue.unlocked[0].xp,0);
  assert.equal(companionBoosts[0],1.046);

  level=64;enterFloor();update(0);
  assert.equal(retinue.manager.uses,2);assert.equal(retinue.manager.streak,2);
  assert.equal(retinue.manager.enabled,false);
  assert.equal(level,32);
  level=64;enterFloor();update(0);
  assert.equal(level,64);assert.equal(retinue.scrolls,10);
  retinue.scrolls=retinue.scrolls+10;
  raidBook.gems=50;
  menu();
  companion(1);companion(1);assert.equal(retinue.equipped.join(','),'0');
  press('companionSlot');
  assert.equal(retinue.slots,2);assert.equal(raidBook.gems,25);
  companion(1);close();
  assert.equal(retinue.equipped.join(','),'0,1');
  assert.equal(companionBoosts[1],1.04);
  enterRaid(2);killOne();
  assert.equal(retinue.unlocked[0].xp,1);assert.equal(retinue.unlocked[1].xp,1);
  press('dungeons');
  retinue.manager.uses=9;
  menu();press('managerToggle');close();update(0);
  assert.equal(level,32);assert.equal(retinue.manager.uses,10);
  assert.equal(retinue.manager.enabled,false);
  menu();assert.equal($('managerToggle').disabled,true);close();
`,managerGame);

const resumedManager=openGame(retinueStorage,retinueClock);
vm.runInContext(`
  assert.equal(retinue.manager.uses,10);assert.equal(retinue.manager.xp,3);
  assert.equal(retinue.equipped.join(','),'0,1');
  assert.equal(retinue.unlocked[0].level,2);assert.equal(companionBoosts[0],1.046);
`,resumedManager);
retinueClock.now+=24*60*60_000;
vm.runInContext(`
  const press=id=>$(id).listeners.click();
  press('retinueOpen');
  assert.equal(retinue.manager.uses,0);
  assert.equal($('managerToggle').disabled,false);
  retinue.scrolls=50;
  press('companionCap');assert.equal(retinue.levelCap,110);assert.equal(retinue.scrolls,0);
  press('managerToggle');press('retinueClose');
  retinue.manager.xp=9;
  level=64;enterFloor();update(0);
  assert.equal(retinue.manager.level,2);assert.equal(retinue.manager.xp,0);
  assert.equal(managerDailyLimit(2),12);assert.equal(managerStreakLimit(2),3);
  start(99);
  assert.equal(retinue.unlocked[0].level,2);assert.equal(retinue.equipped.length,2);
`,resumedManager);

const legacyRetinueStorage=new Map(retinueStorage);
const v8=JSON.parse(legacyRetinueStorage.get('laminas.save'));
v8.version=8;
delete v8.retinue;
legacyRetinueStorage.set('laminas.save',JSON.stringify(v8));
vm.runInContext(`
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
  assert.equal(managerAvailable(),true);assert.equal(retinue.manager.enabled,false);
  assert.equal(retinue.unlocked.length,0);assert.equal(retinue.scrolls,0);
  assert.equal(equipment.shards,40);assert.equal(town.picks,18);
`,openGame(legacyRetinueStorage,retinueClock));
console.log('OK: gerente, gatilho, renascimento e cotas, companheiros, XP de dungeon, bônus, migração e rollback.');

const campaignStore=new Map();
vm.runInContext(`
  start(178);
  for(const [floor,count,base] of [[1,10,50],[2,10,71],[7,10,184],[10,20,260],
    [11,10,286],[15,10,400],[20,20,558],[50,30,2034],[100,50,8092],
    [200,50,64574],[500,50,10446720],[1000,50,21826544950]]){
    const values=new Set();
    for(let seed=0;seed<40;seed++){
      const w=generate(seed,floor);
      assert.equal(w.enemies.length,count);
      assert.equal(new Set(w.enemies.map(e=>e.id)).size,count);
      assert.equal(w.objects.length,0);
      for(const mob of w.enemies) values.add(mob.max);
    }
    assert.deepEqual([...values].sort(),floor===50?[2034,2064]:[base]);
  }
  Object.assign(player,center(world.exit));
  world.enemies.slice(1).forEach(m=>m.hp=0);
  update(0);
  assert.equal(level,1);
  assert.equal(portalOpen(),false);
  world.enemies[0].hp=0;
  update(0);
  assert.equal(level,2);
  assert.equal(portalOpen(),false);
  for(let seed=0;seed<10;seed++){
    start(seed);turnAuto(true);
    for(let i=0;i<6000 && level===1;i++)update(.033);
    assert.equal(level,2);
    assert.equal(kills,10);
  }
  saveGame();
`,openGame(campaignStore));
const legacyMap=JSON.parse(campaignStore.get('laminas.save'));
legacyMap.version=10;
legacyMap.scene.runes=3;
legacyMap.scene.world.objects.push(
  {id:20,x:72,y:72,kind:'rune'},
  {id:39,x:72,y:120,kind:'chest',value:8},
  {id:40,x:120,y:120,kind:'chest',value:12,gone:true}
);
campaignStore.set('laminas.save',JSON.stringify(legacyMap));
vm.runInContext(`
  assert.equal(level,2);
  assert.equal(world.objects.length,0);
  assert.equal(portalOpen(),false);
  assert.equal(JSON.parse(localStorage.getItem(saveKey)).version,11);
`,openGame(campaignStore));
console.log('OK: 480 labirintos, progressão de vida, portal, modo automático e migração de runas.');

const forgeStore=new Map();
vm.runInContext(`
  start(93);level=petFloor;enterFloor();
  inventory[8]=3;inventory[9]=6;inventory[31]=8;inventory[7]=2;
  slotLevels[0]=3;refreshArmedSlots();
  const checkForge=base=>{
    assert.equal(forgeRank(),base);
    for(let i=0;i<32;i++){
      const offset=({0:0,7:1,8:2,9:5,31:7})[i];
      assert.equal(inventory[i],offset===undefined?0:base+offset);
    }
    assert.equal(slotLevels[0],3);
  };
  const damage=bladeDamage(0);
  switchTab(1);
  const upgrade=()=>skillRows[3].button.listeners.click();
  upgrade();checkForge(2);assert.ok(bladeDamage(0)>damage);
  points=1000;batch=10;upgrade();checkForge(12);
  bars=2000;
  $('refund').listeners.click();$('refund').listeners.click();checkForge(1);
  assert.equal(chronicle.sword,19);
  batch=1;upgrade();checkForge(2);
  switchTab(4);relicRows[3].button.listeners.click();checkForge(3);
  switchTab(2);pet.level=24;pet.apples=100;Math.random=()=>0;
  trainPet();checkForge(4);
  const oldRank=forgeRank();fairies.copies[23]=4;legacyBonuses();adjustSwords(oldRank);checkForge(6);
  switchTab(0);level=50;enterFloor();
  $('townMenu').showModal();
  const next={...town,relics:[null,null,null,null,{stat:4,level:5,grade:1}]};
  const write=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota')};
  saveTown(next,'');checkForge(6);
  localStorage.setItem=write;saveTown(next,'');checkForge(9);
  $('townMenu').close();$('retinueMenu').showModal();
  const unlocked=Array.from({length:8},()=>({level:1,xp:0}));
  saveRetinue({...retinue,unlocked,equipped:[7]},'');checkForge(10);
  unlocked[7].level=10;unlocked[7].xp=companionXPGoal(10)-1;
  grantCompanionXP();checkForge(11);
  gold=500;buy();assert.equal(inventory[10],11);
  assert.ok(saveGame());
`,openGame(forgeStore));
vm.runInContext(`
  assert.equal(forgeRank(),11);
  assert.equal(inventory[0],11);assert.equal(inventory[31],18);
  assert.equal(inventory[10],11);assert.equal(chronicle.sword,19);
  assert.equal(slotLevels[0],3);
`,openGame(forgeStore));
console.log('OK: forja, 32 posições, seis fontes de bônus, reembolso, dano, falha de gravação e recarga.');

const heroStore=new Map();
vm.runInContext(`
  assert.equal(heroSkin,0);
  level=summonFloor;enterFloor();
  assert.equal(heroButtons.length,49);
  $('heroOpen').listeners.click();heroButtons[47].listeners.click();
  assert.ok($('heroApply').disabled);$('heroApply').listeners.click();assert.equal(heroSkin,0);
  $('heroClose').listeners.click();
  switchTab(3);Math.random=()=>.9999;
  heroShards[48]=49;heroShards[47]=41;
  const originalWrite=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota')};
  summonHeroes(1);assert.equal(ownedHeroes.length,1);assert.equal(fairies.rubies,25);
  localStorage.setItem=originalWrite;
  assert.equal(heroShards[48],49);
  summonHeroes(1);$('revealOK').listeners.click();assert.equal(heroShards[48],9);
  Math.random=()=>.97;summonHeroes(1);switchTab(0);
  assert.equal(heroShards[47],1);
  heroShards[48]+=50;showHero(48);
  localStorage.setItem=()=>{throw Error('quota')};
  upgradeHero();assert.equal(heroShards[48],59);assert.equal(heroUpgrades[48],0);
  localStorage.setItem=originalWrite;upgradeHero();$('heroClose').listeners.click();
  assert.ok(ownedHeroes.includes(48)&&ownedHeroes.includes(47));assert.equal(fairies.rubies,5);
  const before=JSON.stringify([inventory,slotLevels,gold,bladeDamage(0)]);
  $('heroOpen').listeners.click();
  heroButtons[17].listeners.click();
  $('heroClose').listeners.click();
  assert.equal(heroSkin,0);
  $('heroOpen').listeners.click();
  heroButtons[47].listeners.click();
  const write=localStorage.setItem;
  localStorage.setItem=()=>{throw Error('quota')};
  $('heroApply').listeners.click();
  assert.equal(heroSkin,0);
  assert.ok($('heroMenu').open);
  localStorage.setItem=write;
  $('heroApply').listeners.click();
  assert.equal(heroSkin,47);
  assert.equal(JSON.stringify([inventory,slotLevels,gold,bladeDamage(0)]),before);
  keys.add('d');update(.03);assert.ok(walkTime>0);assert.equal(player.dx,1);
  keys.clear();update(.03);assert.equal(walkTime,0);
  raidBook.keys[0]=1;enterRaid(0);assert.equal(heroSkin,47);
  finishRaid(false);assert.equal(heroSkin,47);saveGame();
`,openGame(heroStore));
vm.runInContext('assert.equal(heroSkin,47)',openGame(heroStore));
const legacyHeroStore=new Map(heroStore);
const oldHero=JSON.parse(legacyHeroStore.get('laminas.save'));
delete oldHero.ownedHeroes;delete oldHero.heroShards;delete oldHero.heroUpgrades;
legacyHeroStore.set('laminas.save',JSON.stringify(oldHero));
vm.runInContext('assert.deepEqual(ownedHeroes,[0,47]);assert.equal(fairies.rubies,5)',openGame(legacyHeroStore));
console.log('OK: seleção, cancelamento, movimento, dungeon, persistência e falha ao salvar personagem.');

const monsterStore=new Map();
vm.runInContext(`
  start(42);
  assert.ok(world.enemies.every(m=>m.monsterType>=1 && m.monsterType<=26));
  const original=world.enemies.map(monsterAppearance).join();
  for(let i=0;i<5;i++){
    raidBook.keys[i]=1;
    enterRaid(i);
    assert.ok(world.enemies.every(m=>monsterAppearance(m)===36+i));
    finishRaid(false);
    assert.equal(world.enemies.map(monsterAppearance).join(),original);
  }
  level=100;enterFloor();
  assert.ok(world.enemies.every(m=>m.monsterType>=27 && m.monsterType<=35));
  level=50;enterFloor();
  assert.ok(world.enemies.every(m=>m.max===(m.monsterType>26?2064:2034)));
  addLuckyInvaders();
  assert.ok(world.enemies.slice(0,5).every(m=>m.monsterType===36+world.luckyType));
  const mob=world.enemies[6];
  mob.hp=0;rewardKill(mob);render();
  assert.equal(monsterFalls.length,1);
  for(let i=0;i<22;i++)update(.032);
  assert.ok(monsterFalls.every(f=>f.x!==mob.x||f.y!==mob.y));
  saveGame();
`,openGame(monsterStore));
const monsterSave=JSON.parse(monsterStore.get('laminas.save'));
const firstType=monsterSave.scene.world.enemies[0].monsterType;
assert.equal(vm.runInContext('monsterAppearance(world.enemies[0])',openGame(monsterStore)),firstType);
for(const mob of monsterSave.scene.world.enemies)delete mob.monsterType;
monsterStore.set('laminas.save',JSON.stringify(monsterSave));
vm.runInContext(`
  assert.equal(level,50);
  assert.ok(world.enemies.every(m=>whole(monsterAppearance(m),1,40)));
  render();
`,openGame(monsterStore));
console.log('OK: tipos especiais, dungeons, sorte, animação de derrota e partidas antigas.');

vm.runInContext(`
  assert.equal(heroSkin,47);
  assert.equal(heroLabel(47),'Personagem 48');
  $('heroOpen').listeners.click();
  heroButtons[48].listeners.click();
  assert.equal($('heroName').textContent,'Personagem 49 · Maga Astral');
  assert.equal(heroSkin,47);
  $('heroApply').listeners.click();
  assert.equal(heroSkin,48);
  raidBook.keys[1]=1;enterRaid(1);
  assert.equal(heroSkin,48);
  finishRaid(false);
  assert.equal(heroSkin,48);
`,openGame(heroStore));
vm.runInContext('assert.equal(heroSkin,48);assert.equal(heroShards[48],9);assert.equal(heroUpgrades[48],1)',openGame(heroStore));
console.log('OK: seleção da Maga Astral, dungeon e recarga da personagem 49.');

const oldChests=new Map();
vm.runInContext('start(41);gold=703;pet.apples=41;raidBook.keys[0]=1;enterRaid(0);saveGame()',openGame(oldChests));
const oldRaid=JSON.parse(oldChests.get('laminas.save'));
oldRaid.raid.origin.world.objects.push({id:39,x:72,y:120,kind:'chest',value:8});
oldChests.set('laminas.save',JSON.stringify(oldRaid));
vm.runInContext(`
  assert.ok(raid);
  finishRaid(false);
  assert.equal(world.objects.length,0);
  Object.assign(player,center(39));update(0);
  assert.equal(gold,703);assert.equal(pet.apples,41);
`,openGame(oldChests));
console.log('OK: retorno de dungeon antiga sem baús e sem alteração de saldo.');

const gatesStore=new Map();
vm.runInContext(`
  start(1);
  assert.equal(bonus(0),1);
  const startingApples=pet.apples,startingRubies=fairies.rubies;
  switchTab(2);trainPet();assert.equal(activeTab,0);assert.equal(pet.apples,startingApples);
  switchTab(3);summonHeroes(1);assert.equal(activeTab,0);assert.equal(fairies.rubies,startingRubies);
  $('heroOpen').listeners.click();assert.ok(!$('heroMenu').open);
  level=2;enterFloor();buddy.cooldown=0;
  world.enemies=[{x:buddy.x,y:buddy.y,hp:1}];stepBuddy(.1);assert.equal(world.enemies[0].hp,1);
  level=3;enterFloor();switchTab(2);assert.equal(activeTab,2);assert.equal(petStats[0],12);
  level=6;enterFloor();switchTab(3);assert.equal(activeTab,2);
  level=7;enterFloor();switchTab(3);assert.equal(activeTab,3);
  summonHeroes(1);assert.equal(fairies.rubies,startingRubies-10);switchTab(0);
  level=14;enterFloor();assert.ok(!townUnlocked());
  level=15;enterFloor();assert.ok(townUnlocked());
  start(5);assert.equal(level,1);saveGame();
`,openGame(gatesStore));
vm.runInContext(`
  assert.equal(level,1);assert.ok(petUnlocked()&&summonUnlocked()&&townUnlocked());
  assert.equal(petStats[0],12);
`,openGame(gatesStore));
vm.runInContext(`
  start(58);turnAuto(true);
  for(let i=0;i<12000 && level<3;i++)update(.033);
  assert.equal(level,3);assert.equal(kills,20);assert.ok(petUnlocked());
`,openGame());
console.log('OK: pet, heróis, cidade, modo automático sem pet e permanência após reinício e recarga.');
