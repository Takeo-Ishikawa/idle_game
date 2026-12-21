const vm = require('node:vm');
const openGame = require('./game.cjs');
vm.runInContext(`
start(42);
assert.equal(cameraView().zoom,2);
canvas.getBoundingClientRect=()=>({left:11,top:33,width:360,height:246});
for(let i=0;i<3;i++){
  const v=cameraView();
  assert.ok(inView(player,v));assert.ok(!canSeeExit(v));
  const tile=center(neighbors(world.entry).find(i=>world.cells[i]));
  canvas.listeners.pointerdown({button:0,clientX:11+(tile.x-v.x)*360/v.width,clientY:33+(tile.y-v.y)*246/v.height});
  assert.equal(path.at(-1).x,tile.x);assert.equal(path.at(-1).y,tile.y);
  const old=player;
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
vm.runInContext('Promise.all([monsterAtlas,heroAtlas,swordAtlas,petAtlas,strideAtlas,astralAtlas].map(img=>img.decode()))',context).then(()=>{
vm.runInContext(`
  start(42);
  assert.equal(strideAtlas.naturalWidth,1280);
  assert.equal(strideAtlas.naturalHeight,3920);
  assert.equal(astralAtlas.naturalWidth,1120);assert.equal(astralAtlas.naturalHeight,480);heroSkin=48;
  const testCanvas=document.createElement('canvas').getContext('2d');
  testCanvas.translate(50,50);
  for(let id=0;id<49;id++){
    for(let x=-1;x<=1;x++)for(const y of [-1,1]){
      const poses=new Set();
      for(let step=0;step<4;step++){
        testCanvas.clearRect(-50,-50,100,100);
        assert.ok(drawCharacter(testCanvas,id,(step+.5)/8,80,x,y));
        const px=testCanvas.getImageData(10,10,80,80).data;
        assert.ok(px.some((v,i)=>i%4===3&&v===255));
        poses.add(px.reduce((acc,val)=>(acc*31+val)|0,42));
      }
      assert.ok(poses.size>=3,id+' has only '+poses.size);
    }
  }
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
  start(42);turnAuto(true);
  let observed=new Set();
  for(let i=0;i<3000 && level<18;i++){
    update(1/60);
    if(walkTime>0)observed.add(walkX+','+walkY);
  }
  for(const d of ['0,-1','0,1','-1,0','1,0'])assert.ok(observed.has(d),d);
  assert(level>1);
  raidBook.keys[0]=1;enterRaid(0);update(.03);render();finishRaid(false);
  assert.equal(walkTime,0);
  console.log('OK 49 heroes x 6 new directions, keys, walls, touch, auto, dungeon');
`,context)
}).catch(err=>{console.error(err);process.exitCode=1})
