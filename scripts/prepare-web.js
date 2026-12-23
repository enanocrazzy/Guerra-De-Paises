const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'index.html');
const outputDir = path.join(root, 'www');

if (!fs.existsSync(source)) {
  throw new Error('No se encontró index.html en la raíz del proyecto.');
}

fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(source, path.join(outputDir, 'index.html'));
console.log('Archivos web preparados en www/.');
