const vm=require('node:vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();start(5);
const template=world.enemies.find(m=>m.slime===0);
const origin=5+5*COLS;
let fails=0,count=0;
for(const dx of [-1,1])for(const dy of [-1,1])for(const turn of [true,false]){
 const joint=origin+(turn?dx:dy*COLS),goal=origin+dx+dy*COLS;
 world.cells.fill(0);for(const cell of [origin,joint,goal])world.cells[cell]=1;
 world.exit=0;
 for(const brute of [false,true])for(const offset of [-15,0,15])for(const sy of [-23,-12,0,5]){
  const m={...template,...center(origin),id:origin,brute,hp:100};
  m.x+=brute?Math.sign(offset)*13:offset;
  m.y+=Math.sign(offset)*12;
  world.enemies=[m];flowCell=-1;
  Object.assign(player,center(goal),{grace:80});player.y+=sy;
  if(!floorFits(player.x,player.y,9,true))continue;
  for(let i=0;i<150&&distance(m,player)>(brute?24:21);i++)update(.033);
  count++;
  if(distance(m,player)>(brute?24:21)||!clearSight(m,player)){
    if(++fails<4)console.log(dx,dy,turn,brute,offset,sy,m.x,m.y,player.x,player.y)
  }
 }
}
console.log({fails,count});assert.equal(fails,0)
`,open(new Map(),undefined,'?teste=1',class{naturalWidth=0}),{displayErrors:false});
