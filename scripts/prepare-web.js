const fs = require('fs');
const path = require('path');

const root = process.cwd();
const webDir = path.join(root, 'www');
fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });

for (const file of ['index.html', 'style.css', 'app.js', 'manifest.json', 'sw.js']) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error('Required web file is missing: ' + file);
  }
  fs.copyFileSync(source, path.join(webDir, file));
}

const assets = path.join(root, 'assets');
if (fs.existsSync(assets)) {
  fs.cpSync(assets, path.join(webDir, 'assets'), { recursive: true });
}
console.log('ERFAN OS web files prepared in ./www');
