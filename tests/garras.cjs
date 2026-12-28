const vm=require('vm'),open=require('./game.cjs');
vm.runInContext(`
leaveVisit();world.cells.fill(1);const template=world.enemies.find(m=>m.slime===0);
function setupClaw(d=0){
 Object.assign(player,{x:360,y:360,hp:100,grace:0,swing:null,direction:3});
 guardKey=false;guards.delete(player);dodges.delete(player);
 const a=d*Math.PI/4,m={...template,x:360-40*Math.sin(a),y:360-40*Math.cos(a),slime:3,contact:10,brute:false,hp:99};
 world.enemies=[m];return m
}
function clawFrames(n){for(let i=0;i<n;i++)stepContact(.02)}
for(let d=0;d<8;d++){
 const m=setupClaw(d);clawFrames(17);assert.equal(m.claw04.dir,d);assert.equal(player.hp,100);
 clawFrames(1);assert.equal(player.hp,96);assert.equal(clawPose(m),6);
 clawFrames(19);assert.equal(player.hp,96);assert.equal(clawPose(m),7);
 clawFrames(1);assert.equal(player.hp,90);assert.equal(clawPose(m),8);
 clawFrames(20);assert.equal(player.hp,90);assert(!m.claw04)
}
let m=setupClaw();clawFrames(18);player.x=396;player.y=320;clawFrames(21);assert.equal(player.hp,96);
m=setupClaw();clawFrames(15);dodgeNow(1,0);clawFrames(4);assert.equal(player.hp,100);dodges.delete(player);clawFrames(20);assert.equal(player.hp,94);
for(const n of [16,36]){
 m=setupClaw();clawFrames(n);guardKey=true;updateGuard(player,.02);clawFrames(2);
 assert(m.claw04.stunned&&player.swing.counter);assert.equal(clawPose(m),11);clawFrames(59);assert(m.claw04.stunned);assert.equal(player.hp,n===16?100:96);clawFrames(1);assert(!m.claw04)
}
m=setupClaw();guardKey=true;updateGuard(player,.02);updateGuard(player,.3);clawFrames(40);assert.equal(player.hp,97);
m=setupClaw();clawFrames(8);world.cells[cellAt(360,330)]=0;clawFrames(33);assert.equal(player.hp,100);
world.cells.fill(1);m=setupClaw();m.brute=true;m.contact=15;clawFrames(39);assert.equal(player.hp,85);
m.hp=0;rewardKill(m);assert(monsterFalls.at(-1).clawing);
m=setupClaw();world.abyssal=false;assert(!fourthGel(m));
console.log('OK garras, oito direções, dois cortes, fuga, esquiva, defesa, atordoamento, paredes, elite e morte')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false})
