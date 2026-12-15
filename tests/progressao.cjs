const vm = require('vm');
const fs = require('fs');
const assert = require('node:assert/strict');
const {createCanvas,Image} = require('@napi-rs/canvas');

function element() {
  return {style:{},listeners:{},classList:{toggle(){}},hidden:true,children:[],
    append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},
    showModal(){this.open=true},close(){this.open=false},focus(){},setAttribute(){},addEventListener(name,handler){this.listeners[name]=handler}};
}
const elements = new Map();
const main = createCanvas(912,624);
Object.assign(main,element());
main.getBoundingClientRect = () => ({left:0,top:0,width:912,height:624});
const window = element();
const document = {
  addEventListener(){},
  addEventListener(){},
  querySelector: () => main,
  getElementById(id) {
    if (!elements.has(id)) elements.set(id,element());
    return elements.get(id);
  },
  createElement: tag => tag === 'canvas' ? createCanvas(912,624) : element()
};
const savedStore = new Map();
const localStorage = {getItem:k=>savedStore.get(k)??null,setItem:(k,v)=>savedStore.set(k,v)};
const context = vm.createContext({localStorage,console,document,window,crypto,assert,Image,requestAnimationFrame(){}});
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
vm.runInContext(`
assert.equal(swordFrames.length,806);
const click = i => itemButtons[i].listeners.click();
const navigate = i => $('tab'+i).listeners.click();
assert.equal($('slots').children.length,8);
assert.equal($('bag').children.length,24);
assert.equal(armedSlots.join(','),'0');
click(8); click(9);
assert.equal(inventory[9],2);
assert.equal(inventory[8],0);
click(9); click(4);
assert.equal(armedSlots.join(','),'0,4');
assert.equal(inventory[4],2);
click(4);click(0);
assert.equal(inventory[0],2);assert.equal(inventory[4],1);
click(0);click(8);click(4);click(9);
assert.equal(armedSlots.length,0);
update(.016);render();
gold=10000;
for(let i=0;i<7;i++) buy();
for(let i=0;i<8;i++){click(8+i);click(i);}
assert.equal(armedSlots.length,8);
const snapshot=JSON.stringify(inventory);
const orbitPoints=armedSlots.map((_,i)=>bladeAt(i));
assert.equal(new Set(orbitPoints.map(p=>p.x.toFixed(2)+','+p.y.toFixed(2))).size,8);
enterFloor();assert.equal(JSON.stringify(inventory),snapshot);
for(let i=5;i<6;i++){
 navigate(i);
 assert.ok($('swordPanel').hidden && !$('future').hidden);
 assert.equal($('futureTitle').textContent,tabTitles[i]);
}
navigate(0);assert.ok(!$('swordPanel').hidden && $('future').hidden);
while(inventory.indexOf(0,8)!==-1) buy();
const oldGold=gold; buy();assert.equal(oldGold,gold);
assert.ok($('buy').disabled);
click(10);click(11);assert.equal(inventory[11],2);
assert.equal($('buy').disabled,false);
let other=inventory[0];click(11);click(0);assert.equal(inventory[0],2);assert.equal(inventory[11],other);
click(0);click(0);assert.equal(selected,-1);
start(2);assert.equal(armedSlots.length,1);assert.equal(inventory.filter(Boolean).length,3);
navigate(4); start(3);assert.equal(activeTab,0);
assert.equal(slotLevels.join(','),'1,1,1,1,1,1,1,1');
$('upgradeSlots').listeners.click();
assert.equal($('slotMenu').open,true);assert.equal(slotRows.length,8);
const upgradeSlot=slot=>slotRows[slot].button.listeners.click();
upgradeSlot(4);
assert.equal(slotLevels[4],1);assert.equal(gold,12);
gold=200;upgradeSlot(4);upgradeSlot(4);
assert.equal(gold,80);assert.equal(slotLevels[4],3);assert.equal(slotLevels[0],1);
assert.equal(slotRows[4].detail.textContent,'Dano +20% → +30%');
$('slotClose').listeners.click();
upgradeSlot(4);assert.equal(gold,80);
click(8);click(9);click(9);click(4);
assert.equal(inventory[4],2);
const baseDamage=12*bonus(0);
assert.equal(bladeDamage(4),Math.round(baseDamage*2.15*1.2));
click(4);click(0);
assert.equal(inventory[0],2);assert.equal(inventory[4],1);
assert.equal(bladeDamage(0),Math.round(baseDamage*2.15));
assert.equal(bladeDamage(4),Math.round(baseDamage*1.2));
click(0);click(8);
assert.equal(armedSlots.join(','),'4');
const hit=bladeAt(0);
world.enemies=[{id:START,x:hit.x,y:hit.y,hp:100,max:100,hit:0,brute:false,value:7}];
buddy.cooldown=1;
update(0);
assert.equal(world.enemies[0].hp,100-Math.round(baseDamage*1.2));
click(4);click(9);
assert.equal(armedSlots.length,0);assert.equal(slotLevels[4],3);
assert.equal(JSON.parse(localStorage.getItem(saveKey)).slotLevels[4],3);
start(3);
assert.equal(slotLevels[4],3);
navigate(1);
assert.equal($('skillPanel').hidden,false);assert.equal($('future').hidden,true);
assert.equal(skillRows.length,8);assert.equal(points,1);
const upgrade=i=>skillRows[i].button.listeners.click();
upgrade(3); assert.equal(points,0);
gold=250;buy();assert.equal(inventory[10],2);
upgrade(2);assert.equal(ranks[2],0);
gainXP(24);assert.equal(heroLevel,2);assert.equal(points,1);
points=10000;batchButtons[1].button.listeners.click();assert.equal(batch,10);
assert.equal(skillCost(3),65);upgrade(3);
for(const i of [0,1,2,4,5,6,7])upgrade(i);
assert.equal(skillCost(0),20);assert.ok(Math.abs(bonus(0)-1.68)<1e-9);
assert.equal(dropAmount(20,1),30);assert.equal(dropAmount(20,4),30);
assert.equal(reach(),32);assert.equal(bonus(7),1.1);
const sumSpent=ranks.reduce((sum,v,i)=>sum+skillCost(i,0,v),0);
const before=points;bars=2;
$('refund').listeners.click();assert.equal(confirmingRefund,true);
$('cancelRefund').listeners.click();assert.equal(confirmingRefund,false);
$('refund').listeners.click();$('refund').listeners.click();
assert.equal(points,before+sumSpent);assert.equal(bars,1);assert.ok(ranks.every(v=>v===0));
batchButtons[2].button.listeners.click();assert.equal(skillCost(0),550);upgrade(0);assert.equal(ranks[0],100);
upgrade(0);assert.equal(ranks[0],100);
start(8);turnAuto(true);for(let i=0;i<18000 && level===1;i++)update(1/60);
assert.ok(kills>0 && heroLevel>1 && level>1 && bars>=3);
start(7);
navigate(2);assert.equal($('petPanel').hidden,false);assert.equal($('future').hidden,true);
assert.equal(petButtons.length,36);
pet.apples=1000;
const feed=()=>$('petFeed').listeners.click();
const originalRandom=Math.random;
Math.random=()=>0;
feed();
pet.apples=5;paintPet();
assert.equal(pet.level,2);assert.equal(petStats[0],14);
assert.equal($('evoLv').textContent,'Nv. 25');assert.equal($('chance').textContent,'100%');
assert.equal($('petFeed').disabled,true);
assert.equal($('nextFormBonus').children.length,3);
assert.equal($('petAttributes').children.length,8);
pet.apples=1000;
while(pet.level<25)feed();
assert.equal(petStats[1],25);assert.equal(petStats[7],1);
assert.equal(forgeRank(),2);

assert.equal(availableForms(),2);assert.equal(pet.form,2);
petButtons[0].listeners.click();$('petWear').listeners.click();assert.equal(pet.form,1);
petButtons[2].listeners.click();$('petWear').listeners.click();assert.equal(pet.form,1);

const applesBefore=pet.apples,costBefore=petPrice();Math.random=()=>.999;
feed();assert.equal(pet.level,25);assert.equal(pet.failures,1);assert.equal(pet.apples,applesBefore-costBefore);
Math.random=()=>0;feed();assert.equal(pet.failures,0);assert.equal(pet.level,26);
Math.random=originalRandom;
assert.deepEqual(JSON.parse(localStorage.getItem(saveKey)).pet,pet);
start(2);assert.equal(pet.level,26);
world.enemies=[{id:START,...center(START),hp:1,max:1,hit:0,brute:false,value:7}];
inventory.fill(0,0,MAX_BLADES);refreshArmedSlots();buddy.cooldown=0;
const prevKills=kills,prevApples=pet.apples;
update(.03);update(.03);assert.equal(kills,prevKills+1);assert.equal(pet.apples,prevApples+2);assert.equal(xp,8);
$('closePet').listeners.click();assert.equal(activeTab,0);
const savedPet=JSON.stringify(pet);
enterFloor();assert.equal(JSON.stringify(pet),savedPet);
turnAuto(true);
for(let i=0;i<3200;i++){update(.016);assert.ok(world.cells[cellAt(buddy.x,buddy.y)]);}
start(8);navigate(3);assert.equal($('fairyPanel').hidden,false);assert.equal($('future').hidden,true);
const clickFair=id=>$(id).listeners.click();
assert.equal($('fairOdds').children.length,6);assert.equal($('fairTotals').children.length,6);
for(let i=0;i<3;i++){$('fairTiers').children[i].listeners.click();assert.equal($('fairCards').children.length,8);assert.match($('fairCards').children[0].children[1].textContent,new RegExp('Fada '+(i*8+1)+' ·'));}
const beforeBonus=bonus(0);Math.random=()=>0;
clickFair('fairFree');assert.equal($('fairReveal').open,true);assert.equal($('revealCards').children.length,4);assert.match($('revealCards').children[3].children[3].textContent,/Subiu/);clickFair('revealOK');assert.equal($('fairReveal').open,false);assert.equal(fairies.free,1);assert.equal(fairies.copies[0],4);assert.equal(fairBoost[0],1.05);assert.equal(bonus(0),beforeBonus*1.05);
clickFair('fairFree');clickFair('fairFree');assert.equal(fairies.free,0);assert.equal(fairies.copies[0],8);
fairies.rubies=140;Math.random=()=>.9999;clickFair('fairFour');clickFair('againTwelve');assert.equal($('revealCards').children.length,12);assert.equal(fairies.rubies,0);assert.equal(fairies.copies[23],16);assert.equal(fairBoost[5],8);assert.equal(forgeRank(),1+petStats[7]+8);
clickFair('fairFour');assert.equal(fairies.copies[23],16);
assert.equal(JSON.parse(localStorage.getItem(saveKey)).fairies.copies[23],16);
fairies.day='2025-01-01';paintFairies();assert.equal(fairies.free,2);
for(const [roll,r] of [[0,0],[.48,1],[.78,2],[.93,3],[.97,4],[.99,5]]){Math.random=()=>roll;assert.equal(Math.floor(drawFairy()/4),r);}
Math.random=originalRandom;clickFair('closeFairies');assert.equal(activeTab,0);
start(1);navigate(4);assert.equal(relicRows.length,6);assert.equal($('rebirthBtn').disabled,true);
bars=5000;
for(let i=0;i<6;i++){const b=bars,c=relicCost(i);relicRows[i].button.listeners.click();assert.equal(relics[i],1);assert.equal(bars,b-c);}
assert.equal(relicCost(0),110);assert.equal(relicCost(3),2400);assert.equal(relicCost(5),600);
level=51;enterFloor();const award=rebirthDrop(),beforeBars=bars,assets=JSON.stringify([inventory,slotLevels,ranks,gold,pet,fairies,raidBook,xp,heroLevel]);
$('rebirthBtn').listeners.click();$('rebirthCancel').listeners.click();assert.equal(level,51);
$('rebirthBtn').listeners.click();$('rebirthConfirm').listeners.click();$('rebirthConfirm').listeners.click();
assert.equal(level,25);assert.equal(bars,beforeBars+award);assert.equal(JSON.stringify([inventory,slotLevels,ranks,gold,pet,fairies,raidBook,xp,heroLevel]),assets);
start(2);assert.equal(bars,beforeBars+award);assert.equal(JSON.parse(localStorage.getItem(saveKey)).bars,bars);
console.log('OK: melhorias por posição, troca, slot vazio, dano em combate e salvamento.');
console.log('OK: seis artefatos, custos, renascimento, cancelamento, preservação e persistência.');
console.log('OK: tiers, 24 cartas, seis raridades, níveis, bônus, custos, limite diário e gravação.');
console.log('OK: navegação, 36 formas, treino, falha, evolução, seleção, persistência, ataque sem espadas, recompensas e colisão.');
`,context);
vm.runInContext('petAtlas.decode()',context).then(() => {
 vm.runInContext("assert.equal(petAtlas.naturalWidth,576);assert.equal(petAtlas.naturalHeight,1728);drawBuddy()",context);
 console.log('Atlas de caminhada e ataque decodificado e renderizado.');
});

