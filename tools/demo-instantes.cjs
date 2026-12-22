const fs=require('node:fs');
const target=process.argv[2]||'laminas-instantes.html';
process.argv[2]=target;
require('./demo.cjs');
const source=fs.readFileSync(target,'utf8')
 .replace("'teste-territorios'","'teste-instantes'")
 .replace('</script>', "if(!restoredVersion){$('demoFloor').value='950';$('demoGo').click()}\n</script>");
fs.writeFileSync(target,source);
