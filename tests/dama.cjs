const vm=require('vm'),open=require('./game.cjs');
vm.runInContext(`
start(1);leaveVisit();enterSanctum();
const queen=world.enemies.find(m=>m.king);
function resetDama(d=0){
 const a=d*Math.PI/4;
 Object.assign(player,{x:queen.x+40*Math.sin(a),y:queen.y+40*Math.cos(a),hp:100,grace:0,swing:null,direction:3});
 guardKey=false;guards.delete(player);dodges.delete(player);
 Object.assign(queen,{hp:queen.max,swipe:null,strikeIn:0,stagger:0,furious:false,furyLeft:0,hit:0});
 world.enemies=[queen];return world.ritual={rest:1.95,slow:0,seal:0,index:0,wave:0,since:0}
}
function spellTest(n,d=0){
 const b=resetDama(d);b.wave=n?3:0;b.index=n-1;prepareCast(b,queen);return b
}
for(let d=0;d<8;d++){
 resetDama(d);assert.equal(damaPose(queen)[2],d);
 stepContact(.24);assert.equal(queen.swipe.dir,d);assert.equal(player.hp,100);
 stepContact(.25);assert(player.hp<100);const after=player.hp;stepContact(.4);assert.equal(after,player.hp);
 for(let i=0;i<4;i++){
   const b=spellTest(i,d);assert.equal(damaPose(queen)[2],d);
   assert.equal(b.cast.kind,['brood','mire','rift','tide'][i]);
   stepContact(.75);assert.equal(player.hp,100);assert(!queen.swipe);
   releaseCast(b,queen);assert.equal(damaPose(queen)[2],d);
   if(i===0)assert.equal(world.enemies.length,3);
   else {assert(player.hp<100);assert([0,b.slow,b.seal,b.push][i])}
 }
}
for(let i=1;i<4;i++){
 const b=spellTest(i);dodgeNow(1,0);releaseCast(b,queen);
 assert.equal(player.hp,100);assert(!b.seal&&!b.push&&!b.slow)
}
for(const i of [2,3]){
 let b=spellTest(i);guardKey=true;updateGuard(player,.01);releaseCast(b,queen);
 assert(player.swing?.counter&&queen.stagger>0&&!b.seal&&!b.push);assert.equal(player.hp,100);
 b=spellTest(i);guardKey=true;updateGuard(player,.01);updateGuard(player,.25);releaseCast(b,queen);
 assert(player.hp<100&&player.hp>65&&!b.seal&&!b.push);
 b=spellTest(i);guardKey=true;player.direction=0;updateGuard(player,.01);releaseCast(b,queen);assert(b.seal||b.push)
}
{const fight=spellTest(0);player.swing={charged:true,power:1,a:-Math.PI/2,dir:3,phase:.35,stage:0};update(.02);assert(!fight.cast&&queen.stagger>0&&queen.hp<queen.max)}
{const fight=spellTest(2);fight.cast.left=.01;guardKey=true;update(.02);assert(queen.stagger>0&&!fight.seal&&player.hp===100)}
let b=spellTest(1);guardKey=true;updateGuard(player,.01);releaseCast(b,queen);assert(b.slow);
b=spellTest(0);breakBrood(queen,{charged:true,power:.9});assert(b.cast);breakBrood(queen,{charged:true,power:1});assert(!b.cast&&b.wave===1&&queen.stagger>0);
b=spellTest(0);breakBrood(queen,{moon:true});assert(!b.cast&&b.wave===1);
b=resetDama();stepContact(.3);player.y=queen.y-40;stepContact(.2);assert.equal(player.hp,100);
b=resetDama();stepContact(.3);guardKey=true;updateGuard(player,.01);stepContact(.2);assert(queen.stagger>0&&player.swing.counter);
b=resetDama();stepContact(.3);queen.hp=queen.max*.4;stepQueen(.01);assert(queen.furious&&queen.furyLeft>0&&!queen.swipe);
stepQueen(1.7);b.wave=3;b.index=1;b.rest=0;stepQueen(.02);assert.equal(b.cast.zones.length,3);
queen.hp=0;rewardKill(queen);assert(!world.ritual&&!portalOpen());
for(const t of [.1,.6,1,1.5,1.9,2.5,3.1,4.8]){
 queen.deathTime=t;assert.equal(damaPose(queen)[0],t<1.8?4:5);assert(!portalOpen())
}
assert(audienceStep(.01));for(let i=0;i<3;i++){assert(!portalOpen());advanceAudience()}
assert(portalOpen());Object.assign(player,center(world.exit));update(.01);assert(world.forest&&level===51);console.log('OK Dama, oito rumos, garras, quatro magias, defesa, esquiva, interrupção, fúria, purificação e portal')
`,open(new Map(),undefined,'?teste=1',class{naturalWidth=0}),{displayErrors:false})
