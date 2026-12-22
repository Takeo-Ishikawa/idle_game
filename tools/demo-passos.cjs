const fs=require('node:fs');
const target=process.argv[2]||'laminas-passos.html';
process.argv[2]=target;
require('./demo.cjs');
const source=fs.readFileSync(target,'utf8')
 .replace("'teste-territorios'","'teste-passos'")
 .replace('</script>', "if(!restoredVersion){$('demoFloor').value='751';$('demoGo').click()}\n</script>");
fs.writeFileSync(target,source);
