let AI_KEY = null;

(function loadConfig() {
  try {
    if (typeof CONFIG !== 'undefined' && CONFIG.apiKey) {
      AI_KEY = CONFIG.apiKey;
    }
  } catch {}
})();

function isAiReady() {
  return !!AI_KEY;
}

async function sendToAI(messages, systemPrompt) {
  if (!isAiReady()) throw new Error('NO_KEY');

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': AI_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `HTTP ${response.status}`);
  }

  const data = await response.json();
  return data.content[0]?.text || '';
}

function renderNoKey(container) {
  container.innerHTML = `
    <div class="config-notice">
      <strong>ИИ-чат не настроен</strong><br>
      Чтобы включить ИИ-консультанта:<br>
      1. Скопируйте <code>src/config.example.js</code> → <code>src/config.js</code><br>
      2. Вставьте свой Anthropic API ключ<br>
      3. Перезагрузите страницу
    </div>`;
}

function buildChat({ container, inputEl, sendBtn, systemPrompt }) {
  let history = [];

  function appendMsg(role, text) {
    const div = document.createElement('div');
    div.className = 'msg ' + role;
    div.textContent = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return div;
  }

  function appendThink() {
    const div = document.createElement('div');
    div.className = 'msg think';
    div.innerHTML = '<div class="spinner"></div> Думаю…';
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return div;
  }

  async function send(text) {
    if (!text.trim()) return;
    appendMsg('user', text);
    history.push({ role: 'user', content: text });
    inputEl.value = '';
    sendBtn.disabled = true;

    const think = appendThink();
    try {
      const reply = await sendToAI(history, systemPrompt);
      think.remove();
      appendMsg('bot', reply);
      history.push({ role: 'assistant', content: reply });
    } catch (e) {
      think.remove();
      appendMsg('bot', 'Ошибка: ' + e.message);
    }
    sendBtn.disabled = false;
  }

  sendBtn.addEventListener('click', () => send(inputEl.value));
  inputEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inputEl.value); }
  });

  return { send };
}
