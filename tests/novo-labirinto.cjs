const vm=require('node:vm'),open=require('./game.cjs'),db=new Map();
const run=code=>vm.runInContext(code,open(db,undefined,'',class{naturalWidth=0}),{displayErrors:false});
const old=run(`
leaveVisit();level=151;enterFloor();gold=355;
exploreDepth(world.field.indexOf(27));assert.equal(level,177);
const before=[mapSeed,world.cells.join(''),raidBook.keys.join()];
player.grace=0;hurtHero(99999,'teste',true);assert.equal(player.hp,0);before
`);
const fresh=run(`
assert.equal(player.hp,0);update(3.2);assert(visit);assert.equal(level,151);
assert.equal(highest,177);assert.equal(gold,355);assert.equal(world.chapter,3);
assert(visited.reduce((a,b)=>a+b)<26);assert.equal(world.entry,cellAt(player.x,player.y));
assert(world.enemies.every(m=>m.hp>0));
[mapSeed,world.cells.join('')]
`);
require('assert').notEqual(old[0],fresh[0]);require('assert').notEqual(old[1],fresh[1]);
run(`
assert(visit);leaveVisit();assert.equal(mapSeed,${fresh[0]});assert.equal(level,151);
exploreDepth(world.field.indexOf(27));assert.equal(raidBook.keys.join(),'${old[2]}');
$('visitOpen').listeners.click();assert(visit);leaveVisit();assert.equal(mapSeed,${fresh[0]});
enterSanctum();assert(world.throne);player.grace=0;hurtHero(99999,'chefe',true);stepLife(3.2);
assert(visit&&world.giant);assert.equal(world.chapter,3);assert.equal(level,151);assert.notEqual(mapSeed,${fresh[0]});
for(let i=0;i<20;i++){
 leaveVisit();level=50*i+1;enterFloor();const layout=world.cells.join('');
 if(i%2)enterSanctum();
 player.grace=0;hurtHero(999999,'teste',true);stepLife(3.2);
 assert(visit&&world.giant);assert.equal(world.chapter,i);assert.notEqual(layout,world.cells.join(''));assert.equal(level,50*i+1);
}
`);
console.log('OK novo mapa nos 20 territórios, câmaras, recarga e chaves')