vm.runInContext('Promise.all([heroAtlas.decode(),astralAtlas.decode()])',context).then(()=>{
  vm.runInContext(`
    assert.equal(heroAtlas.naturalWidth,1000);
    assert.equal(heroAtlas.naturalHeight,2500);
    const sample=document.createElement('canvas').getContext('2d');
    sample.translate(50,50);
    let framesChecked=0;
    for(let id=0;id<heroCount;id++){
      // A pose frontal deve ser a mesma após caminhar em qualquer direção.
      const calls=[];
      const probe={save(){},restore(){},scale(){assert.fail("Repouso espelhado")},drawImage(...args){calls.push(args.slice(1,3))}};
      for(const direction of [-1,1])drawCharacter(probe,id,0,36,direction);
      const idle=id===48?[0,0]:[id%2*500,Math.floor(id/2)*100];
      assert.deepEqual(calls,[idle,idle]);
      assert.equal(heroButtons[id].style.backgroundPosition,id===48?"0% 0%":((id%2*5)*100/9)+"% "+(Math.floor(id/2)*100/24)+"%");
      for(let f=0;f<(id<16 || id===48?5:4);f++){
        sample.clearRect(-50,-50,100,100);
        assert.ok(drawCharacter(sample,id,f?(f-.5)/6:0,36,1));
        const pixels=sample.getImageData(0,0,100,100).data;
        assert.ok(pixels.some((v,i)=>i%4===3 && v>0));
        framesChecked++;
      }
    }
    assert.equal(framesChecked,213);
    render();
  `,context);
  console.log('OK: 213 quadros dos 49 personagens renderizados.');
}).catch(error=>{console.error(error);process.exitCode=1;});

vm.runInContext('monsterAtlas.decode()',context).then(()=>{
  vm.runInContext(`
    const monsterSample=document.createElement('canvas').getContext('2d');
    for(let i=0;i<169;i++){
      monsterSample.clearRect(0,0,64,64);
      assert.ok(drawMonsterFrame(monsterSample,i,32,32,64));
      assert.ok(monsterSample.getImageData(0,0,64,64).data.some((v,k)=>k%4===3 && v>0));
    }
    for(let id=1;id<=40;id++){
      enemyArt({monsterType:id,id,x:32,y:32,hp:1,max:2,hit:.1,lucky:id>35,brute:false});
    }
  `,context);
  console.log('OK: 160 quadros dos monstros e 9 de derrota.');
}).catch(error=>{console.error(error);process.exitCode=1;});
