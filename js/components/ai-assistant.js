/**
 * Interactive Batcomputer AI Assistant Component
 * Dark Knight / Tactical Minimal Theme
 * Configured for Rahul B - AI/ML Engineer & MLOps Specialist
 * GitHub: https://github.com/Rahulhimself
 * LinkedIn: https://linkedin.com/in/rahulbanasode
 * HackerRank: https://www.hackerrank.com/profile/rahulbkumar118
 */

(function initAIAssistant() {
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.getElementById('chat-send-btn');
  const suggestedChipsContainer = document.getElementById('suggested-chips');

  // Render Suggested Chips in Chat
  if (suggestedChipsContainer && window.PORTFOLIO_DATA) {
    suggestedChipsContainer.innerHTML = '';
    window.PORTFOLIO_DATA.aiAssistant.suggestedQueries.forEach(query => {
      const btn = document.createElement('button');
      btn.className = 'text-xs px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-amber-950/60 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 transition text-left whitespace-nowrap';
      btn.textContent = query;
      btn.addEventListener('click', () => {
        handleUserChatMessage(query);
      });
      suggestedChipsContainer.appendChild(btn);
    });
  }

  // Handle Chat Input
  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', () => {
      const text = chatInput.value.trim();
      if (text) {
        handleUserChatMessage(text);
        chatInput.value = '';
      }
    });

    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (text) {
          handleUserChatMessage(text);
          chatInput.value = '';
        }
      }
    });
  }

  function handleUserChatMessage(text) {
    appendChatMessage('user', text);
    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const response = generateAIResponse(text);
      appendChatMessage('ai', response);
    }, 400);
  }

  function appendChatMessage(sender, text) {
    if (!chatMessages) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`;

    const bubble = document.createElement('div');
    bubble.className = `max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
      sender === 'user' ? 'chat-bubble-user text-black font-medium shadow-md' : 'chat-bubble-ai text-slate-200 shadow-md'
    }`;

    // Format markdown bold, links, and newlines
    let formatted = text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-300 font-bold">$1</strong>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-amber-400 underline hover:text-amber-300 font-medium">$1</a>')
      .replace(/\n/g, '<br>');

    bubble.innerHTML = formatted;
    msgDiv.appendChild(bubble);
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function showTypingIndicator() {
    if (!chatMessages) return;
    const indDiv = document.createElement('div');
    indDiv.id = 'typing-indicator';
    indDiv.className = 'flex justify-start mb-4';
    indDiv.innerHTML = `
      <div class="chat-bubble-ai px-4 py-2.5 rounded-2xl flex items-center space-x-1.5 text-amber-400">
        <span class="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style="animation-delay: 0ms"></span>
        <span class="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style="animation-delay: 150ms"></span>
        <span class="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style="animation-delay: 300ms"></span>
      </div>
    `;
    chatMessages.appendChild(indDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function removeTypingIndicator() {
    const ind = document.getElementById('typing-indicator');
    if (ind) ind.remove();
  }

  // Priority & Relevance-Based AI Matcher
  function generateAIResponse(query) {
    const q = query.toLowerCase().trim();
    const data = window.PORTFOLIO_DATA;
    if (!data || !data.aiAssistant) return "Batcomputer systems active and ready.";

    let bestMatch = null;
    let highestScore = -1;

    for (const pair of data.aiAssistant.qaPairs) {
      let matchScore = 0;
      let matched = false;

      for (const trigger of pair.triggers) {
        const lowerTrig = trigger.toLowerCase();
        if (q.includes(lowerTrig)) {
          matched = true;
          // Longer, more specific trigger phrases get higher weight + base priority
          const currentScore = (pair.priority || 50) + (lowerTrig.length * 3);
          if (currentScore > matchScore) {
            matchScore = currentScore;
          }
        }
      }

      if (matched && matchScore > highestScore) {
        highestScore = matchScore;
        bestMatch = pair.response;
      }
    }

    if (bestMatch) {
      return bestMatch;
    }

    return data.aiAssistant.defaultResponse;
  }
})();
