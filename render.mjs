import { readdirSync } from 'node:fs';
import sharp from 'sharp';

for (const file of readdirSync('.').filter((f) => f.endsWith('.svg'))) {
  const out = file.replace(/\.svg$/, '.png');
  await sharp(file, { density: 288 }).resize(512, 512).png().toFile(out);
  console.log(out);
}
