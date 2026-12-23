const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {loadImage,createCanvas}=require('@napi-rs/canvas');
const root=path.join(__dirname,'../assets/equipamentos');
const dest=path.resolve(process.argv[2]||'exportados');
async function exportar(){
 let count=0;
 for(const group of ['tiers','territorios']){
  const json=path.join(root,group,'catalogo.json');
  if(!fs.existsSync(json))continue;
  const {slots,sets}=require(json);
  assert.equal(new Set(slots).size,8);
  for(const set of sets){
   const img=await loadImage(path.join(root,group,set.arquivo));
   assert.equal(img.width,1024);assert.equal(img.height,512);
   const dir=path.join(dest,group,path.basename(set.arquivo,'.png'));
   for(const size of [32,64,128,256]){
    const sub=path.join(dir,String(size));
    fs.mkdirSync(sub,{recursive:true});
    const atlas=createCanvas(size*4,size*2),ctx=atlas.getContext('2d');
    for(const [i,slot] of slots.entries()){
     const x=i%4,y=Math.floor(i/4),tile=createCanvas(size,size),p=tile.getContext('2d');
     p.imageSmoothingQuality='high';
     p.drawImage(img,x*256,y*256,256,256,0,0,size,size);
     const pixels=p.getImageData(0,0,size,size).data;
     let solid=0;
     for(let j=3;j<pixels.length;j+=4)if(pixels[j]>100)solid++;
     assert(solid>size*size*.02&&solid<size*size*.88&&pixels[3]<10,set.nome+' '+slot);
     fs.writeFileSync(path.join(sub,slot+'.png'),tile.toBuffer('image/png'));
     ctx.drawImage(tile,x*size,y*size)
    }
    fs.writeFileSync(path.join(dir,'atlas-'+size+'.png'),atlas.toBuffer('image/png'))
   }
   count+=8
  }
 }
 assert(count>0);
 console.log(count+' sprites verificados e exportados em quatro tamanhos.')
}
exportar().catch(e=>{console.error(e);process.exitCode=1})
