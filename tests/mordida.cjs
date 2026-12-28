const vm=require('vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();world.cells.fill(1);const template=world.enemies.find(m=>m.slime===0);
function setupBite(d=0){
 Object.assign(player,{x:360,y:360,hp:100,grace:0,swing:null,direction:3});
 guardKey=false;guards.delete(player);dodges.delete(player);
 const a=d*Math.PI/4,m={...template,x:360-40*Math.sin(a),y:360-40*Math.cos(a),slime:1,contact:10,brute:false,hp:99};
 world.enemies=[m];return m
}
function biteFrames(n){for(let i=0;i<n;i++)stepContact(.02)}
for(let d=0;d<8;d++){
 const m=setupBite(d);biteFrames(20);assert.equal(m.bite02.dir,d);assert.equal(player.hp,100);
 biteFrames(1);assert.equal(player.hp,90);assert.equal(bitePose(m),8);assert(distance(m,player)>=19.98);biteFrames(27);assert.equal(player.hp,90)
}
let m=setupBite();biteFrames(10);player.x+=23;player.y=340;biteFrames(12);assert.equal(player.hp,100);assert.equal(m.x,360);
m=setupBite();biteFrames(15);player.y+=18;biteFrames(8);assert.equal(player.hp,100);
m=setupBite();biteFrames(15);dodgeNow(1,0);biteFrames(6);assert.equal(player.hp,100);
m=setupBite();biteFrames(16);guardKey=true;updateGuard(player,.02);biteFrames(6);
assert(m.bite02.stunned&&player.swing.counter);assert.equal(player.hp,100);assert.equal(bitePose(m),11);biteFrames(55);assert(m.bite02.stunned);biteFrames(6);assert(!m.bite02?.stunned);
m=setupBite();guardKey=true;updateGuard(player,.02);updateGuard(player,.3);biteFrames(22);assert.equal(player.hp,97);
m=setupBite();world.cells[cellAt(360,330)]=0;biteFrames(35);assert(!m.bite02);assert.equal(player.hp,100);
world.cells.fill(1);m=setupBite();m.brute=true;m.contact=15;biteFrames(23);assert.equal(player.hp,85);
m.hp=0;rewardKill(m);assert(monsterFalls.at(-1).biting);
m=setupBite();world.abyssal=false;world.forest=true;assert(!secondGel(m));
console.log('OK mordida, oito direções, impacto único, fuga, esquiva, defesa, atordoamento, paredes, elite e morte')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false})
