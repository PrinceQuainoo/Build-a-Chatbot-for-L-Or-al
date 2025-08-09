const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const messages = document.getElementById('messages');
const lastQ = document.getElementById('last-question');

let conversation = [];

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const userMsg = input.value.trim();
  if (!userMsg) return;
  addMessage(userMsg, 'user');
  lastQ.textContent = 'You asked: ' + userMsg;
  conversation.push({ role: 'user', content: userMsg });
  input.value = '';

  const botReply = await getBotReply(conversation);
  addMessage(botReply, 'bot');
  conversation.push({ role: 'assistant', content: botReply });
});

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.classList.add('message', sender);
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

async function getBotReply(convo) {
  try {
    const res = await fetch('YOUR_CLOUDFLARE_WORKER_URL', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: convo })
    });
    const data = await res.json();
    return data.reply || 'Sorry, something went wrong.';
  } catch (err) {
    console.error(err);
    return 'Error: Could not connect to chatbot.';
  }
}