const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './src/assets/products';
const outputDir = './src/assets/products/resized';

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

fs.readdirSync(inputDir).forEach(file => {
  if (file.match(/\.(jpg|jpeg|png)$/i)) {
    sharp(`${inputDir}/${file}`)
      .resize(800) // Forces a max width of 800px
      .toFile(`${outputDir}/${file}`);
  }
});