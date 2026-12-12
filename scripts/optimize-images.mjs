import sharp from 'sharp';
import fs from 'node:fs/promises';

const INPUT = 'public/rohit-photo.jpg';
const SIZES = [360, 720];

async function run() {
  for (const size of SIZES) {
    const base = sharp(INPUT).resize(size, size, {
      fit: 'cover',
      position: 'top',
    });

    const webpPath = `public/rohit-photo-${size}.webp`;
    await base.clone().webp({ quality: 82 }).toFile(webpPath);

    const avifPath = `public/rohit-photo-${size}.avif`;
    await base.clone().avif({ quality: 68 }).toFile(avifPath);

    const [webpStat, avifStat] = await Promise.all([
      fs.stat(webpPath),
      fs.stat(avifPath),
    ]);

    console.log(
      `${size}x${size}: WebP ${(webpStat.size / 1024).toFixed(1)} KB | AVIF ${(avifStat.size / 1024).toFixed(1)} KB`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
