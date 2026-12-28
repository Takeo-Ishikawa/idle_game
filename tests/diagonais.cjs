const open=require('./game.cjs'),vm=require('vm');
vm.runInContext(`
diagonalSheet.naturalWidth=896;
const c={save(){},restore(){},scale(x){assert.equal(x,-1)},drawImage(sheet,x,y){assert.equal(sheet,diagonalSheet);assert(x>=0&&x<896&&y>=0&&y<3584)}};
Object.assign(visit,{x:720,y:500});keys.add('w');keys.add('d');walkCamp(.03);attackNow();assert.equal(visit.swing.dir,5);
keys.clear();leaveVisit();world.cells.fill(1);world.enemies=[];player.grace=100;
for(const [i,[x,y]] of [[1,1],[1,-1],[-1,1],[-1,-1]].entries()){
 const dir=i+4;player.x=player.y=264;
 keys.add(x>0?'d':'a');keys.add(y>0?'s':'w');update(.03);
 assert.equal(player.direction,dir);assert(Math.abs(Math.hypot(player.x-264,player.y-264)-4.05)<.01);
 drawLyra(c,player,.3,44,x,y);
 comboWindows.delete(player);
 for(let stage=0;stage<3;stage++){
  attackNow();assert.equal(player.swing.dir,dir);assert.equal(player.swing.stage,stage);
  assert(swordConnects({hp:10,x:player.x+15*x,y:player.y+15*y},player.swing));
  assert.equal(swordConnects({hp:10,x:player.x-15*x,y:player.y-15*y},player.swing),stage===2);
  for(const phase of [0,.2,.4,.55,.72,.9])drawCombo(c,{...player.swing,phase},72);
  player.swing=null
 }
 startCharge('key');stepCharge(player,.9);endCharge(true);assert.equal(player.swing.dir,dir);drawCharge(c,player,72);player.swing=null;
 player.moonLeft=0;assert(moonStrike());assert.equal(player.swing.dir,dir);c.fillRect=()=>{};drawMoon(c,player,72);player.swing=null;
 guardKey=true;updateGuard(player,.02);assert(guarding(player));drawGuard(c,player,72);guardKey=false;releaseGuard();
 assert(dodgeNow());keys.clear();for(let n=0;n<42;n++)update(.03);
 assert(Math.abs(Math.hypot(player.x-264,player.y-264)-100.05)<.05);
}
player.x=player.y=264;
world.cells[cellAt(300,264)]=world.cells[cellAt(264,300)]=0;
assert(!swordSight(player,{x:310,y:310}));dodgeNow(1,1);for(let i=0;i<12;i++)update(.03);assert(player.x<288&&player.y<288);
console.log('OK quatro diagonais, caminhada, combo, carga, especial, guarda, esquiva e quina')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false})
