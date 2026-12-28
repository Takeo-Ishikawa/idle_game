const vm=require('node:vm'),open=require('./game.cjs'),db=new Map();
const run=code=>vm.runInContext("const click=id=>$(id).listeners.click();"+code,open(db,undefined,'',class{naturalWidth=0}));
const wanted=run(`
assert(visit);assert(!$('chestOpen').hidden);leaveVisit();assert($('chestOpen').hidden);
click('chestOpen');assert(!$('chest').open);
gold=732;const one=grantGear(9,5,7),two=grantGear(10,0,5);
wardrobe.worn[0]=two.id;refreshWard();resizeLife();
equipment.items=[{id:1,slot:1,level:2,set:1,rarity:2}];equipment.nextId=2;
useGate();assert(visit);
const rect=campCanvas.getBoundingClientRect(),v=campFrame();
campCanvas.listeners.pointerdown({button:0,clientX:rect.left+(620-v.x)*v.scale*rect.width/campCanvas.width,clientY:rect.top+(520-v.y)*v.scale*rect.height/campCanvas.height});
assert($('chest').open);assert(!playingNow());
for(const n of [0,-1,'abc',1.5,999]){$('coins').value=n;click('moveCoins');assert.equal(gold,732)}
$('coins').value='500';click('moveCoins');assert.equal(gold,232);assert.equal(vault.gold,500);
click('moveStock');assert.equal(wardrobe.items.length,1);assert.equal(vault.legacy.length,1);assert.equal(wornAt(0),two);
$('chestGrid').children[0].listeners.click();click('movePiece');assert(!wornAt(0));assert.equal(player.lifeCap,maxLife());
assert.equal(vault.items.length,2);click('chestClose');leaveVisit();
const bag=JSON.stringify(vault);grantGear(3,2,2);player.grace=0;hurtHero(99999,'Teste',true);
assert.equal(player.hp,0);assert.equal(gold,232);assert.equal(wardrobe.items.length,0);bag
`);
run(`
assert.equal(JSON.stringify(vault),${JSON.stringify(wanted)});stepLife(3.1);assert(visit);
click('chestOpen');click('collectTab');click('maxCoins');click('moveCoins');assert.equal(gold,732);assert.equal(vault.gold,0);
$('chestGrid').children[0].listeners.click();click('movePiece');assert.equal(wardrobe.items.length,1);
click('moveStock');assert.equal(wardrobe.items.length,2);assert.equal(equipment.items.length,1);
assert.equal(wardrobe.items[0].extra.length,7);assert.equal(vault.items.length,0);assert(!wornAt(0));
`);
run(`
assert.equal(gold,732);assert.equal(wardrobe.items.length,2);click('chestOpen');
const state=JSON.stringify([gold,vault,wardrobe,equipment]);localStorage.setItem=()=>{throw Error('quota')};
click('moveStock');click('maxCoins');click('moveCoins');assert.equal(JSON.stringify([gold,vault,wardrobe,equipment]),state)
`);
console.log('OK baú, ouro, peças antigas e atuais, equipamento, morte, recarga, retirada e falha de gravação')
