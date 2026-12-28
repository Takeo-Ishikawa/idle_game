const vm=require('vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();world.cells.fill(1);const template=world.enemies.find(m=>m.slime===0);
function setupTongue(d=0){
 Object.assign(player,{x:360,y:360,hp:100,grace:0,swing:null,direction:3});
 guardKey=false;guards.delete(player);dodges.delete(player);
 const a=d*Math.PI/4,m={...template,x:360-96*Math.sin(a),y:360-96*Math.cos(a),slime:5,contact:10,brute:false,hp:99};
 world.enemies=[m];return m
}
function tongueFrames(n){for(let i=0;i<n;i++)stepContact(.02)}
for(let d=0;d<8;d++){
 const m=setupTongue(d);tongueFrames(30);assert.equal(m.tongue06.dir,d);assert.equal(player.hp,100);assert.equal(tonguePose(m),6);
 tongueFrames(10);assert.equal(player.hp,100);assert.equal(tonguePose(m),7);
 tongueFrames(1);assert.equal(player.hp,90);tongueFrames(4);assert(distance(m,player)>54&&distance(m,player)<96);tongueFrames(6);assert(Math.abs(distance(m,player)-54)<.01);
 tongueFrames(34);assert.equal(player.hp,90);assert(!m.tongue06)
}
let m=setupTongue();const other={...m,y:316,hp:99,slime:4,smash05:{t:0,stunned:true,struck:true}};world.enemies.push(other);tongueFrames(52);assert(player.y<360&&distance(player,other)>=bodyRadius(player)+bodyRadius(other));m=setupTongue();tongueFrames(19);player.x+=13;tongueFrames(33);assert.equal(player.hp,100);
m=setupTongue();tongueFrames(8);player.y+=50;tongueFrames(50);assert.equal(player.hp,100);
m=setupTongue();tongueFrames(38);dodgeNow(1,0);tongueFrames(6);assert.equal(player.hp,100);assert.equal(player.y,360);
m=setupTongue();tongueFrames(38);guardKey=true;updateGuard(player,.02);tongueFrames(3);
assert(m.tongue06.stunned&&player.swing.counter);assert.equal(tonguePose(m),11);tongueFrames(59);assert(m.tongue06.stunned);assert.equal(player.hp,100);tongueFrames(1);assert(!m.tongue06);
m=setupTongue();guardKey=true;updateGuard(player,.02);updateGuard(player,.3);tongueFrames(45);assert.equal(player.hp,97);assert.equal(player.y,360);
m=setupTongue();tongueFrames(8);world.cells[cellAt(360,330)]=0;paintTongue(m);assert(m.tongue06.limit<96);tongueFrames(45);assert.equal(player.hp,100);
m=setupTongue();tongueFrames(5);assert(!m.tongue06);
world.cells.fill(1);m=setupTongue();m.brute=true;m.contact=15;tongueFrames(45);assert.equal(player.hp,85);
m.hp=0;rewardKill(m);assert(monsterFalls.at(-1).lashing);
m=setupTongue();world.abyssal=false;assert(!sixthGel(m));
console.log('OK língua, oito direções, impacto único, puxão, fuga, esquiva, defesa, atordoamento, paredes, elite e morte')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false})
