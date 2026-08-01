/* Nurtura AI Assistant Chat Widget Component */

let chatHistory = [];
let isOpen = false;

function getApiUrl(endpoint) {
  const isDevPort = window.location.port && window.location.port !== '3000';
  return isDevPort ? `http://localhost:3000${endpoint}` : endpoint;
}

export function renderChatWidget() {
  if (document.getElementById("nurtura-ai-chat-widget-container")) return;

  const container = document.createElement("div");
  container.id = "nurtura-ai-chat-widget-container";
  container.innerHTML = `
    <!-- Floating Chat Trigger Button -->
    <button id="ai-chat-toggle-btn" class="ai-chat-trigger" title="Open AI Health Assistant">
      <span class="chat-icon">💬</span>
      <span class="chat-btn-text">AI Assistant</span>
      <span class="online-indicator"></span>
    </button>

    <!-- Floating Chat Box Window -->
    <div id="ai-chat-window" class="ai-chat-box" style="display:none;">
      <!-- Header -->
      <div class="ai-chat-header">
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <div class="bot-avatar">🤖</div>
          <div>
            <h4 style="margin:0; font-size:0.95rem; font-weight:700; color:#ffffff;">Nurtura AI Assistant</h4>
            <span style="font-size:0.75rem; color:rgba(255,255,255,0.85); flex:1;">Powered by Gemini 2.0 Flash</span>
          </div>
        </div>
        <button id="ai-chat-close-btn" class="chat-close-btn" title="Close">&times;</button>
      </div>

      <!-- Messages Stream -->
      <div id="ai-chat-messages" class="ai-chat-body">
        <div class="chat-bubble bot-bubble">
          👋 Hello! I am your grounded Nurtura AI Assistant. How can I help you today with blood test reports, gestational vitals, dietary recommendations, or platform features?
        </div>
      </div>

      <!-- Typing / Loading Indicator -->
      <div id="ai-chat-typing" class="typing-indicator" style="display:none;">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
        <span style="margin-left:0.35rem; font-size:0.75rem; color:var(--text-muted);">Thinking...</span>
      </div>

      <!-- Input Form -->
      <form id="ai-chat-form" class="ai-chat-footer">
        <input 
          type="text" 
          id="ai-chat-input" 
          placeholder="Ask a health or platform query..." 
          autocomplete="off"
          required
        />
        <button type="submit" id="ai-chat-send-btn" class="chat-send-btn" title="Send Message">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </form>
    </div>
  `;

  document.body.appendChild(container);
  bindChatEvents();
}

function bindChatEvents() {
  const toggleBtn = document.getElementById("ai-chat-toggle-btn");
  const closeBtn = document.getElementById("ai-chat-close-btn");
  const chatWindow = document.getElementById("ai-chat-window");
  const chatForm = document.getElementById("ai-chat-form");
  const chatInput = document.getElementById("ai-chat-input");
  const messagesBox = document.getElementById("ai-chat-messages");
  const typingIndicator = document.getElementById("ai-chat-typing");

  if (!toggleBtn || !chatWindow) return;

  const toggleChat = () => {
    isOpen = !isOpen;
    chatWindow.style.display = isOpen ? "flex" : "none";
    if (isOpen) {
      chatInput.focus();
      scrollToBottom();
    }
  };

  toggleBtn.addEventListener("click", toggleChat);
  if (closeBtn) closeBtn.addEventListener("click", toggleChat);

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const messageText = chatInput.value.trim();
    if (!messageText) return;

    // Append User Message (Right Aligned)
    appendMessage(messageText, "user");
    chatInput.value = "";
    showTyping(true);

    try {
      const targetUrl = getApiUrl("/api/chat");
      const res = await fetch(targetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageText,
          conversationHistory: chatHistory.slice(-8)
        })
      });

      showTyping(false);

      if (res.ok) {
        const data = await res.json();
        if (data && data.reply) {
          appendMessage(data.reply, "bot");
          chatHistory.push({ role: "user", text: messageText });
          chatHistory.push({ role: "model", text: data.reply });
        } else {
          appendMessage("I'm not sure, let me connect you with support.", "bot");
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        appendMessage(errData.reply || errData.error || "I'm not sure, let me connect you with support.", "bot");
      }
    } catch (err) {
      showTyping(false);
      console.warn("Chat Widget Notice:", err);
      appendMessage("I'm not sure, let me connect you with support. You can reach us at support@nurtura-health.org.", "bot");
    }
  });

  function appendMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}-bubble`;
    
    // Support basic markdown bolding & linebreaks
    const formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    bubble.innerHTML = formatted;

    messagesBox.appendChild(bubble);
    scrollToBottom();
  }

  function showTyping(show) {
    if (typingIndicator) {
      typingIndicator.style.display = show ? "flex" : "none";
    }
    scrollToBottom();
  }

  function scrollToBottom() {
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }
}
