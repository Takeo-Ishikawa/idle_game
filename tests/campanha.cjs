const vm = require('node:vm');
const assert = require('node:assert/strict');
const openGame = require('./game.cjs');
const store=new Map();
const game=openGame(store);
const run=(script,context=game)=>vm.runInContext(script,context);
async function check(){
  await run('Promise.all([glassReturn,maskPoses,maskFx,basilisk,palaceArt,vipers,auroraReturn,wolfPoses,wolfFx,wolfSheet,iceQueen,winterProps,forgePoses,forgeEffects,rebirthForge,newts,kiln,lord,windCycle,empressCasts,empressFx,mothSheet,empressSheet,cathedralSheet,earthCycle,kingSheet,sandPoses,sandEffects,templeSheet,scorpSheet,slimeAtlas,spiderSheet,queenAtlas,matSheet,cycle,silkLady,pureAtlas,deathAtlas].map(img=>img.decode()))');
  run(`
    start(41);
    for(const sheet of [glassReturn,maskPoses,maskFx,auroraReturn,wolfPoses,wolfFx,wolfSheet,iceQueen,winterProps,forgePoses,forgeEffects,rebirthForge]){assert.equal(sheet.naturalWidth,1344);assert.equal(sheet.naturalHeight,1344)}
    const sample=document.createElement("canvas").getContext("2d");
    for(const sheet of [glassReturn,maskPoses,maskFx])for(let n=0;n<16;n++){
      sample.clearRect(0,0,64,64);
      sample.drawImage(sheet,n%4*336,Math.floor(n/4)*336,336,336,0,0,64,64);
      const data=sample.getImageData(0,0,64,64).data;
      let visible=0;for(let j=3;j<data.length;j+=4)if(data[j]>100)visible++;
      assert(visible>100,"Quadro vazio do Basilisco "+n);
    }
    for(const [row,kind] of Object.keys(frostMoves).entries()){
      const duration=frostMoves[kind][2],seen=new Set();
      for(let n=0;n<duration*60;n++)seen.add(wolfFrame({kind,duration,left:duration-n/60,phase:n%60/60}));
      assert.deepEqual([...seen],[0,1,2,3].map(k=>4*row+k));
    }
    assert.equal(forgeTimes.length,16);assert.equal(forgeTimes[0],0);
    assert(forgeTimes.every((t,i)=>t<4.8&&(!i||t>forgeTimes[i-1])));
    assert.ok($('mapTools').hidden);
    assert.equal(saveKey,'laminas.save');
    assert.equal(empressCasts.naturalWidth,1216);assert.equal(empressFx.naturalWidth,896);
    for(const [row,kind] of Object.keys(windMoves).entries()){
      const duration=windMoves[kind][2];
      castTiming[kind].forEach((time,frame)=>assert.equal(windPose({kind,duration,left:duration-time-.001}),4*row+frame));
    }
    assert.equal(earthCycle.naturalWidth,1152);assert.equal(earthCycle.naturalHeight,864);
    assert.equal(maxLife(),100);assert.equal(maxLife(2),120);
    player.grace=0;
    for(const m of world.enemies.slice(0,2))Object.assign(m,{x:player.x,y:player.y,strikeIn:.01});
    stepContact(.02);assert.equal(player.hp,94);
    stepContact(.1);assert.equal(player.hp,94);
    world.enemies[0].hp=0;rewardKill(world.enemies[0]);assert.equal(player.hp,94);
    for(let floor=1;floor<=351;floor++)for(let seed=1;seed<=10;seed++){
      const w=generate(seed,floor);
      const depths=flood(w.cells,w.entry??(w.cols+1),w.cols).depths;
      assert(depths[w.exit]>0 && w.enemies.every(m=>depths[m.id]>0));
      assert.equal(!!w.throne,[50,100,150,200,250,300,350].includes(floor));
      assert.equal(!!w.forest,floor>=51&&floor<=100);
      assert.equal(!!w.sand,floor>=101&&floor<=150);
      assert.equal(!!w.wind,floor>=151&&floor<=200);
      assert.equal(!!w.forge,floor>=201&&floor<=250);
      assert.equal(!!w.ice,floor>=251&&floor<=300);
      assert.equal(!!w.glass,floor>=301&&floor<=350);
      if(w.glass)assert(w.enemies.every(m=>whole(m.viper,0,5)));
      if(w.ice)assert(w.enemies.every(m=>whole(m.wolf,0,5)));
      if(w.forge)assert(w.enemies.every(m=>whole(m.newt,0,5)));
      if(w.wind)assert(w.enemies.every(m=>whole(m.moth,0,5)));
      if(floor<=150)assert(w.enemies.every(m=>whole(w.sand?m.scorpion:m.slime,0,5)));
    }
    for(const n of [50,100,150,200,250,300,350]){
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
      if(n===200){
        assert.equal(windCycle.naturalWidth,1248);
        for(const [k,t] of windTimes.entries()){
          boss.deathTime=t;assert.equal(windFrame(t),k);assert(!portalOpen());render();
        }
        assert.equal(windFrame(4.8),12);
      }
      if(n===300){
        assert.equal(auroraTimes.length,16);
        for(const [i,t] of auroraTimes.entries()){
          boss.deathTime=t;assert.equal(auroraFrame(t),i);
          assert(!audienceStep(.01));assert(!portalOpen());render();
        }
        assert.equal(auroraFrame(4.8),15)
      }
      if(n===350){
        assert.equal(glassTimes.length,16);
        for(const [i,t] of glassTimes.entries()){
          boss.deathTime=t;assert.equal(glassFrame(t),i);
          assert(!audienceStep(.01));assert(!portalOpen());render();
        }
        assert.equal(glassFrame(4.8),15)
      }
      boss.deathTime=4.8;
      assert(audienceStep(.01));
      for(let i=0;i<3;i++){
        assert.equal(world.audience.page,i);assert(!portalOpen());
        if(n===200)assert.equal(windFrame(4.8),13+i);
        if(n===150)assert.equal(earthFrame(4.8),i===2?11:10);
        render();advanceAudience();
      }
      assert(portalOpen());Object.assign(player,center(world.exit));update(.01);
      assert.equal(level,n+1);
    }
    saveGame();
  `);
  run(`
    level=275;enterFloor();
    const brazier=world.braziers[0];
    world.prints=[{x:player.x,y:player.y,life:1}];Object.assign(player,brazier);snowTrail(.01);
    assert.equal(world.warm,4);assert.equal(world.prints.length,0);assert(brazier.lit>0);
    snowTrail(4.1);assert.equal(world.prints.length,1);
    const storm={kind:'storm',fires:[{x:100,y:100}]};
    assert(iceDanger(storm,{x:200,y:100}));assert(!iceDanger(storm,{x:101,y:100}));
  `);
  run(`
    assert.equal(vipers.naturalHeight,1440);assert.equal(basilisk.naturalWidth,1152);assert.equal(palaceArt.naturalWidth,1024);
    level=350;enterFloor();
    const chief=world.enemies.find(m=>m.king);
    for(let j=0;j<4;j++){
      Object.assign(chief,center(chief.id));world.ritual={index:j,rest:0};
      stepGlass(chief,.01);render();
      const cast=world.ritual.cast,seen=new Set();
      for(let tick=0;tick<cast.duration*60;tick++){
        const left=cast.duration-tick/60;
        seen.add(maskFrame({...cast,left,fired:left<=(j===3?.94:.43)}))
      }
      assert.deepEqual([...seen],[0,1,2,3].map(x=>4*j+x));
      assert.equal(world.enemies.length,9);
      if(j===1)assert.equal(world.ritual.cast.copies.length,2);
    }
    chief.furious=true;world.ritual={index:1,rest:0};
    Object.assign(player,mirrorPosts(chief)[0]);
    stepGlass(chief,.01);Object.assign(player,center(chief.id));stepGlass(chief,2);
    assert(world.ritual.broken);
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
  for(const fps of [30,60]){
    const duel=openGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='200';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*180&&level===200;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,201);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='250';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*180&&level===250;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,251);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='300';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*180&&level===300;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,301);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='350';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*180&&level===350;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,351);
    `,duel);
  }
  run(`
    level=250;enterFloor();
    const smith=world.enemies.find(m=>m.king);
    const slag={...center(smith.id+2),id:smith.id+2};
    const cast={kind:'breath',duration:4,left:1.225,a:0,x:smith.x,y:smith.y};
    world.ritual={metal:[slag],cast};
    const behind=center(smith.id+3);
    assert(fireRisk(cast,behind));
    Object.assign(player,slag);solidify(slag);assert(!slag.solid);
    Object.assign(player,behind);solidify(slag);
    assert(slag.solid);assert(!fireRisk(cast,behind));
    assert(fireRisk(cast,center(smith.id+1)));
    assert(flood(world.cells,world.entry).depths[world.exit]>0);
    assert.equal(world.cells[slag.id],0);
    resetMetal();assert.equal(world.cells[slag.id],1);assert(fireRisk(cast,behind));
  `,game);
  console.log('OK 3510 mapas, combate, sete purificações, portais, modo de teste separado e migração v11.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
