// Vaasi Chatbot with Grok AI Integration
(function() {
    // Configuration
    const CONFIG = {
        BACKEND_URL: 'http://localhost:5000/api/chatbot'
    };

    // Chatbot state
    let isOpen = false;
    let chatHistory = [];

    // DOM elements
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');

    // Initialize chatbot
    function initializeChatbot() {
        if (!chatbotToggle || !chatbotWindow) {
            console.log('Chatbot elements not found');
            return;
        }

        setupEventListeners();
        console.log('Vaasi chatbot initialized');
    }

    // Setup event listeners
    function setupEventListeners() {
        // Toggle chatbot
        chatbotToggle.addEventListener('click', toggleChatbot);
        
        // Close chatbot
        chatbotClose.addEventListener('click', closeChatbot);
        
        // Send message
        chatSend.addEventListener('click', sendMessage);
        
        // Enter key to send
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Close on outside click
        document.addEventListener('click', function(e) {
            if (isOpen && !chatbotWindow.contains(e.target) && !chatbotToggle.contains(e.target)) {
                closeChatbot();
            }
        });
    }

    // Toggle chatbot window
    function toggleChatbot() {
        if (isOpen) {
            closeChatbot();
        } else {
            openChatbot();
        }
    }

    // Open chatbot
    function openChatbot() {
        chatbotWindow.classList.remove('hidden');
        chatbotToggle.classList.add('scale-105');
        isOpen = true;
        
        // Focus input
        setTimeout(() => {
            chatInput.focus();
        }, 100);
    }

    // Close chatbot
    function closeChatbot() {
        chatbotWindow.classList.add('hidden');
        chatbotToggle.classList.remove('scale-105');
        isOpen = false;
    }

    // Send message
    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message to chat
        addMessage(message, 'user');
        
        // Clear input
        chatInput.value = '';
        chatSend.disabled = true;

        // Show typing indicator
        const typingId = addTypingIndicator();

        try {
            // Get response from backend API
            const response = await getChatbotResponse(message);
            
            // Remove typing indicator
            removeTypingIndicator(typingId);
            
            // Add AI response
            addMessage(response, 'ai');
            
        } catch (error) {
            console.error('Chatbot error:', error);
            
            // Remove typing indicator
            removeTypingIndicator(typingId);
            
            // Add error message
            addMessage('Sorry, I encountered an error. Please try again later.', 'ai');
        } finally {
            chatSend.disabled = false;
        }
    }

    // Add message to chat
    function addMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'flex items-start gap-2 chat-message';
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center ml-auto">
                    <span class="material-symbols-outlined text-white text-sm">person</span>
                </div>
                <div class="bg-primary text-white rounded-lg p-3 max-w-[80%] ml-auto">
                    <p class="text-sm">${escapeHtml(message)}</p>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span class="material-symbols-outlined text-white text-sm">smart_toy</span>
                </div>
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-[80%]">
                    <p class="text-sm text-gray-800 dark:text-gray-200">${escapeHtml(message)}</p>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
        
        // Add to chat history
        chatHistory.push({ role: sender === 'user' ? 'user' : 'assistant', content: message });
    }

    // Add typing indicator
    function addTypingIndicator() {
        const typingId = 'typing-' + Date.now();
        const typingDiv = document.createElement('div');
        typingDiv.id = typingId;
        typingDiv.className = 'flex items-start gap-2 chat-message';
        typingDiv.innerHTML = `
            <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span class="material-symbols-outlined text-white text-sm">smart_toy</span>
            </div>
            <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-[80%]">
                <div class="flex space-x-1">
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                </div>
            </div>
        `;
        
        chatMessages.appendChild(typingDiv);
        scrollToBottom();
        return typingId;
    }

    // Remove typing indicator
    function removeTypingIndicator(typingId) {
        const typingElement = document.getElementById(typingId);
        if (typingElement) {
            typingElement.remove();
        }
    }

    // Scroll to bottom of chat
    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Get response from backend chatbot API
    async function getChatbotResponse(message) {
        const response = await fetch(`${CONFIG.BACKEND_URL}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                chatHistory: chatHistory
            })
        });

        if (!response.ok) {
            throw new Error(`Backend API request failed: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }

        return data.response;
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Initialize when DOM is loaded
    document.addEventListener('DOMContentLoaded', initializeChatbot);

    // Export for external access
    window.VaasiChatbot = {
        open: openChatbot,
        close: closeChatbot,
        toggle: toggleChatbot,
        sendMessage: sendMessage
    };
})();
