const vm=require('node:vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();world.cells.fill(0);
for(let x=1;x<12;x++)world.cells[COLS+x]=1;
world.enemies=[];
Object.assign(player,{x:120,y:72,grace:0});
walk(player,0,-120,9);assert(player.y>=48&&player.y<49);
walk(player,40,0,9);assert(Math.abs(player.x-160)<.001);
walk(player,0,80,9);assert(player.y<=78);
player.y=72;
const mob=(x,y=72)=>({x,y,hp:100,contact:2,slime:0});
const a=mob(220),b=mob(260),c=mob(300);
world.enemies=[a,b,c];
walk(player,250,0,9);assert(distance(a,player)>=20&&distance(a,player)<21);
for(let i=0;i<50;i++)for(const m of [c,b,a])approach(m,player,90,.04,8);
assert(distance(a,b)>=22&&distance(b,c)>=22);
a.hp=0;walk(player,90,0,9);assert(player.x>a.x&&player.x<=b.x-20);
world.enemies=[a];a.hp=100;
for(let j=0;j<16;j++){
 const t=j*Math.PI/8;world.cells.fill(1);player.x=player.y=260;
 a.x=260+62*Math.cos(t);a.y=260+62*Math.sin(t);
 for(let i=0;i<60;i++)approach(a,player,70,.04,8);
 assert(distance(a,player)>=19.99&&distance(a,player)<=21);
 delete a.jump01;const hp=player.hp;stepContact(.02);assert.equal(player.hp,hp);for(let t=0;t<35;t++)stepContact(.02);assert(player.hp<hp);
}
world.enemies=Array.from({length:4},()=>mob(260,260));
for(let n=0;n<5;n++)separateBodies();
for(const m of world.enemies){
 assert(distance(m,player)>19.9);
 for(const o of world.enemies)if(o!==m)assert(distance(o,m)>21.9);
}
world.enemies=[Object.assign(mob(320,260),{king:true})];
walk(player,120,0,9);assert(player.x<=279&&inReach(world.enemies[0]));
console.log('OK parede superior, fila, contato em 16 ângulos, pilha, abate e chefe');
`,open(new Map(),undefined,'?teste=1',class{naturalWidth=0}),{displayErrors:false});
