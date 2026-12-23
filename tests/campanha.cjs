const vm = require('node:vm');
const assert = require('node:assert/strict');
const openGame = require('./game.cjs');
const store=new Map();
const game=openGame(store);
const run=(script,context=game)=>vm.runInContext(script,context);
async function check(){
  await run('Promise.all([wordSheet,inkPoses,inkFx,crowSheet,archivist,libraryArt,memorySheet,stagPoses,stagFx,deerSheet,stagKing,gardenArt,harmonySheet,echoPoses,echoFx,batSheet,echoQueen,caveArt,glassReturn,maskPoses,maskFx,basilisk,palaceArt,vipers,auroraReturn,wolfPoses,wolfFx,wolfSheet,iceQueen,winterProps,forgePoses,forgeEffects,rebirthForge,newts,kiln,lord,windCycle,empressCasts,empressFx,mothSheet,empressSheet,cathedralSheet,earthCycle,kingSheet,sandPoses,sandEffects,templeSheet,scorpSheet,slimeAtlas,spiderSheet,queenAtlas,matSheet,cycle,silkLady,pureAtlas,deathAtlas].map(img=>{requestSheet(img);return img.decode()}))');
  run(`
    start(41);
    for(const [atlas,w,h] of [[crowSheet,720,1440],[archivist,1152,1152],[libraryArt,1024,1024],[deerSheet,720,1440],[stagKing,1152,1152],[gardenArt,1024,1024],[batSheet,720,1440],[echoQueen,1152,1152],[caveArt,1024,1024]]){
      assert.equal(atlas.naturalWidth,w);assert.equal(atlas.naturalHeight,h)
    }
    for(const [row,kind] of Object.keys(echoMoves).entries()){
      const duration=echoMoves[kind][2],seen=new Set();
      for(let j=0;j<duration*60;j++)seen.add(echoPose({kind,duration,left:duration-j/60}));
      assert.equal([...seen].join(),[0,1,2,3].map(i=>i+row*4).join())
    }
    for(const [row,kind] of Object.keys(stagMoves).entries()){
      const duration=stagMoves[kind][2];
      for(const fps of [30,60]){
        const poses=new Set(),effects=new Set();
        for(let j=0;j<duration*fps;j++){
          const c={kind,duration,left:duration-j/fps};
          poses.add(stagPose(c));effects.add(stagEffect(c,{at:[0,1.24,1.24,1.26][row]},true))
        }
        const expected=[0,1,2,3].map(i=>i+row*4).join();
        assert.equal([...poses].join(),expected);assert.equal([...effects].join(),expected)
      }
    }
    for(const [row,kind] of Object.keys(archiveMoves).entries()){
      const duration=archiveMoves[kind][2];
      for(const fps of [30,60]){
        const poses=new Set(),effects=new Set();
        for(let j=0;j<duration*fps;j++){
          const c={kind,duration,left:duration-j/fps};
          poses.add(inkPose(c));effects.add(inkEffect(c));
          if(kind==='erase')effects.add(inkEffect({...c,cut:true}))
        }
        const expected=[0,1,2,3].map(i=>i+row*4).join();
        assert.equal([...poses].join(),expected);assert.equal([...effects].sort((a,b)=>a-b).join(),expected)
      }
    }
    const cry={kind:'scream',duration:3.6,x:0,y:0,dx:1,dy:0,range:200};
    assert(echoRisk(cry,{x:100,y:0},1.575));assert(echoRisk(cry,{x:100,y:0},2.925));
    assert(!echoRisk(cry,{x:100,y:58},1.575));
    assert(!echoRisk(cry,{x:100,y:0},2.25));
    const track={kind:'flock',duration:3.35,route:[{x:0,y:0},{x:100,y:0}]};
    assert(!echoRisk(track,{x:0,y:0},.8));assert(echoRisk(track,{x:50,y:0},2.05));
    for(const sheet of [wordSheet,inkPoses,inkFx,memorySheet,stagPoses,stagFx,harmonySheet,echoPoses,echoFx,glassReturn,maskPoses,maskFx,auroraReturn,wolfPoses,wolfFx,wolfSheet,iceQueen,winterProps,forgePoses,forgeEffects,rebirthForge]){assert.equal(sheet.naturalWidth,1344);assert.equal(sheet.naturalHeight,1344)}
    const sample=document.createElement("canvas").getContext("2d");
    for(const sheet of [wordSheet,inkPoses,inkFx,memorySheet,stagPoses,stagFx,harmonySheet,echoPoses,echoFx,glassReturn,maskPoses,maskFx])for(let n=0;n<16;n++){
      sample.clearRect(0,0,64,64);
      sample.drawImage(sheet,n%4*336,Math.floor(n/4)*336,336,336,0,0,64,64);
      const data=sample.getImageData(0,0,64,64).data;
      let visible=0;for(let j=3;j<data.length;j+=4)if(data[j]>100)visible++;
      assert(visible>100,"Quadro vazio em atlas de combate "+n);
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
    for(const m of world.enemies.slice(0,2))Object.assign(m,{x:player.x,y:player.y,strikeIn:.01,depth:1,zone:0,slime:0,brute:false,contact:formStats(0,0).contact});
    stepContact(.02);assert.equal(player.hp,90);
    stepContact(.1);assert.equal(player.hp,90);
    world.enemies[0].hp=0;rewardKill(world.enemies[0]);assert.equal(player.hp,90);
    for(let floor=1;floor<=501;floor++)for(let seed=1;seed<=10;seed++){
      const w=generate(seed,floor);
      const depths=flood(w.cells,w.entry??(w.cols+1),w.cols).depths;
      assert(depths[w.exit]>0 && w.enemies.every(m=>depths[m.id]>0));
      assert.equal(!!w.throne,[50,100,150,200,250,300,350,400,450,500].includes(floor));
      assert.equal(!!w.forest,floor>=51&&floor<=100);
      assert.equal(!!w.sand,floor>=101&&floor<=150);
      assert.equal(!!w.wind,floor>=151&&floor<=200);
      assert.equal(!!w.forge,floor>=201&&floor<=250);
      assert.equal(!!w.ice,floor>=251&&floor<=300);
      assert.equal(!!w.glass,floor>=301&&floor<=350);
      assert.equal(!!w.echo,floor>=351&&floor<=400);
      assert.equal(!!w.ivory,floor>=401&&floor<=450);
      assert.equal(!!w.archive,floor>=451&&floor<=500);if(w.archive)assert(w.enemies.every(m=>whole(m.crow,0,5)));
      if(w.ivory){
        assert(w.enemies.every(m=>whole(m.deer,0,5)));
        assert(w.statues.length>0&&w.statues.every(id=>!w.cells[id]));
      }
      if(w.echo)assert(w.enemies.every(m=>whole(m.bat,0,5)));
      if(w.glass)assert(w.enemies.every(m=>whole(m.viper,0,5)));
      if(w.ice)assert(w.enemies.every(m=>whole(m.wolf,0,5)));
      if(w.forge)assert(w.enemies.every(m=>whole(m.newt,0,5)));
      if(w.wind)assert(w.enemies.every(m=>whole(m.moth,0,5)));
      if(floor<=150)assert(w.enemies.every(m=>whole(w.sand?m.scorpion:m.slime,0,5)));
    }
    for(const n of [50,100,150,200,250,300,350,400,450,500]){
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
      if(n===400){
        assert.equal(harmonyTimes.length,16);
        for(const [i,t] of harmonyTimes.entries()){
          boss.deathTime=t;assert.equal(harmonyFrame(t),i);
          assert(!audienceStep(.01));assert(!portalOpen());render();
        }
        assert.equal(harmonyFrame(4.8),15)
      }
      if(n===450){
        assert.equal(memoryTimes.length,16);
        for(const [i,t] of memoryTimes.entries()){
          boss.deathTime=t;assert.equal(memoryFrame(t),i);
          assert(!audienceStep(.01));assert(!portalOpen());render();
        }
        assert.equal(memoryFrame(4.8),15)
      }
      if(n===500){
        assert.equal(wordTimes.length,16);
        for(const [i,t] of wordTimes.entries()){
          boss.deathTime=t;assert.equal(wordFrame(t),i);
          assert(!audienceStep(.01));assert(!portalOpen());render();
        }
        assert.equal(wordFrame(4.8),15)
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
  // A sessão principal já decodificou e renderizou os atlas. As simulações de
  // persistência e combate não precisam de outra cópia das texturas por partida.
  class UnloadedImage { naturalWidth=0; naturalHeight=0; complete=false }
  const openLogicGame=(saved,clock,search)=>openGame(saved,clock,search,UnloadedImage);
  run(`
    start(41);heroLevel=100;level=500;enterFloor();Object.assign(player,center(world.enemies.find(m=>m.king).id));
    player.grace=0;
    for(const count of [1,8]){
      armedSlots=Array.from({length:count},(_,i)=>i);
      world.ritual={cast:{kind:'erase'}};
      drawStroke({x:player.x+ORBIT,y:player.y},Math.PI/2,true);
      for(let i=0;i<60;i++){
        angle=-Math.PI/2+i*.06;
        advanceInk(1/60,armedSlots.map((_,j)=>bladeAt(j)))
      }
      assert.equal(world.ink.length,0);assert(world.ritual.cast.cut);assert.equal(world.fragments,count===1?1:2)
    }
    const hp=player.hp;
    const line=drawStroke(player,0);advanceInk(line.wet+.01,[]);
    assert.equal(player.hp,hp-74);angle=0;advanceInk(.2,[bladeAt(0)]);
    assert.equal(world.ink.length,1);assert.equal(player.hp,hp-74);
    advanceInk(1,[]);assert.equal(world.ink.length,0);
    drawStroke({x:player.x+85,y:player.y},Math.PI/2,true);
    advanceInk(2.25,[]);assert.equal(player.hp,hp-303);
  `,openLogicGame(new Map()));
  const grove=new Map();
  run(`
    start(41);level=409;enterFloor();
    const id=world.statues[0],stride=world.cells[id-1]&&world.cells[id+1]?1:COLS;
    const mob=world.enemies[0];
    Object.assign(mob,center(id-stride));
    Object.assign(player,center(id));player.x=(player.x+mob.x*3)/4;player.y=(player.y+mob.y*3)/4;
    const rush=chargePath(mob,150);assert.equal(rush.block,id);
    moveCharge(mob,rush,1,0);assert(mob.dazed>0&&world.cells[id]);
    assert.equal(flood(world.cells,id-stride).depths[id+stride],2);
    saveGame();
  `,openLogicGame(grove));
  run(`
    assert.equal(level,409);assert(world.cells[world.rubble[0]]);
    level=450;enterFloor();
    const king=world.enemies.find(m=>m.king);
    const first=world.statues[0];
    Object.assign(player,center(king.id-1-COLS));
    const charge=chargePath(king,244);assert.equal(charge.block,first);
    moveCharge(king,charge,1,0);assert(king.dazed>0&&world.cells[first]);
    plantMarble(center(king.id+2));assert.equal(world.marble.length,1);
    assert(flood(world.cells,world.entry).depths[world.exit]>0);
    king.hp=0;rewardKill(king);assert(world.cells[king.id+2]&&!world.marble.length);
  `,openLogicGame(grove));
  const before=store.get('laminas.save');
  const demo=openLogicGame(store,undefined,'?teste=1');
  run(`
    assert.equal(saveKey,'teste-territorios.save');assert(!$('mapTools').hidden);
    $('demoFloor').value='150';$('demoGo').listeners.click();
    assert.equal(level,150);assert(world.sand&&world.throne);
    const king=world.enemies.find(m=>m.king);king.hp=0;rewardKill(king);
    king.deathTime=2.38;saveGame();
  `,demo);
  assert.equal(before,store.get('laminas.save'));
  run("assert.equal(world.enemies.find(m=>m.king).deathTime,2.38);assert(!portalOpen())",openLogicGame(store,undefined,'?teste=1'));
  const legacy=openLogicGame();
  const echoes=new Map();
  run(`
    $('demoFloor').value='400';$('demoGo').listeners.click();
    const queen=world.enemies.find(m=>m.king);
    queen.hp=0;rewardKill(queen);queen.deathTime=3.2;saveGame();
  `,openLogicGame(echoes,undefined,'?teste=1'));
  run(`
    const queen=world.enemies.find(m=>m.king);
    assert.equal(level,400);assert.equal(queen.deathTime,3.2);
    assert.equal(harmonyFrame(queen.deathTime),11);assert(!portalOpen());
    queen.deathTime=4.8;assert(!audienceStep(.01));assert(!portalOpen());
  `,openLogicGame(echoes,undefined,'?teste=1'));
  const orchardSave=new Map();
  run(`
    $('demoFloor').value='450';$('demoGo').listeners.click();
    const king=world.enemies.find(m=>m.king);
    king.hp=0;rewardKill(king);king.deathTime=3.2;saveGame();
  `,openLogicGame(orchardSave,undefined,'?teste=1'));
  run(`
    const king=world.enemies.find(m=>m.king);
    assert.equal(level,450);assert.equal(king.deathTime,3.2);
    assert.equal(memoryFrame(king.deathTime),11);assert(!portalOpen());
    king.deathTime=4.8;assert(!audienceStep(.01));assert(!portalOpen());
  `,openLogicGame(orchardSave,undefined,'?teste=1'));
  const inkSave=new Map();
  run(`
    $('demoFloor').value='500';$('demoGo').listeners.click();
    const king=world.enemies.find(m=>m.king);
    king.hp=0;rewardKill(king);king.deathTime=3.2;saveGame();
  `,openLogicGame(inkSave,undefined,'?teste=1'));
  run(`
    const king=world.enemies.find(m=>m.king);
    assert.equal(level,500);assert.equal(king.deathTime,3.2);
    assert.equal(wordFrame(king.deathTime),11);assert(!portalOpen());
    king.deathTime=4.8;assert(!audienceStep(.01));assert(!portalOpen());
  `,openLogicGame(inkSave,undefined,'?teste=1'));
  const old=JSON.parse(run("start(13);world=generate(13,1);useGrid(world);placeParty(START);heroLevel=12;gold=789;saveGame();localStorage.getItem(saveKey)",legacy));
  old.version=11;old.ranks.pop();old.remainder.pop();delete old.scene.player.hp;
  delete old.scene.world.rows;delete old.scene.world.cols;
  for(const key of ['lineage','abyssal','slimeDen'])delete old.scene.world[key];
  store.set('laminas.save',JSON.stringify(old));
  run("assert.equal(level,1);assert.equal(ranks[8],0);assert.equal(player.hp,maxLife());assert.equal(heroLevel,12);assert.equal(gold,789);assert(world.abyssal)",openLogicGame(store));
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='150';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king);
      turnAuto(true);
      for(let f=0;f<fps*360&&level===150;f++)update(1/fps);
      assert(king.furious);assert.equal(level,151);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='200';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*360&&level===200;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,201);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='250';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*360&&level===250;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,251);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='300';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*360&&level===300;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,301);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='350';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*360&&level===350;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,351);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='400';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*360&&level===400;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,401);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='450';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*360&&level===450;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,451);
    `,duel);
  }
  for(const fps of [30,60]){
    const duel=openLogicGame(new Map(),undefined,'?teste=1');
    duel.fps=fps;
    run(`
      $('demoFloor').value='500';$('demoGo').listeners.click();
      const king=world.enemies.find(m=>m.king), moves=new Set();
      turnAuto(true);
      for(let f=0;f<fps*360&&level===500;f++){update(1/fps);if(world.ritual?.cast)moves.add(world.ritual.cast.kind)}
      assert.equal(moves.size,4);
      assert(king.furious);assert.equal(level,501);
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
  console.log('OK 5010 mapas, combate, dez purificações, portais, modo de teste separado e migração v11.');
}
check().catch(e=>{console.error(e);process.exitCode=1});

