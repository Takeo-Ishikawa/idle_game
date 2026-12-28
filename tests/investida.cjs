const vm=require('vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();world.cells.fill(1);const template=world.enemies.find(m=>m.slime===0);
function setupRush(d=0){
 Object.assign(player,{x:360,y:360,hp:100,grace:0,swing:null,direction:3});
 guardKey=false;guards.delete(player);dodges.delete(player);
 const a=d*Math.PI/4,m={...template,x:360-108*Math.sin(a),y:360-108*Math.cos(a),slime:2,contact:10,brute:false,hp:99};
 world.enemies=[m];return m
}
function advanceRush(n){for(let i=0;i<n;i++)stepContact(.01)}
for(let d=0;d<8;d++){
 const m=setupRush(d);advanceRush(54);assert.equal(m.rush03.dir,d);assert.equal(player.hp,100);
 assert.equal(Math.round(distance(player,m)),108);
 advanceRush(24);assert.equal(player.hp,90);assert.equal(rushPose(m),9);assert(distance(m,player)>=19.98);advanceRush(42);assert.equal(player.hp,90)
}
let m=setupRush();advanceRush(40);player.x+=55;advanceRush(50);assert.equal(player.hp,100);assert.equal(m.x,360);assert(Math.abs(m.y-396)<.01);
m=setupRush();advanceRush(65);dodgeNow(1,0);advanceRush(12);assert.equal(player.hp,100);
m=setupRush();advanceRush(64);guardKey=true;updateGuard(player,.02);advanceRush(14);
assert(m.rush03.stunned&&player.swing.counter);assert.equal(player.hp,100);assert.equal(rushPose(m),11);advanceRush(110);assert(m.rush03.stunned);advanceRush(12);assert(!m.rush03?.stunned);
m=setupRush();guardKey=true;updateGuard(player,.02);updateGuard(player,.3);advanceRush(80);assert.equal(player.hp,97);
m=setupRush();advanceRush(40);world.cells[cellAt(360,310)]=0;advanceRush(50);assert(m.y<=280&&m.rush03.stop);assert.equal(player.hp,100);
world.cells.fill(1);m=setupRush();advanceRush(30);world.enemies.push({...template,x:360,y:310,hp:100,slime:3});advanceRush(60);assert(m.y<=288&&m.rush03.stop);assert.equal(player.hp,100);
m=setupRush();m.brute=true;m.contact=15;advanceRush(80);assert.equal(player.hp,85);
m.hp=0;rewardKill(m);assert(monsterFalls.at(-1).rushing);
m=setupRush();world.abyssal=false;world.forest=true;assert(!thirdGel(m));
console.log('OK investida, oito direções, impacto único, fuga, esquiva, defesa, atordoamento, paredes, corpos, elite e morte')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false})
