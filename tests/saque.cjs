const vm=require('node:vm'),open=require('./game.cjs');
vm.runInContext(`
const sample=['1,0625%','0,1875%','2,625%','1,75%','2,5%','10%'];
const oldRandom=Math.random;
for(let id=0;id<180;id++){
 const panel=guideText('section','');lootPanel(panel,id);
 const box=panel.children[0];
 if(id>=140){assert(box.textContent.includes('não deixa'));continue}
 assert.equal(box.children.length,1);box.open=true;box.listeners.toggle();
 const chapter=Math.floor(id/7),boss=id%7===6;
 for(const kind of boss?[2]:[0,1]){
  if(!boss)box.children[1].children[kind].listeners.click();
  const table=box.children.at(-1).children[1];
  assert.equal(table.children.length,9);
  for(let j=0;j<2;j++){
   const set=j?10+chapter:Math.floor(chapter/2);
   assert.equal(table.children[0].children[1+j].textContent,outfits[set].nome);
   for(let slot=0;slot<8;slot++){
    const row=table.children[1+slot],cell=row.children[1+j];
    assert.equal(row.children[0].textContent,parts[slot]);
    assert.equal(cell.children[0].className,'look'+set);
    assert.equal(cell.children[1].textContent,sample[2*kind+j])
   }
  }
 }
}
for(let chapter=0;chapter<20;chapter++){
 world.chapter=chapter;
 for(const kind of [0,1,2]){
  const m={king:kind===2,brute:kind===1};
  const before=wardrobe.items.length;
  Math.random=()=>[.1,.35,1][kind];
  if(!m.king)findLoot(m);
  findLoot({...m,summoned:true});assert.equal(wardrobe.items.length,before);
  for(const local of [false,true]){
   const rolls=[local?0:[.15,.4,.8][kind],.9999,.9999];
   if(!m.king)rolls.unshift(0);
   Math.random=()=>rolls.shift()??0;
   findLoot(m);
   const piece=wardrobe.items.at(-1);
   assert.equal(piece.set,local?10+chapter:Math.floor(chapter/2));
   assert.equal(piece.slot,7);assert.equal(piece.q,[4,5,7][kind]);
  }
 }
}
Math.random=oldRandom;
console.log('OK 180 fichas, 20 territórios, chances por peça e limites de saque.')
`,open(new Map(),undefined,'',class{naturalWidth=0}),{displayErrors:false});
