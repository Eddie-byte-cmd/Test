// Phase 2 - Professional Chat Functionality
class UniversityChat {
    constructor() {
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.chatContainer = document.getElementById('chatContainer');
        this.loadingSpinner = document.getElementById('loadingSpinner');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startLoadingAnimation();
    }

    setupEventListeners() {
        this.messageInput.addEventListener('input', (e) => this.autoResize(e));
        this.messageInput.addEventListener('keydown', (e) => this.handleKeyPress(e));
        this.sendButton.addEventListener('click', () => this.sendMessage());
    }

    startLoadingAnimation() {
        setTimeout(() => {
            this.loadingSpinner.classList.add('fade-out');
            setTimeout(() => {
                this.loadingSpinner.classList.add('hidden');
                this.enableChat();
            }, 400);
        }, 2800);
    }

    enableChat() {
        this.messageInput.disabled = false;
        this.sendButton.disabled = false;
        this.sendButton.classList.remove('opacity-70');
        this.chatContainer.classList.remove('hidden');
        this.messageInput.focus();
    }

    autoResize(event) {
        event.target.style.height = 'auto';
        event.target.style.height = Math.min(event.target.scrollHeight, 160) + 'px';
    }

    handleKeyPress(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendMessage();
        }
    }

    sendMessage() {
        const message = this.messageInput.value.trim();
        if (message) {
            this.addMessage(message, 'user');
            this.messageInput.value = '';
            this.messageInput.style.height = 'auto';
            
            this.showTyping();
            this.simulateResponse();
        }
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-bubble animate-slideInUp ${sender === 'user' ? 'user-message flex justify-end' : 'bot-message flex justify-start'}`;
        
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
        messageDiv.innerHTML = `
            <p class="message-text ${this.getBubbleClass(sender)}">${this.escapeHtml(text)}</p>
            <div class="message-time">${sender === 'user' ? 'You' : 'AI Assistant'} • ${time}</div>
        `;
        
        this.chatContainer.appendChild(messageDiv);
        this.scrollToBottom();
        this.addAnimationClasses(messageDiv);
    }

    getBubbleClass(sender) {
        return sender === 'user' 
            ? 'bg-gradient-to-r from-university-red to-amber-500 text-white shadow-2xl max-w-[85%] px-6 py-4 rounded-3xl rounded-br-md'
            : 'bg-white/90 border border-amber-200/50 backdrop-blur-md shadow-xl max-w-[85%] px-6 py-4 rounded-3xl rounded-bl-md';
    }

    showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typingIndicator';
        typingDiv.className = 'flex justify-start message-bubble bot-message';
        typingDiv.innerHTML = `
            <div class="typing-indicator-container">
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot" style="animation-delay: 0.1s"></div>
                    <div class="typing-dot" style="animation-delay: 0.2s"></div>
                </div>
                <span class="text-sm font-medium text-gray-700">AI Assistant is typing...</span>
            </div>
        `;
        this.chatContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTyping() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.classList.add('fade-out');
            setTimeout(() => indicator.remove(), 300);
        }
    }

    simulateResponse() {
        setTimeout(() => {
            this.hideTyping();
            this.addMessage('Excellent! Phase 2 styling complete. Professional responsive design with smooth animations. Ready for Phase 3 or say "PROCEED" for next phase.', 'bot');
        }, 1800);
    }

    scrollToBottom() {
        this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
    }

    addAnimationClasses(element) {
        setTimeout(() => element.classList.add('visible'), 10);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    new UniversityChat();
});
