const fs=require('node:fs');
const target=process.argv[2]||'laminas-nascentes.html';
process.argv[2]=target;
require('./demo.cjs');
const source=fs.readFileSync(target,'utf8')
 .replace("'teste-territorios'","'teste-nascentes'")
 .replace('</script>', "if(!restoredVersion){$('demoFloor').value='800';$('demoGo').click()}\n</script>");
fs.writeFileSync(target,source);
