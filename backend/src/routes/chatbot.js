import express from 'express';
import fetch from 'node-fetch';

const router = express.Router();

// Test endpoint
router.get('/test', async (req, res) => {
    try {
        const apiKey = process.env.GROK_API_KEY;
        
        if (!apiKey) {
            return res.json({ error: 'No API key found' });
        }

        // Simple test request
        const testResponse = await fetch(CONFIG.GROK_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: CONFIG.MODEL,
                messages: [{ role: 'user', content: 'Hello' }],
                max_tokens: 10,
                temperature: 0
            })
        });

        const result = {
            status: testResponse.status,
            statusText: testResponse.statusText,
            apiKeyLength: apiKey.length,
            model: CONFIG.MODEL
        };

        if (!testResponse.ok) {
            const errorText = await testResponse.text();
            result.error = errorText;
            
            // Check if it's a credits issue
            if (testResponse.status === 403 && errorText.includes('credits')) {
                result.creditsIssue = true;
                result.message = 'No credits available. Please add credits to your xAI account.';
            }
        } else {
            const data = await testResponse.json();
            result.success = true;
            result.response = data.choices[0].message.content;
        }

        res.json(result);

    } catch (error) {
        res.json({ error: error.message });
    }
});

// Configuration
const CONFIG = {
    GROK_API_URL: 'https://api.x.ai/v1/chat/completions',
    MODEL: 'grok-4-latest', // or 'grok-2-1212' depending on what's available
    MAX_TOKENS: 1000,
    TEMPERATURE: 0.7
};

// Chat endpoint
router.post('/chat', async (req, res) => {
    try {
        const { message, chatHistory = [] } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Check if API key is configured
        const apiKey = process.env.GROK_API_KEY;
        console.log('API Key status:', apiKey ? 'Present' : 'Missing');
        console.log('API Key length:', apiKey ? apiKey.length : 0);
        
        if (!apiKey || apiKey === 'YOUR_GROK_API_KEY_HERE') {
            console.log('Using mock response - API key not configured');
            return res.json({ 
                response: getMockResponse(message),
                mock: true 
            });
        }

        // Prepare messages for API
        const messages = [
            {
                role: 'system',
                content: 'You are Vaasi, a friendly and knowledgeable AI travel assistant for Glovaas. Help users with travel planning, destination recommendations, travel tips, and answer questions about exploring the world. Be conversational, helpful, and enthusiastic about travel.'
            },
            ...chatHistory.slice(-10), // Keep last 10 messages for context
            { role: 'user', content: message }
        ];

        const requestBody = {
            model: CONFIG.MODEL,
            messages: messages,
            max_tokens: CONFIG.MAX_TOKENS,
            temperature: CONFIG.TEMPERATURE,
            stream: false
        };

        console.log('Making request to:', CONFIG.GROK_API_URL);
        console.log('Request body:', JSON.stringify(requestBody, null, 2));
        console.log('API Key (first 10 chars):', apiKey.substring(0, 10) + '...');

        const response = await fetch(CONFIG.GROK_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Grok API Error Response:', errorText);
            
            // Check if it's a credits/billing issue
            if (response.status === 403 && errorText.includes('credits')) {
                console.log('No credits available, using mock response');
                return res.json({ 
                    response: getMockResponse(message),
                    mock: true,
                    reason: 'No credits available'
                });
            }
            
            throw new Error(`Grok API request failed: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        console.log('Grok API call successful, response length:', aiResponse.length);

        res.json({ 
            response: aiResponse,
            mock: false 
        });

    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({ 
            error: 'Failed to get AI response',
            message: 'Sorry, I encountered an error. Please try again later.'
        });
    }
});

// Mock response for testing (when API key is not configured)
function getMockResponse(message) {
    const responses = [
        "That's a great question! As your travel assistant, I'd be happy to help you plan your next adventure. What specific destination are you interested in?",
        "I love helping travelers discover new places! Have you considered checking out our travel groups on Glovaas? You might find like-minded adventurers!",
        "Travel planning can be exciting! What's your travel style - are you looking for adventure, relaxation, culture, or something else?",
        "I'm here to help make your travel dreams come true! What's your budget range and how much time do you have for your trip?",
        "That sounds like an amazing travel idea! Let me help you research the best time to visit and what to expect there."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

export default router;
