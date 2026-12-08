const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

(async () => {
  const source = 'نشان نئونی آینده_نگر حرف E.png';
  if (!fs.existsSync(source)) {
    throw new Error(`Launcher icon source not found: ${source}`);
  }

  const sizes = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192
  };

  for (const [folder, size] of Object.entries(sizes)) {
    const dir = path.join('android/app/src/main/res', folder);
    fs.mkdirSync(dir, { recursive: true });

    const image = sharp(source).resize(size, size, {
      fit: 'cover',
      position: 'centre'
    });

    await image.clone().png().toFile(path.join(dir, 'ic_launcher.png'));
    await image.clone().png().toFile(path.join(dir, 'ic_launcher_round.png'));
  }

  console.log('ERFAN OS neon launcher icons generated from the uploaded PNG.');
})().catch(error => {
  console.error(error);
  process.exit(1);
});
