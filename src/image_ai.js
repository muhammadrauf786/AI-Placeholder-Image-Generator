const OpenAI = require('openai');
const fetch = require('node-fetch');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function generateImageBuffer(prompt) {
    try {
        const response = await openai.images.generate({
            prompt: prompt,
            n: 1,
            size: "1024x1024",
            response_format: "url"
        });
        
        const imageUrl = response.data[0].url;
        // Fetch the image to a buffer
        const imgResponse = await fetch(imageUrl);
        if (!imgResponse.ok) {
            throw new Error('Failed to fetch image from OpenAI URL');
        }
        const buffer = await imgResponse.buffer();
        return buffer;
    } catch (error) {
        console.error("OpenAI Error:", error);
        throw error;
    }
}

module.exports = { generateImageBuffer };
