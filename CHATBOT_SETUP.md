# Vaasi Chatbot Setup Guide

## Overview
Vaasi is your AI travel assistant powered by Grok AI, integrated into Glovaas. The chatbot appears as a floating button on the home page and provides intelligent travel assistance.

## Features
- 🤖 AI-powered travel recommendations
- 💬 Conversational interface
- 🌙 Dark mode support
- 📱 Responsive design
- 🔒 Secure API integration

## Setup Instructions

### 1. Get Grok API Key
1. Visit [Grok API](https://console.groq.com/)
2. Sign up for an account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the API key

### 2. Configure API Key
1. Open `js/chatbot.js`
2. Find the line: `GROK_API_KEY: 'YOUR_GROK_API_KEY_HERE'`
3. Replace `YOUR_GROK_API_KEY_HERE` with your actual API key
4. Save the file

### 3. Test the Chatbot
1. Open `index.html` in your browser
2. Look for the "Vaasi" button in the bottom-right corner
3. Click to open the chatbot
4. Try asking: "What are the best travel destinations for adventure?"

## API Configuration Details

### Current Settings
- **Model**: llama-3.1-70b-versatile
- **Max Tokens**: 1000
- **Temperature**: 0.7
- **API Endpoint**: https://api.groq.com/openai/v1/chat/completions

### Customization Options
You can modify these settings in `js/chatbot.js`:

```javascript
const CONFIG = {
    GROK_API_URL: 'https://api.groq.com/openai/v1/chat/completions',
    GROK_API_KEY: 'your-api-key-here',
    MODEL: 'llama-3.1-70b-versatile', // or other Grok models
    MAX_TOKENS: 1000, // Adjust response length
    TEMPERATURE: 0.7  // Adjust creativity (0-1)
};
```

## Troubleshooting

### Chatbot Not Appearing
- Check browser console for JavaScript errors
- Ensure `js/chatbot.js` is properly linked in `index.html`
- Verify the chatbot container exists in the DOM

### API Errors
- Verify your API key is correct
- Check your Grok API quota/limits
- Ensure you have internet connectivity

### Mock Responses
If the API key is not configured, Vaasi will show mock responses for testing purposes.

## Security Notes
- Never commit your API key to version control
- Consider using environment variables for production
- The API key is stored in the frontend code (not recommended for production)

## Support
For issues with:
- **Grok API**: Contact Grok support
- **Chatbot Integration**: Check the browser console for errors
- **UI Issues**: Verify Tailwind CSS is loaded properly

## Future Enhancements
- [ ] Add conversation history persistence
- [ ] Implement voice input/output
- [ ] Add travel booking integration
- [ ] Create chatbot analytics
- [ ] Add multi-language support
