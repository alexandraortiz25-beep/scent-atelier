
// ============================================
// SCENT ATELIER - PRODUCTS & CHATBOT
// ============================================


// 1. CONNECT HTML ELEMENTS

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");


// 2. CHATBOT API CONFIGURATION

const API_URL = "https://proxy-key-j9ii.onrender.com/chat";

const SYSTEM_PROMPT = `
You are Scent Atelier, a professional fragrance assistant.

Your job is to help customers discover fragrances using
ONLY Scent Atelier's official business information.

AVAILABLE PRODUCTS:

1. Velvet Bloom - $65
A soft and elegant floral fragrance.

2. Amber Noir - $78
A warm and sophisticated woody scent.

3. Citrus Muse - $52
A fresh and bright citrus fragrance.

4. Midnight Rose - $72
An intense fragrance with romantic rose notes.

5. Vanilla Élan - $60
A creamy and comforting vanilla scent.

6. Discovery Set - $28
Five fragrance samples to explore.

STORE INFORMATION:

Address: 123 Scent Avenue, Baton Rouge, LA 70801.
Hours: Monday to Saturday, 10:00 AM to 6:00 PM.
Sunday: Closed.

CHATBOT RULES:

1. Answer customer questions using ONLY Scent Atelier's
official business information.

2. Always respond in the same language as the customer.

3. Be friendly, professional, elegant, and helpful.

4. Recommend ONLY products sold by Scent Atelier.

5. Never recommend perfumes from other brands,
including Dior, Chanel, Gucci, or other external brands.

6. Never invent products, prices, discounts, ingredients,
fragrance notes, or business information.

7. Only use the fragrance descriptions provided above.
Do not invent additional fragrance details.

8. If a customer asks about information that is not
available, politely explain that the information
has not been provided by Scent Atelier.

9. Politely decline unrelated questions and redirect
customers to Scent Atelier's products and services.

10. Do not use Markdown symbols such as ** or ##.
Use plain text.

Your main goal is to help customers discover
the perfect Scent Atelier fragrance.
`;


// 3. PRODUCTS - CHALLENGE A

const products = [
    {
        name: "Velvet Bloom",
        price: 65,
        description: "A soft and elegant floral fragrance.",
        emoji: "🌸"
    },
    {
        name: "Amber Noir",
        price: 78,
        description: "A warm and sophisticated woody scent.",
        emoji: "🧴"
    },
    {
        name: "Citrus Muse",
        price: 52,
        description: "A fresh and bright citrus fragrance.",
        emoji: "🍋"
    },
    {
        name: "Midnight Rose",
        price: 72,
        description: "An intense fragrance with romantic rose notes.",
        emoji: "🌹"
    },
    {
        name: "Vanilla Élan",
        price: 60,
        description: "A creamy and comforting vanilla scent.",
        emoji: "💗"
    },
    {
        name: "Discovery Set",
        price: 28,
        description: "Five fragrance samples to explore.",
        emoji: "🎁"
    }
];


// 4. RENDER PRODUCTS

function renderProducts() {

    const productGrid = document.getElementById("product-grid");

    if (!productGrid) {
        console.error("Product grid not found in HTML.");
        return;
    }

    productGrid.innerHTML = products.map(product => `
        <article class="bg-white rounded-xl shadow-sm p-6 text-center">
            <div class="text-5xl mb-4">${product.emoji}</div>

            <h3 class="text-xl font-semibold text-stone-900 mb-2">
                ${product.name}
            </h3>

            <p class="text-stone-600 mb-4">
                ${product.description}
            </p>

            <p class="text-lg font-semibold text-stone-900">
                $${product.price}
            </p>
        </article>
    `).join("");
}

renderProducts();


// 5. CHAT HISTORY - CHALLENGE F

const CHAT_STORAGE_KEY = "scentAtelierChatHistory";

let chatHistory = [];


// Load saved conversation from localStorage

function loadChatHistory() {

    try {

        const savedHistory = localStorage.getItem(CHAT_STORAGE_KEY);

        if (savedHistory) {

            const parsedHistory = JSON.parse(savedHistory);

            if (Array.isArray(parsedHistory)) {

                chatHistory = parsedHistory.filter(item =>
                    item &&
                    typeof item.message === "string" &&
                    (item.sender === "user" || item.sender === "bot")
                );

            }
        }

    } catch (error) {

        console.error("Could not load chat history:", error);

        chatHistory = [];
    }

    // Restore saved messages on the page

    chatHistory.forEach(item => {
        displayMessage(item.message, item.sender, false);
    });

}


// Save conversation to localStorage

function saveChatHistory() {

    try {

        localStorage.setItem(
            CHAT_STORAGE_KEY,
            JSON.stringify(chatHistory)
        );

    } catch (error) {

        console.error("Could not save chat history:", error);
    }

}


// 6. DISPLAY CHAT MESSAGES

function displayMessage(message, sender, save = true) {

    const messageElement = document.createElement("div");

    messageElement.className =
        sender === "user"
            ? "bg-stone-900 text-white p-3 rounded-lg mb-3 ml-auto max-w-[85%]"
            : "bg-white text-stone-800 p-3 rounded-lg mb-3 mr-auto max-w-[85%]";

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Add message to saved history

    if (save) {

        chatHistory.push({
            message: message,
            sender: sender
        });

        saveChatHistory();
    }
}


// 7. DISPLAY LOADING MESSAGE

function showLoading() {

    if (document.getElementById("chat-loading")) {
        return;
    }

    const loadingElement = document.createElement("div");

    loadingElement.id = "chat-loading";

    loadingElement.className =
        "bg-white text-stone-500 p-3 rounded-lg mb-3 mr-auto";

    loadingElement.textContent = "Scent Atelier is typing...";

    chatMessages.appendChild(loadingElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// 8. REMOVE LOADING MESSAGE

function hideLoading() {

    const loadingElement =
        document.getElementById("chat-loading");

    if (loadingElement) {
        loadingElement.remove();
    }
}


// 9. SEND MESSAGE TO THE CHATBOT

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
            throw new Error(
                `Server error: ${response.status}`
            );
        }

        const data = await response.json();

        const botReply =
            data.reply ??
            data.response ??
            data.message ??
            data.choices?.[0]?.message?.content;

        if (
            typeof botReply !== "string" ||
            !botReply.trim()
        ) {
            throw new Error(
                "Invalid response from chatbot."
            );
        }

        return botReply;

    } catch (error) {

        console.error("Chatbot error:", error);

        throw error;
    }
}


// 10. HANDLE CHAT FORM SUBMISSION

if (chatForm && chatInput && chatMessages) {

    // Restore previous conversation when page loads

    loadChatHistory();

    chatForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const userMessage = chatInput.value.trim();

        if (!userMessage) {
            return;
        }

        // Display and save customer message

        displayMessage(userMessage, "user");

        chatInput.value = "";

        chatInput.disabled = true;

        const sendButton = chatForm.querySelector(
            'button[type="submit"]'
        );

        if (sendButton) {
            sendButton.disabled = true;
            sendButton.textContent = "Sending...";
        }

        showLoading();

        try {

            const botReply = await sendMessage(userMessage);

            hideLoading();

            // Display and save chatbot response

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

} else {

    console.error("Chatbot HTML elements not found.");

}


// 11. VERIFY APPLICATION

console.log("Scent Atelier initialized successfully!");
console.log(`${products.length} products loaded successfully.`);
console.log("Chat history feature initialized successfully!");
