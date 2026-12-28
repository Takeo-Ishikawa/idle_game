const vm=require('node:vm'),open=require('./game.cjs'),db=new Map();
const run=code=>vm.runInContext(code,open(db,undefined,'',class{naturalWidth=0}),{displayErrors:false});
run(`
leaveVisit();
const original=world.cells.slice(),old={...player},monsters=world.enemies;world.enemies=[];
world.cells.fill(0);
for(let x=1;x<6;x++)world.cells[COLS+x]=1;
Object.assign(player,center(COLS+2));
walk(player,0,96,9);
assert(player.y+15<2*TILE);assert(player.y>=2*TILE-21);
const x0=player.x;walk(player,29,29,9);
assert(Math.abs(player.x-x0-29)<.001);assert(player.y+15<2*TILE);
player.y=2*TILE-10;alignFeet();assert(player.y+15<2*TILE);
walk(player,0,-57,9);assert(player.y>=TILE&&player.y<TILE+2);
world.cells=original;player=old;world.enemies=monsters;
gold=783;player.grace=0;
for(let i=0;i<8;i++)wardrobe.worn[i]=grantGear(10,i,1).id;
grantGear(12,4,4);equipment.shards=59;
refreshWard();resizeLife();assert(hasSets);
hurtHero(99999,'Teste',true);
assert.equal(player.hp,0);assert(!hasSets);assert.equal(wardrobe.items.length,0);
assert(wardrobe.worn.every(v=>v===null));assert.equal(equipment.shards,0);
findLoot({king:true});assert.equal(wardrobe.items.length,0);
`);
run(`
assert.equal(gold,783);assert.equal(player.hp,0);assert.equal(wardrobe.items.length,0);
stepLife(3.2);assert(visit);assert.equal(player.hp,maxLife());assert(swordDamage()>0);
openWard();assert($('leftGear').children[0].className.includes('starter'));
`);
run(`
assert(visit);assert.equal(gold,783);assert(!hasSets);assert.equal(wardrobe.items.length,0);
raidBook.keys[0]=1;enterRaid(0);assert(raid);grantGear(1,5,2);player.grace=0;
hurtHero(99999,'Dungeon',true);stepLife(3.2);assert(!raid);assert.equal(wardrobe.items.length,0);
`);
console.log('OK paredes, deslizamento, recarga durante derrota, espada inicial e dungeon');
