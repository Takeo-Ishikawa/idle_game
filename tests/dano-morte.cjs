const open=require('./game.cjs'),vm=require('vm'),db=new Map();
const run=code=>vm.runInContext(code,open(db,undefined,'',class{naturalWidth=0}),{displayErrors:false});
run(`
leaveVisit();player.grace=0;fallSheet.naturalWidth=diagonalFall.naturalWidth=1120;
for(let dir=0;dir<8;dir++){
 player.direction=dir;hurtHero(1,'Teste',true);
 let cell;const c={drawImage(img,x,y){assert.equal(img,dir<4?fallSheet:diagonalFall);cell=[x,y]}};
 drawReaction(c,player);assert.equal(cell[0],0);assert.equal(cell[1],(dir%4)*224);
 stepLife(.12);drawReaction(c,player);assert.equal(cell[0],224);
 stepLife(.2);assert.equal(reactionFrame(player),-1);
 for(const [n,t] of [0,.2,.4,.7,1.1].entries()){
   drawReaction(c,{direction:dir,down:3-t});assert.equal(cell[0],224*n);assert.equal(cell[1],(dir%4)*224)
 }
}
player.grace=1;hurtHero(2,'Teste',true);assert.equal(reactionFrame(player),-1);
player.grace=0;player.direction=7;moonStrike();hurtHero(99999,'Teste',true);
assert(!player.swing&&player.down===3);stepLife(.45);assert.equal(reactionFrame(player),2);saveGame()
`);
run(`
assert.equal(player.direction,7);assert.equal(reactionFrame(player),2);stepLife(.6);assert.equal(reactionFrame(player),4);
stepLife(2);assert(visit);assert(player.hp===maxLife());assert.equal(reactionFrame(player),-1);
console.log('OK dano, morte, proteção, oito direções, especial, retomada e retorno')
`)
