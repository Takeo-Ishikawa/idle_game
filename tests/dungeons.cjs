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
  querySelector: () => main,
  getElementById(id) {
    if (!elements.has(id)) elements.set(id,element());
    return elements.get(id);
  },
  createElement: tag => tag === 'canvas' ? createCanvas(912,624) : element()
};
document.getElementById('runes').children = [element(),element(),element()];
const savedStore = new Map();
const localStorage = {getItem:k=>savedStore.get(k)??null,setItem:(k,v)=>savedStore.set(k,v)};
const context = vm.createContext({localStorage,console,document,window,crypto,assert,Image,requestAnimationFrame(){}});
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
vm.runInContext(`
start(12);blades=Array(8).fill(3);
for(let i=0;i<5;i++){
 const old=world,loc=player,orig=raidBook.keys[i];$('dungeons').listeners.click();$('raidList').children[i].children[2].listeners.click();
 assert.equal(raid.i,i);assert.equal(raidBook.keys[i],orig-1);assert.equal(world.enemies.length,raidTarget[i]);
 assert.equal(world.cells.reduce((n,v)=>n+v,0),(COLS-2)*(ROWS-2));let n=0;for(;n<25000 && raid;n++)update(1/60); console.log("segundos",n/60);
 console.log(raidTypes[i],raidBook.levels[i],raid?.killed);assert.equal(raidBook.levels[i],2);assert.equal(raid,null);assert.equal(world,old);assert.equal(player,loc);
}
assert.ok(raidBook.gems>0);
raidBook.keys[2]=2;enterRaid(2);$('dungeons').listeners.click();assert.equal(raid,null);enterRaid(2);player.hp=0;update(.01);assert.equal(raid,null);assert.ok(player.hp>0);
console.log('OK');
`,context);
