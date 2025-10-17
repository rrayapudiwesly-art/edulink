document.addEventListener('DOMContentLoaded', () => {
  const chatbotButton = document.getElementById('chatbot-button');
  const chatbotWindow = document.getElementById('chatbot-window');
  const closeChatbotButton = document.getElementById('close-chatbot');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotSendButton = document.getElementById('chatbot-send');

  const API_BASE_URL = 'https://edulink-lms.onrender.com';

  // Toggle chatbot window
  chatbotButton.addEventListener('click', () => {
    chatbotWindow.classList.toggle('hidden');
    if (!chatbotWindow.classList.contains('hidden')) {
      chatbotInput.focus();
    }
  });

  // Close chatbot window
  closeChatbotButton.addEventListener('click', () => {
    chatbotWindow.classList.add('hidden');
  });

  // Send message on button click
  chatbotSendButton.addEventListener('click', sendMessage);

  // Send message on Enter key
  chatbotInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });

  function addMessage(text, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${sender}-message`);
    messageElement.textContent = text;
    chatbotMessages.appendChild(messageElement);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  async function sendMessage() {
    const messageText = chatbotInput.value.trim();
    if (messageText === '') return;

    addMessage(messageText, 'user');
    chatbotInput.value = '';

    try {
      // Since there's no real backend, we'll simulate a response.
      // In a real scenario, this would be an API call:
      // const response = await fetch(`${API_BASE_URL}/chatbot`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ message: messageText })
      // });
      // const data = await response.json();
      // const botResponse = data.reply;

      // Simulated bot response for demo
      setTimeout(() => {
        const botResponse = getSimulatedResponse(messageText);
        addMessage(botResponse, 'bot');
      }, 500);

    } catch (error) {
      console.error('Chatbot error:', error);
      addMessage("Sorry, I'm having trouble connecting. Please try again later.", 'bot');
    }
  }

  function getSimulatedResponse(message) {
    const lowerCaseMessage = message.toLowerCase();
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      return 'Hello! How can I help you today?';
    }
    if (lowerCaseMessage.includes('course')) {
      return 'You can find all our courses on the "Courses" page. Is there a specific subject you are interested in?';
    }
    if (lowerCaseMessage.includes('python')) {
        return 'We have a great "Introduction to Python" course. You can find it in the Computer Science category.';
    }
    if (lowerCaseMessage.includes('fee') || lowerCaseMessage.includes('price')) {
        return 'For information about course fees and pricing, please check the details of the specific course you are interested in.';
    }
    if (lowerCaseMessage.includes('dashboard')) {
        return 'You can access your dashboard by clicking on "My Dashboard" in the navigation bar after you log in.';
    }
    if (lowerCaseMessage.includes('bye')) {
      return 'Goodbye! Have a great day.';
    }
    return "I'm sorry, I don't understand. Can you please rephrase? I can help with questions about courses, pricing, and your dashboard.";
  }
});