const vm = require('node:vm');
const assert = require('node:assert/strict');
const openGame = require('./game.cjs');
const store=new Map();
const game=openGame(store);
const run=(script,context=game)=>vm.runInContext(script,context);
async function check(){
  await run('Promise.all([earthCycle,kingSheet,sandPoses,sandEffects,templeSheet,scorpSheet,slimeAtlas,spiderSheet,queenAtlas,matSheet,cycle,silkLady,pureAtlas,deathAtlas].map(img=>img.decode()))');
  run(`
    start(41);
    assert.ok($('mapTools').hidden);
    assert.equal(saveKey,'laminas.save');
    assert.equal(earthCycle.naturalWidth,1152);assert.equal(earthCycle.naturalHeight,864);
    assert.equal(maxLife(),100);assert.equal(maxLife(2),120);
    player.grace=0;
    for(const m of world.enemies.slice(0,2))Object.assign(m,{x:player.x,y:player.y,strikeIn:.01});
    stepContact(.02);assert.equal(player.hp,94);
    stepContact(.1);assert.equal(player.hp,94);
    world.enemies[0].hp=0;rewardKill(world.enemies[0]);assert.equal(player.hp,94);
    for(let floor=1;floor<=151;floor++)for(let seed=1;seed<=10;seed++){
      const w=generate(seed,floor);
      const depths=flood(w.cells,w.entry??(w.cols+1),w.cols).depths;
      assert(depths[w.exit]>0 && w.enemies.every(m=>depths[m.id]>0));
      assert.equal(!!w.throne,[50,100,150].includes(floor));
      assert.equal(!!w.forest,floor>=51&&floor<=100);
      assert.equal(!!w.sand,floor>=101&&floor<=150);
      if(floor<=150)assert(w.enemies.every(m=>whole(w.sand?m.scorpion:m.slime,0,5)));
    }
    for(const n of [50,100,150]){
      level=n;enterFloor();assert.equal(cameraView().zoom,2);
      const boss=world.enemies.find(m=>m.king);
      boss.hp=0;rewardKill(boss);
      assert(!portalOpen());assert(!audienceStep(.1));
      for(const m of world.enemies) m.hp=0;
      for(let k=0;k<earthTimes.length;k++){
        boss.deathTime=earthTimes[k];assert(!audienceStep(.01));assert(!portalOpen());
        if(n===150)assert.equal(earthFrame(boss.deathTime),k);
        render();
      }
      boss.deathTime=4.8;
      assert(audienceStep(.01));
      for(let i=0;i<3;i++){
        assert.equal(world.audience.page,i);assert(!portalOpen());
        if(n===150)assert.equal(earthFrame(4.8),i===2?11:10);
        render();advanceAudience();
      }
      assert(portalOpen());Object.assign(player,center(world.exit));update(.01);
      assert.equal(level,n+1);
    }
    saveGame();
  `);
  const before=store.get('laminas.save');
  const demo=openGame(store,undefined,'?teste=1');
  run(`
    assert.equal(saveKey,'teste-slimes.save');assert(!$('mapTools').hidden);
    $('demoFloor').value='150';$('demoGo').listeners.click();
    assert.equal(level,150);assert(world.sand&&world.throne);
    const king=world.enemies.find(m=>m.king);king.hp=0;rewardKill(king);
    king.deathTime=2.38;saveGame();
  `,demo);
  assert.equal(before,store.get('laminas.save'));
  run("assert.equal(world.enemies.find(m=>m.king).deathTime,2.38);assert(!portalOpen())",openGame(store,undefined,'?teste=1'));
  const legacy=openGame();
  const old=JSON.parse(run("start(13);heroLevel=12;gold=789;saveGame();localStorage.getItem(saveKey)",legacy));
  old.version=11;old.ranks.pop();old.remainder.pop();delete old.scene.player.hp;
  delete old.scene.world.rows;delete old.scene.world.cols;
  for(const key of ['lineage','abyssal','slimeDen'])delete old.scene.world[key];
  store.set('laminas.save',JSON.stringify(old));
  run("assert.equal(level,1);assert.equal(ranks[8],0);assert.equal(player.hp,maxLife());assert.equal(heroLevel,12);assert.equal(gold,789);assert(world.abyssal)",openGame(store));
  for(const fps of [30,60]){
    const duel=openGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='150';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king);
      turnAuto(true);
      for(let f=0;f<fps*180&&level===150;f++)update(1/fps);
      assert(king.furious);assert.equal(level,151);
    `,duel);
  }
  console.log('OK 1510 mapas, combate, três purificações, portais, modo de teste separado e migração v11.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
