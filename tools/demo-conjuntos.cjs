// Uma cópia por modelo para experimentar combinações, sem tocar no progresso da campanha.
const fs=require('node:fs');
const target=process.argv[2]||'laminas-conjuntos.html';
process.argv[2]=target;
require('./demo.cjs');
const seed=`
if(!restoredVersion){
 for(let set=0;set<outfits.length;set++){
  for(let slot=0;slot<8;slot++){
   const sample=grantGear(set,slot,(set*3+slot)%8);
   if(set===10)wardrobe.worn[slot]=sample.id
  }
 }
 refreshWard();resizeLife();saveGame()
}
openWard();
$('gearNotice').textContent='Demonstração · Abra Conjuntos para experimentar os 20 efeitos.';
`;
fs.writeFileSync(target,fs.readFileSync(target,'utf8').replace("'teste-territorios'","'teste-conjuntos'").replace('</script>',()=>seed+'</script>'))
