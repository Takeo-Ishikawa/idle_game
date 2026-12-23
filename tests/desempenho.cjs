const vm=require('node:vm'),open=require('./game.cjs'),fs=require('node:fs');
const loads=[];
const game=open(new Map(),undefined,'?teste=1',class{naturalWidth=0;set src(v){if(v){loads.push(v);if(!fs.existsSync(v))throw Error(v)}}removeAttribute(){}});
console.log('Abertura',loads.length);
game.loads=loads;
vm.runInContext(`
assert(loads.length<=15);
assert.equal(currentArt,0);assert(!residentArt.has(foxQueen));
let painted=0;const originalDraw=drawTerrain;drawTerrain=v=>{painted++;originalDraw(v)};
openWard();render();assert.equal(painted,0);$('wardBack').listeners.click();
let work=null;window.requestIdleCallback=fn=>work=fn;
for(let i=0;i<20;i++){
 $('demoFloor').value=String(50*i+1);$('demoGo').listeners.click();assert.equal(currentArt,i);
 assert(residentArt.size<=10);
 for(const img of residentArt)assert.equal(artCatalog.get(img).chapter,i);
 update(.016);render();work?.({timeRemaining:()=>15});
 assert(terrainCache.size<=13);assert.equal(world.chapter,i);
 const hero=player,map=world;
 assert(saveGame());const snapshot=JSON.parse(localStorage.getItem(saveKey));
 assert(readScene(snapshot.scene));assert.equal(world,map);assert.equal(player,hero);
 const remote=(i+1)%20;guidePicture(remote*7+6);assert(residentArt.has(guideSprite(remote*7+6)[0]));
 releaseArt();assert(!residentArt.has(guideSprite(remote*7+6)[0]));
 enterSanctum();assert.equal(currentArt,i);assert(readScene(JSON.parse(localStorage.getItem(saveKey)).scene))
}
assert.equal(painted,20);
`,game);
console.log('OK carregamento, descarte, mapa, mochila, bestiário e salvamento nos 20 territórios.');
