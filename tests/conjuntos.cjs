const vm=require('vm'),open=require('./game.cjs'),db=new Map();
const run=code=>vm.runInContext(code,open(db,undefined,'?teste=1',class{naturalWidth=0}),{displayErrors:false});
run(`
start(27);player.grace=0;
const equip=(i,n=8)=>{
 wardrobe.worn.fill(null);
 for(let k=0;k<n;k++)wardrobe.worn[k]=grantGear(i+9,k,0).id;
 refreshWard();setRun={spent:false,cool:{}};setField={};player.hp=maxLife();player.lifeCap=maxLife();player.grace=0;
 world.enemies=[];setTick(0);
};
function spawn(dx=4){
 const m={x:player.x+dx,y:player.y,id:2,max:1000,hp:1000,hit:0,brute:false,slime:0,value:7};
 world.enemies.push(m);return m
}
for(let i=1;i<=20;i++){
 for(let n=1;n<=8;n++){equip(i,n);assert.equal(gradesSet[i],n>>1);assert(!effectText(i,gradesSet[i]).includes('undefined'))}
}
equip(1);let hp=player.hp;hurtHero(4,'teste',true);assert.equal(hp,player.hp);
equip(2);let m=spawn();setStrike(m,100,1);for(let j=0;j<4;j++)setMobTick(m,1);assert.equal(m.hp,820);
equip(3);m=spawn();setStrike(m,100,.5);assert.equal(m.hp,910);
equip(4);const rand=Math.random;Math.random=()=>0;hp=player.hp;hurtHero(80,'teste',true);assert.equal(hp,player.hp);Math.random=rand;
equip(5);m=spawn();setStrike(m,100,1);setMobTick(m,2);assert.equal(m.hp,804);
equip(6);m=spawn();for(let j=0;j<4;j++)setStrike(m,10,1);assert.equal(setSpeed(m),0);m.king=true;assert.equal(setSpeed(m),.6);setMobTick(m,2);assert.equal(setSpeed(m),1);
equip(7);m=spawn();hp=player.hp;hurtHero(20,'teste',true,m);assert.equal(1000-m.hp,hp-player.hp);
equip(8);m=spawn();setStrike(m,100,1);setMobTick(m,.36);assert.equal(m.hp,840);setMobTick(m,1);assert.equal(m.hp,840);
equip(9);for(let j=0;j<4;j++)setAfterLoss(5);assert.equal(setIncoming(100),76);setTick(4.01);assert.equal(setIncoming(100),100);
equip(10);m=spawn();setStrike(m,100,1);setStrike(m,100,1);assert.equal(m.hp,780);
equip(11);m=spawn();const dist=distance(player,m);hurtHero(5,'teste',true,m);assert(distance(player,m)>dist);
equip(12);for(let j=0;j<6;j++)setSteps(16,.1);setSteps(0,.2);assert.equal(setIncoming(100),68);setSteps(1,.1);assert.equal(setIncoming(100),100);
equip(13);m=spawn();setSteps(18,.1);setSteps(18,.1);setTick(.1);assert(m.hp<1000);assert.equal(setField.tracks.length,0);
equip(14);m=spawn();m.hp=128;setStrike(m,10,1);assert.equal(m.hp,0);m.king=true;m.hp=128;setStrike(m,10,1);assert.equal(m.hp,114);
equip(15);m=spawn();let a=spawn(5),b=spawn(8);setStrike(m,100,1);assert.equal(a.hp,940);assert.equal(b.hp,940);assert.equal(m.hp,900);
equip(16);player.toxin=3;player.silk=1;setTick(.01);assert.equal(player.toxin,0);assert.equal(player.silk,1);player.silk=0;
equip(17);const cell=neighbors(cellAt(player.x,player.y)).find(k=>world.cells[k]);m=spawn();Object.assign(m,center(cell));let d=distance(player,m);setTick(.1);assert(distance(player,m)<d);
equip(18);m=spawn();visited[cellAt(m.x,m.y)]=0;assert(mapMarkers().enemies.includes(m));assert.equal(visited[cellAt(m.x,m.y)],0);setTick(4.1);assert(!unveiled(m));
equip(19);m=spawn();assert.equal(setSpeed(m),.52);setTick(4.1);assert.equal(setSpeed(m),1);
equip(20);hurtHero(99999,'teste',true);assert.equal(player.hp,Math.round(maxLife()*.6));assert(setRun.spent);assert(saveGame());
`);
run(`
assert(restoredVersion);assert(setRun.spent);assert.equal(gradesSet[20],4);player.grace=0;
openWard();openSets();assert.equal($('setList').children.length,20);wearSet(1);openSets();wearSet(20);
assert(setRun.spent);$('wardBack').listeners.click();hurtHero(99999,'teste',true);assert.equal(player.hp,0);
start(11);assert(!setRun.spent);
for(let i=0;i<8;i++)wardrobe.worn[i]=grantGear(10+Math.floor(i/2),i,0).id;
refreshWard();assert.deepEqual([...gradesSet.slice(1,5)],[1,1,1,1]);update(.016);render()
`);
console.log('OK 20 conjuntos, quatro graus, combinações, chefes, recargas, salvamento e lanterna.');
