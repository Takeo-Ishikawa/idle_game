const vm=require('vm'),open=require('../tests/game.cjs');
for(let seed=1;seed<=5;seed++)vm.runInContext(`
saveGame=()=>true;paintMap=updateHUD=paintItems=record=burst=()=>{};
$('demoFloor').value=951;$('demoGo').listeners.click();rootSeed=${seed};prepareFloor();
turnAuto(true);let i=0,deaths=0;
for(;i<30*450&&level<=1000;i++){
 let live=player.hp>0;update(1/30);if(live&&!player.hp)deaths++
}
console.log(${seed},level,i/30,deaths);
`,open(new Map(),undefined,'?teste=1',class{naturalWidth=0}))
