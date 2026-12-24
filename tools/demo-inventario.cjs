// Uma cópia por modelo para experimentar combinações, sem tocar no progresso da campanha.
const fs=require('node:fs');
const target=process.argv[2]||'laminas-inventario.html';
process.argv[2]=target;
require('./demo.cjs');
const seed=`
if(!restoredVersion){
 for(let set=0;set<outfits.length;set++){
  for(let slot=0;slot<8;slot++){
   const sample=grantGear(set,slot,(set*3+slot)%8);
   if(set===8)wardrobe.worn[slot]=sample.id
  }
 }
 refreshWard();resizeLife();saveGame()
}
openWard();
$('gearNotice').textContent='Demonstração · 30 conjuntos. Toque nas peças para comparar.';
`;
fs.writeFileSync(target,fs.readFileSync(target,'utf8').replace("'teste-territorios'","'teste-inventario'").replace('</script>',()=>seed+'</script>'))
