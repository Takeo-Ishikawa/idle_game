// Gera uma cópia portátil com os mapas de teste e um salvamento próprio.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const html = source.replace(/^const testMaps = .+;$/m, 'const testMaps = true;')
  .replace(/assets\/[a-zA-Z0-9/_-]+\.(webp|png)/g, (file, format) =>
    'data:image/' + format + ';base64,' + fs.readFileSync(path.join(root, file)).toString('base64'));
if (!html.includes('const testMaps = true;') || html.includes('assets/')) throw Error('Confira as referências aos recursos da demonstração.');
fs.writeFileSync(path.resolve(process.argv[2] || 'laminas-terra.html'), html);

