const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args)); // Helper for manual requests
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.post('/analyze-image', async (req, res) => {
    try {
        const { imageBase64 } = req.body;
        const apiKey = process.env.GEMINI_API_KEY;

        // This is the direct "Front Door" to Gemini 1.5 Flash
        // This is the winner based on your diagnostic list!
        const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        const payload = {
            contents: [{
                parts: [
                    { text: "Describe this fashion item in extreme detail for a search engine. Include the exact color shade, fabric texture, fit (e.g., oversized, slim), silhouette, and any distinguishing features like stitching, hardware, or patterns. Write this as a single, dense paragraph without using bullet points." },
                    { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }
                ]
            }]
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }
        
        // ADD THIS CHECK: Make sure Gemini actually sent a candidate back
        if (!data.candidates || data.candidates.length === 0) {
            throw new Error("Gemini couldn't identify anything in this image.");
        }

        const aiText = data.candidates[0].content.parts[0].text.trim();
        console.log("Lumi saw:", aiText);
        res.json({ description: aiText });

    } catch (error) {
        console.error("Lumi Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => {
    console.log('🚀 Lumi is standing by on port 3000');
});