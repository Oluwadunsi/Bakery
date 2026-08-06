const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;

const targets = [
  {
    file: 'src/assets/artisan_bread_bg.webp',
    output: 'src/assets/artisan_bread_bg-optimized.webp',
    width: 1920,
    quality: 80,
  },
  {
    file: 'src/assets/bakery_history.webp',
    output: 'src/assets/bakery_history-optimized.webp',
    width: 900,
    quality: 80,
  },
  {
    file: 'src/assets/products/semla.webp',
    output: 'src/assets/products/semla-optimized.webp',
    width: 800,
    quality: 80,
  },
  {
    file: 'src/assets/products/saffran.webp',
    output: 'src/assets/products/saffran-optimized.webp',
    width: 1000,
    quality: 80,
  },
];

async function optimizeImage(target) {
  const inputPath = path.join(projectRoot, target.file);
  const outputPath = path.join(projectRoot, target.output);

  if (!fs.existsSync(inputPath)) {
    throw new Error(`Image not found: ${target.file}`);
  }

  const before = fs.statSync(inputPath).size;

  if (fs.existsSync(outputPath)) {
    fs.unlinkSync(outputPath);
  }

  await sharp(inputPath)
    .rotate()
    .resize({
      width: target.width,
      withoutEnlargement: true,
    })
    .webp({
      quality: target.quality,
      effort: 6,
    })
    .toFile(outputPath);

  const metadata = await sharp(outputPath).metadata();
  const after = fs.statSync(outputPath).size;
  const reduction = Math.round((1 - after / before) * 100);

  console.log(
    `${target.output}: ${metadata.width}x${metadata.height}, `
      + `${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB `
      + `(${reduction}% smaller)`,
  );
}

async function main() {
  const legacyTemporaryFile = path.join(
    projectRoot,
    'src/assets/artisan_bread_bg.webp.optimized.webp',
  );

  if (fs.existsSync(legacyTemporaryFile)) {
    fs.unlinkSync(legacyTemporaryFile);
  }

  for (const target of targets) {
    await optimizeImage(target);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
