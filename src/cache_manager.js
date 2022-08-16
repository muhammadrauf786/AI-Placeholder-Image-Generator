const crypto = require('crypto');
const path = require('path');
const fs = require('fs');

const CACHE_DIR = path.join(__dirname, '../cache');

// Ensure cache directory exists
if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR);
}

function getCacheKey(prompt, width, height) {
    const data = `${prompt}_${width}_${height}`;
    return crypto.createHash('md5').update(data).digest('hex');
}

function getCachedImagePath(prompt, width, height) {
    const key = getCacheKey(prompt, width, height);
    return path.join(CACHE_DIR, `${key}.png`);
}

function hasCachedImage(prompt, width, height) {
    const p = getCachedImagePath(prompt, width, height);
    return fs.existsSync(p);
}

module.exports = {
    getCachedImagePath,
    hasCachedImage
};
