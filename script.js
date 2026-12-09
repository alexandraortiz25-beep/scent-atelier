// ==========================================
// SCENT ATELIER - CHATBOT
// ==========================================

// 1. Connect HTML elements
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

// 2. Render proxy configuration
const API_URL = "https://proxy-key-j9ii.onrender.com/chat";
const SYSTEM_PROMPT = `
You are Scent Atelier, a professional perfume assistant.
Help customers discover fragrances based on their preferences.
Be friendly, elegant, knowledgeable, and helpful.
Recommend fragrances and explain their notes, longevity, and occasions.
Always respond in the same language as the customer.
Always use plain text. Do not use Markdown symbols such as ** or ###.
Always start in the customer's language. Never switch languages.
`;

// 3. Display messages in the chat
function displayMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.className =
        sender === "user"
            ? "bg-stone-900 text-white p-3 rounded-lg mb-3 ml-auto max-w-[85%]"
            : "bg-white text-stone-800 p-3 rounded-lg mb-3 mr-auto max-w-[85%]";

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 4. Display loading message
function showLoading() {
    const loadingElement = document.createElement("div");

    loadingElement.id = "chat-loading";
    loadingElement.className =
        "bg-white text-stone-500 p-3 rounded-lg mb-3 mr-auto";

    loadingElement.textContent = "Scent Atelier is typing...";

    chatMessages.appendChild(loadingElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 5. Remove loading message
function hideLoading() {
    const loadingElement = document.getElementById("chat-loading");

    if (loadingElement) {
        loadingElement.remove();
    }
}

// 6. Send message to the chatbot
async function sendMessage(message) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                system: SYSTEM_PROMPT
            })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        const botReply =
            data.reply ??
            data.response ??
            data.message ??
            data.choices?.[0]?.message?.content;

        if (typeof botReply !== "string" || !botReply.trim()) {
            throw new Error("Invalid response from chatbot.");
        }

        return botReply;

    } catch (error) {
        console.error("Chatbot error:", error);
        throw error;
    }
}

// 7. Handle form submission
chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const userMessage = chatInput.value.trim();

    if (!userMessage) {
        return;
    }

    displayMessage(userMessage, "user");

    chatInput.value = "";
    chatInput.disabled = true;

    const sendButton = chatForm.querySelector('button[type="submit"]');

    if (sendButton) {
        sendButton.disabled = true;
        sendButton.textContent = "Sending...";
    }

    showLoading();

    try {
        const botReply = await sendMessage(userMessage);

        hideLoading();
        displayMessage(botReply, "bot");

    } catch (error) {
        hideLoading();

        displayMessage(
            "Sorry, something went wrong. Please try again.",
            "bot"
        );

    } finally {
        chatInput.disabled = false;

        if (sendButton) {
            sendButton.disabled = false;
            sendButton.textContent = "Send";
        }

        chatInput.focus();
    }
});

// 8. Verify HTML connection
console.log("Scent Atelier chatbot initialized successfully!");