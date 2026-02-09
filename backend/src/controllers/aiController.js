const axios = require('axios');

const detectFraud = async (req, res) => {
    try {
        const { text } = req.body;
        const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:5001';

        const response = await axios.post(`${AI_SERVICE_URL}/detect`, { text });
        res.json(response.data);
    } catch (error) {
        console.error("AI Service Error:", error.message);
        res.status(500).json({
            error: "Failed to connect to AI Fraud Detection Service",
            message: error.message
        });
    }
};

module.exports = {
    detectFraud
};
