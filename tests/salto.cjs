const vm=require('vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();world.cells.fill(1);const template=world.enemies.find(m=>m.slime===0);
function setupJump(d=0){
 Object.assign(player,{x:360,y:360,hp:100,grace:0,swing:null,direction:3});
 guardKey=false;guards.delete(player);dodges.delete(player);
 const a=d*Math.PI/4,m={...template,x:360-60*Math.sin(a),y:360-60*Math.cos(a),slime:0,contact:10,brute:false,hp:99};
 world.enemies=[m];return m
}
function contactFrames(n){for(let i=0;i<n;i++)stepContact(.02)}
for(let d=0;d<8;d++){
 const m=setupJump(d);contactFrames(34);assert.equal(m.jump01.dir,d);assert.equal(player.hp,100);
 contactFrames(2);assert.equal(player.hp,90);assert(distance(m,player)>=19.98);contactFrames(15);assert.equal(player.hp,90)
}
let gel=setupJump();contactFrames(18);player.x+=52;contactFrames(20);assert.equal(player.hp,100);assert.equal(gel.x,360);
gel=setupJump();contactFrames(30);dodgeNow(1,0);contactFrames(6);assert.equal(player.hp,100);
gel=setupJump();contactFrames(30);guardKey=true;updateGuard(player,.02);contactFrames(6);
assert(gel.jump01.stunned&&player.swing.counter);assert.equal(player.hp,100);contactFrames(52);assert(gel.jump01.stunned);contactFrames(9);assert(!gel.jump01?.stunned);
gel=setupJump();guardKey=true;updateGuard(player,.02);updateGuard(player,.3);contactFrames(36);assert.equal(player.hp,97);
gel=setupJump();world.cells[cellAt(360,330)]=0;contactFrames(40);assert(!gel.jump01);assert.equal(player.hp,100);
world.cells.fill(1);gel=setupJump();gel.slime=5;gel.y=340;gel.strikeIn=.01;stepContact(.02);assert.equal(player.hp,100);assert(gel.tongue06&&!gel.jump01);
gel=setupJump();gel.hp=0;rewardKill(gel);assert(monsterFalls.at(-1).gel);
console.log('OK salto, oito direções, impacto único, fuga, esquiva, defesa, atordoamento, paredes, evolução 6 e morte')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false})
