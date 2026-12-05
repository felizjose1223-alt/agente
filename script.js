
const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const messagesContainer = document.getElementById("messages");
const welcomeScreen = document.getElementById("welcome-screen");
const newChatButton = document.getElementById("new-chat");
const sendButton = document.getElementById("send-button");

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message");
    message.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    message.textContent = text;
    messagesContainer.appendChild(message);

    return message;
}

function getResponse(text) {
    const message = text.toLowerCase();

    if (message.includes("hola") || message.includes("buenas")) {
        return "¡Hola! Soy Agente Gemini, tu asistente virtual. ¿En qué puedo ayudarte hoy?";
    }

    if (message.includes("quién eres") || message.includes("quien eres")) {
        return "Soy Agente Gemini, un asistente virtual diseñado para responder preguntas y ayudarte con diferentes tareas.";
    }

    if (message.includes("qué puedes hacer") || message.includes("que puedes hacer")) {
        return "Puedo responder preguntas, explicar conceptos, ayudarte a estudiar, generar ideas y ofrecer información sobre diferentes temas.";
    }

    if (message.includes("inteligencia artificial")) {
        return "La inteligencia artificial es una tecnología que permite a las máquinas realizar tareas que normalmente requieren capacidades humanas, como comprender lenguaje y resolver problemas.";
    }

    if (message.includes("gracias")) {
        return "¡Con mucho gusto! Estoy aquí para ayudarte.";
    }

    return "¡Interesante pregunta! Esta es una versión de demostración de Agente Gemini. En su versión completa, el proyecto utiliza la API de Google Gemini para generar respuestas inteligentes.";
}

function sendMessage(text) {
    if (!text.trim()) return;

    welcomeScreen.style.display = "none";

    addMessage(text, "user");

    messageInput.value = "";

    const loadingMessage = addMessage(
        "Agente Gemini está pensando...",
        "bot"
    );

    sendButton.disabled = true;

    setTimeout(() => {
        loadingMessage.textContent = getResponse(text);
        sendButton.disabled = false;
        messageInput.focus();
    }, 700);
}

messageForm.addEventListener("submit", function(event) {
    event.preventDefault();
    sendMessage(messageInput.value.trim());
});

messageInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        messageForm.requestSubmit();
    }
});

messageInput.addEventListener("input", function() {
    messageInput.style.height = "auto";
    messageInput.style.height =
        Math.min(messageInput.scrollHeight, 150) + "px";
});

newChatButton.addEventListener("click", function() {
    messagesContainer.innerHTML = "";
    welcomeScreen.style.display = "block";
    messageInput.value = "";
    messageInput.style.height = "auto";
    messageInput.focus();
});
