const sharp = require('sharp');

async function resizeAndSave(inputBuffer, outputPath, width, height) {
    return sharp(inputBuffer)
        .resize(parseInt(width), parseInt(height), {
            fit: sharp.fit.cover,
            position: sharp.strategy.entropy
        })
        .png()
        .toFile(outputPath);
}

module.exports = { resizeAndSave };
