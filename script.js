// Элементы DOM
const authModal = document.getElementById('authModal');
const chatContainer = document.getElementById('chatContainer');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatMessages = document.getElementById('chatMessages');

// Временная заглушка для входа (потом заменим на реальную)
loginBtn.addEventListener('click', () => {
    const login = document.getElementById('login').value;
    const password = document.getElementById('password').value;

    if (!login || !password) {
        alert('Пожалуйста, введите логин и пароль');
        return;
    }

    // Простая проверка для демо
    if (login === 'demo' && password === '123') {
        showChat();
    } else {
        alert('Неверный логин или пароль. Для теста используйте demo / 123');
    }
});

registerBtn.addEventListener('click', () => {
    alert('🔜 Регистрация через Google будет добавлена позже!\nПока используйте логин: demo, пароль: 123');
    // Можно сразу открыть чат для теста (уберите эту строку, если не нужно)
    // showChat();
});

function showChat() {
    authModal.style.display = 'none';
    chatContainer.style.display = 'flex';
    addSystemMessage('Добро пожаловать! Я твой ИИ-помощник. Чем могу помочь? 💜');
}

// Добавление сообщения
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addSystemMessage(text) {
    addMessage(text, 'bot');
}

// Имитация ИИ (позже подключим реальное API)
async function getAIResponse(userMessage) {
    // Простые ответы для демонстрации
    const lowerMsg = userMessage.toLowerCase();

    if (lowerMsg.includes('привет') || lowerMsg.includes('здравствуй')) {
        return 'Привет-привет! 😊 Рад тебя видеть! Как дела?';
    } else if (lowerMsg.includes('как дела')) {
        return 'У меня всё отлично! А у тебя? Рассказывай 😄';
    } else if (lowerMsg.includes('помощь') || lowerMsg.includes('помоги')) {
        return 'Конечно помогу! Задавай любой вопрос по теме, и я постараюсь ответить 💪';
    } else if (lowerMsg.includes('спасибо')) {
        return 'Всегда пожалуйста! Обращайся ещё 🙌';
    } else if (lowerMsg.includes('пока')) {
        return 'До встречи! Буду ждать твоего возвращения 👋';
    } else {
        return `Ты написал: "${userMessage}". Пока я учусь отвечать на все вопросы. Скоро добавлю настоящий ИИ (GPT/Gemini)! 🚀`;
    }
}

// Отправка сообщения
async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // Показываем сообщение пользователя
    addMessage(text, 'user');
    userInput.value = '';
    userInput.focus();

    // Показываем индикатор печати
    const typingIndicator = document.createElement('div');
    typingIndicator.classList.add('message', 'bot');
    typingIndicator.textContent = '🤖 печатает...';
    chatMessages.appendChild(typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Получаем ответ (имитация задержки)
    setTimeout(async () => {
        const reply = await getAIResponse(text);
        chatMessages.removeChild(typingIndicator);
        addMessage(reply, 'bot');
    }, 600);
}

// Обработчики событий
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Сообщение при загрузке страницы (если чат виден сразу - нет, но оставим)
console.log('Сайт загружен! Используйте demo / 123 для входа');