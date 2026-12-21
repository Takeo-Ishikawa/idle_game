const vm = require('vm');
const fs = require('fs');
const assert = require('node:assert/strict');
const {createCanvas,Image} = require('@napi-rs/canvas');

function element() {
  return {dataset:{},style:{},listeners:{},classList:{toggle(){}},hidden:true,children:[],
    append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},
    showModal(){this.open=true},close(){this.open=false},focus(){},setAttribute(){},addEventListener(name,handler){this.listeners[name]=handler}};
}
function openGame(savedStore = new Map(),clock,search='',ImageClass=Image) {
  const elements = new Map();
  const main = createCanvas(912,624);
  Object.assign(main,element());
  main.getBoundingClientRect = () => ({left:0,top:0,width:912,height:624});
  const window = element();
  window.location={search};
  const document = {
    hidden:false,
    listeners:{},
    addEventListener(name,handler){this.listeners[name]=handler;},
    querySelector: s => s==="canvas"?main:null,
    getElementById(id) {
      if(!html.includes('id="'+id+'"'))throw Error("Elemento ausente "+id);
      if (!elements.has(id)) {
        const node = id==='portraitDama' ? Object.assign(createCanvas(96,96),element())
          : id==='campView'?Object.assign(createCanvas(1536,1024),element()):id==='miniView' ? Object.assign(createCanvas(240,180),element()) : element();
        elements.set(id,node);
      }
      return elements.get(id);
    },
    createElement: tag => tag === 'canvas' ? createCanvas(912,624) : element()
  };
  const localStorage = {getItem:k=>savedStore.get(k)??null,setItem:(k,v)=>savedStore.set(k,v)};
  const context = vm.createContext({performance,localStorage,console,document,window,crypto,assert,Image:ImageClass,requestAnimationFrame(){}});
  if(clock) context.Date=class extends Date {
    constructor(...args){super(...(args.length?args:[clock.now]));}
    static now(){return clock.now;}
  };
  const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
  vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
  return context;
}
module.exports = openGame;
