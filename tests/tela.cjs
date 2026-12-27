const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),open=require('./game.cjs');
const source=fs.readFileSync('index.html','utf8');
assert(!/<header>|id="pause"|id="enemyHealth|class="encounterHealth"/.test(source));
assert(source.indexOf('id="more"')>source.indexOf('id="dungeons"'));
const db=new Map();
const boot=()=>open(db,undefined,'',class{naturalWidth=0});
vm.runInContext(`
window.innerHeight=650;
campCanvas.getBoundingClientRect=()=>({width:360,top:68,left:0,height:campCanvas.height*360/912});
$('resourceNav').getBoundingClientRect=()=>({top:586});
sizePlayfield();assert.equal(campCanvas.height,1307);assert.equal($('floor').textContent,'Acampamento');
const life=player.hp,origin=world,items=wardrobe.items.length;
attackNow();assert(visit.swing);assert(!player.swing);for(let i=0;i<18;i++)walkCamp(.035);
assert.equal(player.hp,life);assert.equal(wardrobe.items.length,items);
$('miniMap').listeners.click();assert(visit.overview);$('miniMap').listeners.click();
$('tab0').listeners.click();assert($('ward').open);$('wardBack').listeners.click();
$('tab1').listeners.click();assert.equal(activeTab,1);$('backTab').listeners.click();assert.equal(activeTab,0);
$('bookTab').listeners.click();assert($('guide').open);$('guideClose').listeners.click();
raidBook.keys[0]=1;enterRaid(0);assert(!visit&&raid);finishRaid(false);assert(visit&&world===origin);
canvas.getBoundingClientRect=()=>({width:360,top:68,left:0,height:canvas.height*360/912});
leaveVisit();
$('resourceNav').getBoundingClientRect=()=>({top:586});

sizePlayfield();assert.equal(canvas.height,1307);assert.equal(cameraView().zoom,2);render();
const title=$('denTitle');areaBanner(.01);
assert(!title.hidden);assert(title.textContent.includes('Perigo 1/6'));
areaBanner(2);assert.equal(title.style.opacity,'1');
updateHUD();areaBanner(1.5);assert(+title.style.opacity>0&&+title.style.opacity<1);
areaBanner(1);assert(title.hidden);areaBanner(.05);assert(title.hidden);
const tile=world.field.findIndex((n,i)=>world.cells[i]&&n>8&&n<17);
assert(tile>0);Object.assign(player,center(tile));
areaBanner(.01);assert(!title.hidden);assert(title.textContent.includes('Perigo 2/6'));
raidBook.keys[0]=1;enterRaid(0);sizePlayfield();assert.equal(canvas.height,624);areaBanner(.01);assert(title.hidden);
finishRaid(false);sizePlayfield();assert.equal(canvas.height,1307);saveGame()
`,boot(),{displayErrors:false});
const old=JSON.parse(db.get('laminas.save'));old.scene.paused=true;db.set('laminas.save',JSON.stringify(old));
vm.runInContext('assert(playingNow());assert.equal(restoredVersion,18)',boot(),{displayErrors:false});
console.log('OK tela ampliada, título temporário, dungeon e retomada de save antigo.');
