const fs=require('node:fs');
const target=process.argv[2]||'laminas-golpes-jade.html';
process.argv[2]=target;
require('./demo.cjs');
const source=fs.readFileSync(target,'utf8')
 .replace("'teste-territorios'","'teste-golpes-jade'")
 .replace('</script>', "if(!restoredVersion){$('demoFloor').value='700';$('demoGo').click()}\n</script>");
fs.writeFileSync(target,source);
