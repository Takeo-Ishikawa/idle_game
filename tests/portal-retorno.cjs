const vm=require('vm'),open=require('./game.cjs'),db=new Map();
const run=code=>vm.runInContext(code,open(db,undefined,'',class{naturalWidth=0}));
const pack=run(`
assert(visit);leaveVisit();assert(atGate());assert(!$('returnGate').hidden);render();
assert($('visitOpen').hidden);assert.equal(typeof refineSword,'undefined');
assert.equal(typeof missions,'undefined');assert.equal(typeof ranks,'undefined');
gold=851;wardrobe.worn[5]=grantGear(7,5,3).id;grantGear(0,1,1);refreshWard();
const bag=JSON.stringify(wardrobe),spawn=center(world.entry);
Object.assign(player,center(world.exit));updateHUD();
assert($('returnGate').hidden);useGate();assert(!visit);
$('visitOpen').listeners.click();assert(!visit);
Object.assign(player,spawn);updateHUD();player.hp=68;
$('returnGate').listeners.click();assert(visit);assert($('returnGate').hidden);
assert.equal(player.hp,68);assert.equal(gold,851);assert.equal(JSON.stringify(wardrobe),bag);
[bag,mapSeed,world.enemies.length]
`);
run(`
assert(visit);leaveVisit();assert.equal(gold,851);assert.equal(player.hp,68);
assert.equal(JSON.stringify(wardrobe),${JSON.stringify(pack[0])});
assert.equal(mapSeed,${pack[1]});assert.equal(world.enemies.length,${pack[2]});
window.listeners.keydown({key:'e',preventDefault(){}});assert(visit);leaveVisit();
player.hp=0;syncGate();useGate();assert(!visit);assert($('returnGate').hidden);
`);
console.log('OK portal, proximidade, volta, recarga, ouro, vida, equipamento, mochila e mapa')
