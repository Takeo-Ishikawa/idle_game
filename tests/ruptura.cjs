const vm=require('vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();world.cells.fill(1);const template=world.enemies.find(m=>m.slime===0);
function setupSmash(d=0){
 Object.assign(player,{x:360,y:360,hp:100,grace:0,swing:null,direction:3});
 guardKey=false;guards.delete(player);dodges.delete(player);
 const a=d*Math.PI/4,m={...template,x:360-64*Math.sin(a),y:360-64*Math.cos(a),slime:4,contact:10,brute:false,hp:99};
 world.enemies=[m];return m
}
function smashFrames(n){for(let i=0;i<n;i++)stepContact(.02)}
for(let d=0;d<8;d++){
 const m=setupSmash(d);smashFrames(34);assert.equal(m.smash05.dir,d);assert.equal(player.hp,100);assert.equal(smashPose(m),6);
 smashFrames(1);assert.equal(player.hp,90);assert.equal(smashPose(m),7);
 smashFrames(43);assert.equal(player.hp,90);assert(!m.smash05)
}
for(const deg of [59,61]){
 const gel=setupSmash();smashFrames(10);const angle=deg*Math.PI/180;player.x=gel.x+50*Math.sin(angle);player.y=gel.y+50*Math.cos(angle);smashFrames(26);assert.equal(player.hp,deg===59?90:100)
}
let m=setupSmash();smashFrames(16);player.x=410;player.y=310;smashFrames(24);assert.equal(player.hp,100);
m=setupSmash();smashFrames(10);player.y+=22;smashFrames(26);assert.equal(player.hp,100);
m=setupSmash();smashFrames(32);dodgeNow(1,0);smashFrames(6);assert.equal(player.hp,100);
m=setupSmash();smashFrames(32);guardKey=true;updateGuard(player,.02);smashFrames(3);
assert(m.smash05.stunned&&player.swing.counter);assert.equal(smashPose(m),11);smashFrames(59);assert(m.smash05.stunned);assert.equal(player.hp,100);smashFrames(1);assert(!m.smash05);
m=setupSmash();guardKey=true;updateGuard(player,.02);updateGuard(player,.3);smashFrames(40);assert.equal(player.hp,97);
m=setupSmash();smashFrames(8);world.cells[cellAt(360,330)]=0;smashGround(m);assert(m.smash05.rays[16].y<64);smashFrames(33);assert.equal(player.hp,100);
m=setupSmash();smashFrames(5);assert(!m.smash05);
world.cells.fill(1);m=setupSmash();m.brute=true;m.contact=15;smashFrames(39);assert.equal(player.hp,85);
m.hp=0;rewardKill(m);assert(monsterFalls.at(-1).smashing);
m=setupSmash();world.abyssal=false;assert(!fifthGel(m));
console.log('OK ruptura, oito direções, impacto único, fuga, esquiva, defesa, atordoamento, paredes, elite e morte')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false})
