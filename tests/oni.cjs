const vm=require('node:vm'),open=require('./game.cjs'),db=new Map();
const run=(code,ctx=open(db,undefined,'',class{naturalWidth=0}))=>vm.runInContext(code,ctx,{displayErrors:false});
run(`
assert(visit&&canvas.hidden&&!campCanvas.hidden);assert.equal(visit.x,542);
campCanvas.getBoundingClientRect=()=>({left:0,top:0,width:768,height:512});
const press={clientX:230,clientY:324,pointerId:1,button:0,preventDefault(){}};
campCanvas.listeners.pointerdown(press);assert.equal($('stick').dataset.visible,'1');
campCanvas.listeners.pointermove({...press,clientX:272});walkCamp(.03);assert(visit.x>542);
campCanvas.listeners.pointerup(press);assert.equal($('stick').dataset.visible,'0');
const t=timer;loop(750);assert.equal(timer,t);
window.listeners.keydown({key:'d',preventDefault(){}});walkCamp(.03);
assert(visit.x>542);window.listeners.keyup({key:'d'});saveGame()
`);
run(`
assert(visit.x>542);campCanvas.getBoundingClientRect=()=>({left:0,top:0,width:768,height:512});
campCanvas.listeners.pointerdown({clientX:385,clientY:110,button:0});
for(let i=0;i<160&&visit;i++){assert(passable(0,visit.x,visit.y));walkCamp(.035)}
assert(!visit);assert(!canvas.hidden&&campCanvas.hidden);
gold=333;const m=world.enemies[0];m.hp=0;player.hp=0;player.down=.01;update(.03);
assert(visit);assert.equal(gold,333);assert.equal(m.hp,0);assert(player.hp>0);
$('visitOpen').listeners.click();for(let i=0;i<160&&visit;i++)walkCamp(.035);assert(!visit);saveGame()
`);
run(`
assert(!visit);assert.equal(gold,333);
world.cells.fill(1);player.x=240;player.y=240;player.grace=60;
const template=world.enemies[1];const dmg=swordDamage();
for(const [dir,[dx,dy]] of [[0,1],[-1,0],[1,0],[0,-1]].entries()){
 player.swing=null;
 const enemy=d=>({...template,x:240+d*dx,y:240+d*dy,max:500,hp:500,hit:0,formBoost:1,brute:false});
 const front=enemy(13),back=enemy(-14),far=enemy(250);
 world.enemies=[front,back,far];flowCell=-1;
 for(let i=0;i<24;i++)update(.03);
 assert(!player.swing);assert.equal(front.hp,500);
 player.aim=Math.atan2(dy,dx);
 const tap={button:0,pointerId:2,clientX:700,clientY:425,preventDefault(){}};
 canvas.listeners.pointerdown(tap);canvas.listeners.pointerup(tap);
 for(let i=0;i<5;i++)update(.03);
 assert.equal(player.swing.dir,dir);assert.equal(front.hp,500);
 for(let i=0;i<11;i++)update(.03);
 assert.equal(front.hp,500-dmg);assert.equal(back.hp,500);assert.equal(far.hp,500);
 for(let i=0;i<25;i++)update(.03);
 assert.equal(front.hp,500-dmg);assert(!player.swing);
}
player.swing=null;world.enemies=[{x:300,y:240,hp:100}];ranks[5]=100;
world.cells[cellAt(270,240)]=0;player.aim=0;attackNow();
assert(!swordConnects(world.enemies[0],stepSword(.19)));player.swing=null;
world.cells.fill(1);world.ritual={seal:1};attackNow();stepSword(.03);assert(!player.swing);
world.ritual=null;attackNow();stepSword(.03);world.enemies[0].x=200;
const impact=stepSword(.16);assert(impact);assert(!swordConnects(world.enemies[0],impact));
assert(swordConnects({x:260,y:246,hp:20},impact));
assert(!swordConnects({x:242,y:260,hp:20},impact));
console.log('OK acampamento, toque, teclado, derrota, salvamento e corte nas quatro direções.')
`)
run(`
const pad=$('stick'),attack=$('attack'),zone=canvas;
canvas.getBoundingClientRect=()=>({top:180,left:0,width:360,height:246});
$('resourceNav').getBoundingClientRect=()=>({top:580});
const finger={pointerId:7,button:0,clientX:88,clientY:350,preventDefault(){}};
canvas.listeners.pointerdown(finger);
assert.equal(pad.style.left,'88px');assert.equal(pad.style.top,'350px');assert.equal(moveX(),0);
canvas.listeners.pointermove({...finger,clientX:215});
assert(moveX()>.9);assert.equal(moveY(),0);assert(!player.swing);
const second={...finger,pointerId:8,clientX:263,clientY:500};
zone.listeners.pointerdown(second);assert.equal(attack.style.left,'263px');assert.equal(attack.style.top,'500px');
assert.equal(player.swing.dir,2);
canvas.listeners.pointermove({...finger,clientX:88,clientY:290});
assert.equal(moveY(),-1);assert.equal(player.swing.dir,2);
zone.listeners.pointerup(second);assert.equal(moveY(),-1);assert.equal(attack.dataset.visible,'0');
canvas.listeners.pointercancel(finger);assert.equal(moveY(),0);assert.equal(pad.dataset.visible,'0');
zone.listeners.pointerdown({...finger,clientX:3,clientY:577});
assert.equal(pad.style.left,'56px');assert.equal(pad.style.top,'524px');assert.equal(moveX(),0);
zone.listeners.lostpointercapture(finger);assert.equal(pad.dataset.visible,'0');
canvas.listeners.pointerdown({...second,clientX:354,clientY:366});
assert.equal(attack.style.left,'304px');assert.equal(attack.style.top,'366px');
canvas.listeners.pointerup(second);
stepSword(.6);stepSword(.02);assert(!player.swing);
window.listeners.keydown({key:' ',repeat:true,preventDefault(){}});assert(!player.swing);
window.listeners.keydown({key:'j',preventDefault(){}});assert(player.swing);
player.swing=null;canvas.listeners.pointerdown(finger);window.listeners.blur();assert.equal(moveX(),0);
canvas.listeners.pointerdown(finger);canvas.listeners.pointermove({...finger,clientX:140});
assert(moveX()>0);$('more').open=true;$('more').listeners.toggle();assert.equal(moveX(),0);assert.equal(pad.dataset.visible,'0');
zone.listeners.pointerdown(second);assert.equal(attack.dataset.visible,'0');assert(!player.swing);$('more').open=false;
switchTab(1);attackNow();assert(!player.swing);$('upgradeSlots').listeners.click();assert($('slotMenu').open);
$('slotClose').listeners.click();switchTab(0);$('tab0').listeners.click();assert($('ward').open);attackNow();assert(!player.swing);
console.log('OK dois dedos, cancelamento, teclado, menu, treino e inventário.')
`)
