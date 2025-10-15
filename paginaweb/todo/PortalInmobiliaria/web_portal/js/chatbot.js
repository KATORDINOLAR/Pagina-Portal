// Chatbot para Portal Inmobiliario
const responses = {
    "hola": "¡Hola! Bienvenido a Portal Inmobiliaria. ¿En qué puedo ayudarte?",
    "precios": "Nuestros precios varían según la ubicación y tipo de propiedad. ¿Te gustaría ver nuestro catálogo?",
    "ubicaciones": "Tenemos propiedades en Punta Sal, Máncora y Piura. ¿En qué zona te interesa?",
    "financiamiento": "Ofrecemos financiamiento directo y planes de pago flexibles. ¿Cuál es tu presupuesto?",
    "contacto": "Puedes contactarnos al 912-862-856 o visitar nuestras oficinas. ¿Te gustaría que un asesor te llame?",
    "propiedades": "Tenemos lotes, casas y departamentos. ¿Qué tipo de propiedad buscas?",
    "requisitos": "Los requisitos son: DNI, recibo de servicio, número de celular y correo electrónico.",
    "visita": "¡Claro! Podemos agendar una visita guiada. ¿Qué día te vendría bien?",
    "default": "Gracias por tu interés. ¿En qué más puedo ayudarte?"
};

// Función para enviar mensaje
function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim().toLowerCase();
    
    if (message) {
        addMessage(message, 'user');
        userInput.value = '';
        
        // Responder con base en el mensaje
        let response = responses.default;
        for (let key in responses) {
            if (message.includes(key)) {
                response = responses[key];
                break;
            }
        }
        
        setTimeout(() => {
            addMessage(response, 'bot');
        }, 1000);
    }
}

// Función para agregar mensaje al chat
function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = document.createElement('img');
    avatar.src = sender === 'bot' ? 'imagenes/casa-chatbot.png' : 'imagenes/user-avatar.png';
    avatar.className = 'message-avatar';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<p>${text}</p>`;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll al último mensaje
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Función para manejar Enter
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Función para abrir/cerrar chat
function toggleChat() {
    const chatContainer = document.getElementById('chatContainer');
    const chatButton = document.querySelector('.chatbot-button');
    
    if (chatContainer.style.display === 'block') {
        chatContainer.style.display = 'none';
        chatButton.style.display = 'block';
    } else {
        chatContainer.style.display = 'block';
        chatButton.style.display = 'none';
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Agregar event listeners
    const sendBtn = document.querySelector('.chatbot-input button');
    const userInput = document.getElementById('userInput');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (userInput) {
        userInput.addEventListener('keypress', handleKeyPress);
    }
    
    // Agregar event listener al botón flotante
    const chatButton = document.querySelector('.chatbot-button');
    if (chatButton) {
        chatButton.addEventListener('click', toggleChat);
    }
    
    // Agregar event listener al botón de cerrar
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', toggleChat);
    }
});
