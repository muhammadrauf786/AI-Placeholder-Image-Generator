require('dotenv').config();
const express = require('express');
const rateLimit = require('express-rate-limit');
const { hasCachedImage, getCachedImagePath } = require('./cache_manager');
const { generateImageBuffer } = require('./image_ai');
const { resizeAndSave } = require('./resizer');

const app = express();
const PORT = process.env.PORT || 3000;

// Security: Strict Rate Limiting (5 requests per IP per minute)
const apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, 
    max: 5,
    message: 'Too many requests from this IP, please try again after a minute'
});

app.use('/api/', apiLimiter);

app.get('/api/image', async (req, res) => {
    try {
        const { prompt, w, h } = req.query;

        if (!prompt || !w || !h) {
            return res.status(400).send('Missing query parameters: prompt, w, h');
        }

        const width = parseInt(w);
        const height = parseInt(h);

        // Security: Max dimension limit
        if (width > 1024 || height > 1024 || width < 10 || height < 10) {
            return res.status(400).send('Invalid dimensions. Max size is 1024x1024.');
        }

        const cachedPath = getCachedImagePath(prompt, width, height);

        // Check Cache
        if (hasCachedImage(prompt, width, height)) {
            console.log('Serving from cache');
            return res.sendFile(cachedPath);
        }

        console.log('Generating new image via AI...');
        const imageBuffer = await generateImageBuffer(prompt);
        
        await resizeAndSave(imageBuffer, cachedPath, width, height);
        
        return res.sendFile(cachedPath);

    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error while generating image');
    }
});

app.listen(PORT, () => {
    console.log(`Placeholder API Server running on port ${PORT}`);
});
