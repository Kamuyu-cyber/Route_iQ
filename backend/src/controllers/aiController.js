const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.analyzeShelf = async (req, res) => {
    try {
        const { imageBase64 } = req.body;

        if (!imageBase64) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = `You are a shelf audit AI for FMCG distributors. Analyze the shelf image and return a JSON object with the following fields: 
        skus_present (array of product names visible on shelf), 
        skus_out_of_stock (array of empty facings or gaps where products should be), 
        competitor_products (array of non-client brand names visible), 
        competitor_share_percent (estimated percentage of shelf space occupied by competitor products as an integer), 
        pricing_flags (array of objects each containing product_name, observed_price, and expected_price where price tags are legible), 
        confidence_score (float between 0 and 1). 
        Return only valid JSON with no explanation text.`;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: imageBase64,
                    mimeType: 'image/jpeg'
                }
            }
        ]);

        const response = await result.response;
        const text = response.text();
        
        // Clean the text from markdown blocks if any
        const cleanedJson = text.replace(/```json|```/g, '').trim();
        const jsonResult = JSON.parse(cleanedJson);

        res.json(jsonResult);
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ error: 'Failed to analyze shelf image', details: error.message });
    }
};
