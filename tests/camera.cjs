const vm = require('node:vm');
const openGame = require('./game.cjs');
vm.runInContext(`
leaveVisit();start(42);
assert.equal(cameraView().zoom,2);
canvas.getBoundingClientRect=()=>({left:11,top:33,width:360,height:246});
for(let i=0;i<3;i++){
  const v=cameraView();
  assert.ok(inView(player,v));assert.ok(!canSeeExit(v));
  const before={x:player.x,y:player.y};
  const tile=center(START);Object.assign(player,center(START+COLS));
  world.cells[START]=world.cells[START+COLS]=1;const top=cameraView();
  canvas.listeners.pointerdown({button:0,clientX:11+(tile.x-top.x)*360/v.width,clientY:33+(tile.y-top.y)*246/v.height});
  assert.equal(path.at(-1).x,tile.x);assert.equal(path.at(-1).y,tile.y);
  Object.assign(player,before);const old=player;
  for(let id=0;id<world.cells.length;id++)if(world.cells[id]){
    player={...center(id),dx:1};const view=cameraView();
    assert.ok(inView(player,view));assert.ok(view.x>=0&&view.y>=0&&view.x+view.width<=COLS*TILE+.001&&view.y+view.height<=ROWS*TILE+.001);
    if(distance(player,center(world.exit))>TILE*4.25)assert.ok(!canSeeExit(view));
  }
  player={...center(world.exit),dx:1};assert.ok(canSeeExit(cameraView()));render();
  player=old;
  assert.equal(cameraView().zoom,2);
}
raidBook.keys[0]=1;enterRaid(0);assert.equal(cameraView().zoom,1);render();
finishRaid(false);assert.equal(cameraView().zoom,2);
console.log('OK camera');
`,openGame())

const context=openGame();
vm.runInContext('Promise.all([monsterAtlas,lyraSheet,attackSheet,campPic].map(img=>img.decode()))',context).then(()=>{
vm.runInContext(`
  start(42);
  assert.equal(lyraSheet.naturalWidth,768);assert.equal(lyraSheet.naturalHeight,512);
  assert.equal(attackSheet.naturalWidth,896);assert.equal(attackSheet.naturalHeight,896);
  assert.equal(campPic.naturalWidth,1536);drawVisit();assert(campCtx.getImageData(500,600,1,1).data[3]);
  leaveVisit();
  const testCanvas=document.createElement('canvas').getContext('2d');
  testCanvas.translate(50,50);
  for(let dir=0;dir<4;dir++){
    const poses=new Set();
    for(let step=0;step<4;step++){
      testCanvas.clearRect(-50,-50,100,100);
      assert.ok(drawLyra(testCanvas,{direction:dir},(step+.5)/8,80));
      const px=testCanvas.getImageData(10,10,80,80).data;
      assert.ok(px.some((v,i)=>i%4===3&&v===255));
      poses.add(px.reduce((acc,val)=>(acc*31+val)|0,42));
    }
    assert.ok(poses.size>=3);
    for(const phase of [0,.2,.48,.78]){player.swing={dir,phase};heroArt()}
  }
  player.swing=null;
  for(let y=1;y<=3;y++)for(let x=1;x<=3;x++)world.cells[y*COLS+x]=1;
  for(const x of [-1,0,1])for(const y of [-1,0,1]){
    Object.assign(player,center(2+2*COLS));keys.clear();
    if(x)keys.add(x<0?'a':'d');if(y)keys.add(y<0?'w':'s');
    update(.03);assert.equal(walkX,x);assert.equal(walkY,y);render();
    keys.clear();update(.03);assert.equal(walkTime,0);
  }
  Object.assign(player,center(START));player.x=57;
  keys.add('a');keys.add('s');update(.02);
  assert.equal(walkX,0);assert.equal(walkY,1);
  keys.clear();start(42);
  Object.assign(player,center(START));world.cells[START+COLS]=1;let v=cameraView(),target=center(START+COLS);
  canvas.listeners.pointerdown({button:0,clientX:(target.x-v.x)*v.zoom,clientY:(target.y-v.y)*v.zoom});
  update(.02);assert.equal(walkY,1);assert.equal(walkX,0);
  for(let i=0;i<36;i++)update(.02);
  assert.equal(walkTime,0);
  start(42);const initial={x:player.x,y:player.y};for(let i=0;i<180;i++)update(1/60);assert.equal(initial.x,player.x);assert.equal(initial.y,player.y);
  raidBook.keys[0]=1;enterRaid(0);update(.03);render();finishRaid(false);
  assert.equal(walkTime,0);
  console.log('OK Lyra, acampamento, quatro direções, keys, walls, touch, manual, dungeon');
`,context)
}).catch(err=>{console.error(err);process.exitCode=1})

