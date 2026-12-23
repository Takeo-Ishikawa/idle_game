const fs=require('fs'),vm=require('vm'),g=require('./game.cjs')(new Map(),undefined,'?teste=1');
vm.runInContext(`(async()=>{
const all=Array.from({length:180},(_,id)=>guideSprite(id)[0]);
await Promise.all([...new Set(all)].map(a=>{requestSheet(a);return a.decode()}));
for(let i=0;i<180;i++){
 const pic=guidePicture(i),a=pic.getContext('2d').getImageData(0,0,320,320).data;
 let count=0;
 for(let j=3;j<a.length;j+=4)if(a[j]>90)count++;
 assert(count>100,'empty '+i);
}
$('demoFloor').value=1000;$('demoGo').listeners.click();turnAuto(false);scanBeasts();openGuide();
assert($('guide').open);assert(bestiary[139]);
$('guideKind').value='all';guideRefresh();assert.equal($('guideList').children.length,180);
$('guideFind').value='imperatriz';guideRefresh();assert.equal($('guideList').children.length,1);
$('guideList').children[0].listeners.click();
$('guideArea').value='0';guideRefresh();assert.equal($('guideList').children[0].textContent,'Nenhum registro com esses filtros.');
$('guideClose').listeners.click();assert(!$('guide').open);
console.log('OK 180 sprites, abrir, selecionar, filtrar e fechar')
})()`,g).catch(e=>{console.error(e);process.exitCode=1})
