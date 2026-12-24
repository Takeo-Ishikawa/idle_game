const vm=require('node:vm'),open=require('./game.cjs');
const db=new Map(),session=()=>open(db,undefined,'?teste=1',class{naturalWidth=0});
function run(code){vm.runInContext(code,session(),{displayErrors:false})}
run(`
assert.equal(typeof summonEquipment,'undefined');
highest=1000;raidBook.gems=100;
openWard();assert.equal(wardrobe.items.length,0);assert.equal(equipment.items.length,0);
assert.equal($('packGrid').children.length,0);assert.equal(raidBook.gems,100);
$('wardBack').listeners.click();
const random=Math.random;
for(let slot=0;slot<8;slot++){
 const rolls=[0,.9,0,slot/8];
 Math.random=()=>rolls.shift();
 findLoot({brute:false});
}
Math.random=random;
$('tab0').listeners.click();assert($('ward').open);assert.equal($('packGrid').children.length,8);
const tap=id=>$(id).listeners.click();
const base=maxLife(),power=bladeDamage(0);
$('rightGear').children[0].listeners.click();assert.equal($('packGrid').children.length,1);
$('packGrid').children[0].listeners.click();tap('wearPiece');assert(maxLife()>base);assert.equal(wornAt(0).id,1);
$('packFilter').value='all';paintBag(true);
for(const x of wardrobe.items.slice(1)){inspect(x);tap('wearPiece')}
assert.equal($('packGrid').children.length,0);assert(bladeDamage(0)>power);assert.equal(weaponSheet.set,0);assert.equal(weaponSheet.src,outfits[0].url);assert(outfits[0].arquivo.includes('t1-aprendiz'));
const strong=grantGear(9,5,7);inspect(strong);tap('wearPiece');
assert.equal(wornAt(5).id,strong.id);assert.equal($('packGrid').children.length,1);assert.equal(wornAt(5).extra.length,7);
assert(validPack(wardrobe));assert(!validPack({...wardrobe,worn:Array(8).fill(1)}));
$('leftGear').children[0].listeners.click();tap('wearPiece');assert.equal(wornAt(5),null);
inspect(strong);tap('wearPiece');assert.equal(wornAt(5).set,9);
inspect(wardrobe.items[5]);tap('breakPiece');assert.equal(wardrobe.items.length,9);tap('breakPiece');assert.equal(wardrobe.items.length,8);
tap('wardBack');const before=wardrobe.items.length;findLoot({summoned:true,king:true});assert.equal(wardrobe.items.length,before);
findLoot({king:true});assert.equal(wardrobe.items.length,before+1);
gold=500;refineOrbit();assert.equal(armedSlots.length,1);assert(saveGame());
`);
run(`
assert.equal(restoredVersion,18);assert.equal(wornAt(5).set,9);assert.equal(wornAt(5).extra.length,7);assert.equal(wardrobe.items.length,9);
assert.equal(armedSlots.length,1);assert(wearStats[5]>=31);assert.equal(player.lifeCap,maxLife());
const data=JSON.parse(localStorage.getItem(saveKey));assert(!data.inventory);
data.version=16;data.inventory=Array(32).fill(0);data.inventory[0]=2;data.inventory[10]=8;delete data.wardrobe;delete data.orbitRanks;
data.equipment.items=[{id:1,slot:0,set:0,rarity:0,level:1}];data.equipment.nextId=2;data.equipment.equipped[0]=1;
localStorage.setItem(saveKey,JSON.stringify(data))
`);
run(`
assert.equal(restoredVersion,16);assert.equal(wornAt(0).id,-1);assert.equal(orbitRanks.length,8);assert.equal(Math.max(...orbitRanks),8);
assert.equal(wardrobe.items.length,0);grantGear(0,0,0);openWard();inspect(wardrobe.items[0]);changePiece('wear');assert.equal(equipment.equipped[0],null);
inspect(oldPiece(equipment.items[0]));changePiece('wear');assert.equal(wardrobe.worn[0],null);assert(equipmentBoosts[0]>1);
localStorage.setItem(saveKey,'concurrent');inspect(wardrobe.items[0]);changePiece('wear');assert.equal(wornAt(0).id,-1);assert($('inspectGear').open)
`);
console.log('OK mochila, filtros, oito slots, troca, atributos, desmontagem, saque, recarga, migração v16 e conflito de gravação.');
