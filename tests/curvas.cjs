const vm=require('node:vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();start(5);
const template=world.enemies.find(m=>m.slime===0);
let fails=0,count=0;
for(const dx of [-1,1])for(const dy of [-1,1])for(const turn of [true,false]){
 const first=5+5*COLS;
 const a=turn?dx:dy*COLS,b=turn?dy*COLS:dx;
 const goal=first+a+b+a+b;
 world.cells.fill(0);for(const cell of [first,first+a,first+a+b,first+a+a+b,goal])world.cells[cell]=1;
 world.exit=0;
 for(const brute of [false,true])for(const offset of [-15,0,15])for(const sy of [-23,-12,0,5])for(const sx of [-15,0,14]){
  const mobs=[first+a+b,first+a,first].map(id=>({...template,...center(id),id,brute,hp:100}));
  mobs[0].x+=offset;
  world.enemies=mobs;flowCell=-1;
  Object.assign(player,center(goal),{grace:80});player.y+=sy;player.x+=sx;
  if(!floorFits(player.x,player.y,9,true))continue;
  for(const m of mobs){
   count++;
   for(let i=0;i<150&&distance(m,player)>(brute?24:21);i++)update(.033);
   if(distance(m,player)>(brute?24:21)||!clearSight(m,player)){
    if(++fails<5)console.log(dx,dy,turn,brute,offset,sy,sx,m.x,m.y,player.x,player.y)
   }
   m.hp=0
  }
 }
}
console.log({fails,count});assert.equal(fails,0)
`,open(new Map(),undefined,'?teste=1',class{naturalWidth=0}),{displayErrors:false});
