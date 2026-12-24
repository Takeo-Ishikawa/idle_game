const vm=require('node:vm'),open=require('./game.cjs');
const store=new Map();
const session=()=>open(store,undefined,'?teste=1',class{naturalWidth=0});
vm.runInContext(`
const gates=new Set();
for(let chapter=0;chapter<20;chapter++)for(let seed=1;seed<=20;seed++){
 const n=chapter*50+1,m=expedition(seed,n),f=flood(m.cells,m.exit,m.cols);
 assert.equal(m.cols*m.rows,4941);
 assert.equal(f.queue.length,m.cells.reduce((a,b)=>a+b));
 assert.equal(f.depths[m.entry],m.span);
 assert.equal(m.field[m.entry],1);
 assert.equal(m.room.enemies.filter(e=>e.king).length,1);
 assert.equal(m.room.lineage,n+49);
 assert.equal(m.exit,m.x0+9+(m.y0+12)*m.cols);
 gates.add(m.exit);
 const zones=new Set(),ids=new Set();
 for(const e of m.enemies){
   assert(f.depths[e.id]>0&&!ids.has(e.id));ids.add(e.id);
   const d=m.field[e.id];assert.equal(e.depth,chapter*50+d);
   assert.equal(e[species[chapter]],zoneAt(d));zones.add(e.zone)
 }
 assert.equal(zones.size,6);
 let steps=new Set();
 for(let j=m.entry;j!==m.exit;j=f.prev[j]){
   steps.add(m.field[j]);assert(m.field[f.prev[j]]>=m.field[j])
 }
 assert.equal(steps.size,49);
 assert(m.enemies.some(e=>e.zone===5&&f.depths[e.id]<=4));
 assert.equal(expedition(seed,n).exit,m.exit)
}
assert(gates.size>12);
start(8);
const first=world.entry;
const mid=world.field.indexOf(27);
Object.assign(player,center(mid));update(0);
assert.equal(level,27);
const savedKeys=raidBook.keys.join(),checkpoint=world.checkpoint;
for(const id of [first,mid]){Object.assign(player,center(id));update(0)}
assert.equal(raidBook.keys.join(),savedKeys);assert.equal(world.checkpoint,checkpoint);
assert.equal(localDepth(),27);assert(world.giant);assert.equal(mapMarkers().exit,null);
player.hp=0;player.down=.02;update(.04);assert.equal(cellAt(player.x,player.y),mid);
saveGame()
`,session());
vm.runInContext(`
assert(world.giant&&world.slimeDen);assert.equal(level,27);assert.equal(localDepth(),27);
assert(visited[world.entry]&&visited[world.checkpoint]);
assert(world.enemies.some(m=>m.hp>0));
const old=world.room;
Object.assign(player,center(world.exit));update(0);
assert.equal(world,old);assert(world.throne&&world.atlas);
assert.equal(level,50);assert(!portalOpen());assert.equal(world.enemies.length,9);
const tile=world.atlas.x0+9+(world.atlas.y0+11)*81;
assert(world.atlas.visited[tile]);drawMini();saveGame()
`,session());
vm.runInContext(`
assert(world.atlas&&world.throne);assert.equal(level,50);
for(const m of world.enemies){m.hp=0;if(m.king){rewardKill(m);m.deathTime=4.8}}
audienceStep(.1);assert(!portalOpen());advanceAudience();advanceAudience();assert(!portalOpen());advanceAudience();
assert(portalOpen());Object.assign(player,center(world.exit));update(0);
assert.equal(level,51);assert(world.giant&&world.forest);
assert.equal(localDepth(),1);
console.log('OK 400 territórios, 49 marcos, seis zonas, entrada livre, recarga, portal e transição para a floresta.')
`,session());
