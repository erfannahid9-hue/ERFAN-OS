const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
(async () => {
 const svg = fs.readFileSync('assets/erfan-icon.svg');
 const sizes = { 'mipmap-mdpi':48, 'mipmap-hdpi':72, 'mipmap-xhdpi':96, 'mipmap-xxhdpi':144, 'mipmap-xxxhdpi':192 };
 for (const [folder,size] of Object.entries(sizes)) {
  const dir = path.join('android/app/src/main/res',folder);
  fs.mkdirSync(dir,{recursive:true});
  await sharp(svg).resize(size,size).png().toFile(path.join(dir,'ic_launcher.png'));
  await sharp(svg).resize(size,size).png().toFile(path.join(dir,'ic_launcher_round.png'));
 }
 console.log('ERFAN OS launcher icons generated.');
})().catch(e=>{console.error(e);process.exit(1)});
