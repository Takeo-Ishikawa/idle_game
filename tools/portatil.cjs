// Campanha portátil com os recursos incorporados.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const html = source
  .replace(/assets\/[a-zA-Z0-9/_-]+\.(webp|png)/g, (file, format) =>
    'data:image/' + format + ';base64,' + fs.readFileSync(path.join(root, file)).toString('base64'));
if (html.includes('assets/')) throw Error('Confira as referências aos recursos da demonstração.');
fs.writeFileSync(path.resolve(process.argv[2] || 'laminas-acao.html'), html);

