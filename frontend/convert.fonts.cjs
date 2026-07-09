const ttf2woff2 = require('ttf2woff2');
const fs = require('fs').promises;
const path = require('path');

const fontsDir = './src/fonts/';

async function convertAllFonts() {
  try {
    const files = await fs.readdir(fontsDir);
    const fontsToConvert = files.filter((file) => /\.(ttf|otf)$/i.test(file));
    const WOFF2 = files.some((file) => /\.(woff2)$/i.test(file));

    if (WOFF2) {
      return console.log(
        `${fontsToConvert.length} fonts with extension .woff2 found src/fonts.`
      );
    }

    if (fontsToConvert.length === 0) {
      return console.log('Fonts not found');
    }

    console.log(`Found fonts: ${fontsToConvert.length}`);

    for (const file of fontsToConvert) {
      const inputPath = path.join(fontsDir, file);
      const outputPath = path.join(
        fontsDir,
        file.replace(/\.(ttf|otf)$/i, '.woff2')
      );

      const input = await fs.readFile(inputPath);
      const output =
        typeof ttf2woff2 === 'function'
          ? ttf2woff2(input)
          : ttf2woff2.default(input);

      await fs.writeFile(outputPath, output);
      console.log(`font created: ${file} -> ${path.basename(outputPath)}`);
    }

    console.log('All fonts have been successfully converted to WOFF2!');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

convertAllFonts();
