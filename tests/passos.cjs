const vm=require('node:vm'),open=require('./game.cjs');
vm.runInContext(`
start(17);level=800;enterFloor();
assert(world.marsh);assert.equal(gaitRects.length,18);
for(let k=0;k<6;k++){
 let m={x:350,y:300,frog:k};
 assert(!frogStride(m));
 const ids=new Set();
 for(let j=0;j<64;j++){
  timer+=1/60;frogWalk(m,{x:650,y:300},60,1/60);
  const g=frogStride(m);assert(g.right);assert(Number.isFinite(g.lift));ids.add(g.id)
 }
 assert.deepEqual([...ids],[k*3,k*3+1,k*3+2]);
 timer+=.2;assert(!frogStride(m));
 frogWalk(m,{x:310,y:300},60,1/60);assert(!frogStride(m).right);
 assert(!JSON.stringify(m).includes('phase'))
}
const m=world.enemies.find(e=>!e.king&&e.frog===2);
Object.assign(m,{x:350,y:300,frogMove:{p:{x:450,y:300},r:26,left:.28,right:true}});
Object.assign(player,{x:450,y:300});
frogStep(.14,[]);assert(m.x>390&&m.x<410);assert.equal(frogStride(m).lift,22);
frogStep(.141,[]);assert.equal(m.x,450);assert.equal(frogStride(m).id,8);
console.log('OK seis ciclos, 18 poses, repouso, mudança de direção e bote.')
`,open(new Map(),undefined,'?teste=1',class{naturalWidth=0}))

vm.runInContext(`
for(let i=0;i<15;i++){
 $('demoFloor').value=i*50+1;$('demoGo').listeners.click();
 assert.equal(world.chapter,i);update(.02);
 for(let k=0;k<6;k++){
  const actor=world.enemies.find(e=>!e.king&&e[species[i]]===k);
  assert(actor);Object.assign(actor,{x:player.x>180?player.x-144:player.x+144,y:player.y,hp:actor.max});update(.01);
  assert(actor && gaitState.get(actor)?.i===i,'território '+(i+1)+' forma '+k);
  const m={x:0,y:0,hp:1,[species[i]]:k};
  trackStride(m,i);assert(!stridePose(m));
  const frames=new Set();
  for(let j=0;j<40;j++){
    m.x+=beastStrides[i]/40;trackStride(m,i);
    const p=stridePose(m);assert(p.right&&p.k===k);frames.add(p.frame)
  }
  assert.equal(frames.size,3);trackStride(m,i);assert(!stridePose(m));
  m.x-=2;trackStride(m,i);assert(!stridePose(m).right);
  m.strikeIn=.1;assert(!stridePose(m));delete m.strikeIn;
  m.x+=90;trackStride(m,i);assert(!stridePose(m));
  m.king=true;m.x++;trackStride(m,i);assert(!stridePose(m))
 }
}
console.log('OK 90 ciclos de movimento nos 15 territórios, repouso, direção, ataque e deslocamento instantâneo.')
`,open(new Map(),undefined,'?teste=1',class{naturalWidth=0}))
