// ============================================
// SCENT ATELIER - PRODUCTS, CART & CHATBOT
// ============================================


// 1. CHATBOT HTML ELEMENTS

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
        id: "velvet-bloom",
        name: "Velvet Bloom",
        price: 65,
        description: "A soft and elegant floral fragrance.",
        image: "images/velvet-bloom.jpeg"
    },
    {
        id: "amber-noir",
        name: "Amber Noir",
        price: 78,
        description: "A warm and sophisticated woody scent.",
        image: "images/amber-noir.jpeg"
    },
    {
        id: "citrus-muse",
        name: "Citrus Muse",
        price: 52,
        description: "A fresh and bright citrus fragrance.",
        image: "images/citrus-muse.jpeg"
    },
    {
        id: "midnight-rose",
        name: "Midnight Rose",
        price: 72,
        description: "An intense fragrance with romantic rose notes.",
        image: "images/midnight-rose.jpeg"
    },
    {
        id: "vanilla-elan",
        name: "Vanilla Élan",
        price: 60,
        description: "A creamy and comforting vanilla scent.",
        image: "images/vanilla-elan.jpeg"
    },
    {
        id: "discovery-set",
        name: "Discovery Set",
        price: 28,
        description: "Five fragrance samples to explore.",
        image: "images/discovery-set.jpeg"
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
        <article class="bg-white rounded-xl shadow-sm p-6 text-center flex flex-col items-center">

            <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover rounded-lg mb-5" loading="lazy">

            <h3 class="text-xl font-semibold text-stone-900 mb-2">
                ${product.name}
            </h3>

            <p class="text-stone-600 mb-5 flex-1">
                ${product.description}
            </p>

            <p class="text-xl font-semibold text-stone-900 mb-5">
                $${product.price.toFixed(2)}
            </p>

            <button
                type="button"
                data-add-to-cart="${product.id}"
                class="w-full bg-stone-900 text-white py-3 rounded-lg hover:bg-amber-800 transition">
                Add to Cart
            </button>

        </article>
    `).join("");
}

renderProducts();


// 5. SHOPPING CART CONFIGURATION

const CART_STORAGE_KEY = "scentAtelierShoppingCart";

const DEMO_SHIPPING = 5;

let cart = [];


// 6. LOAD CART FROM LOCAL STORAGE

function loadCart() {

    try {

        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        if (savedCart) {

            const parsedCart = JSON.parse(savedCart);

            if (Array.isArray(parsedCart)) {

                cart = parsedCart.filter(item => {

                    const product = products.find(
                        product => product.id === item.id
                    );

                    return (
                        product &&
                        Number.isInteger(item.quantity) &&
                        item.quantity > 0 &&
                        item.quantity <= 99
                    );

                }).map(item => ({
                    id: item.id,
                    quantity: item.quantity
                }));

            }
        }

    } catch (error) {

        console.error("Could not load shopping cart:", error);

        cart = [];
    }
}


// 7. SAVE CART

function saveCart() {

    try {

        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error("Could not save shopping cart:", error);
    }
}


// 8. CART CALCULATIONS

function getCartCount() {

    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}


function getCartSubtotal() {

    return cart.reduce((total, item) => {

        const product = products.find(
            product => product.id === item.id
        );

        return total + (product.price * item.quantity);

    }, 0);
}


function formatPrice(amount) {

    return `$${amount.toFixed(2)}`;
}


// 9. ADD PRODUCT TO CART

function addToCart(productId) {

    const product = products.find(
        product => product.id === productId
    );

    if (!product) {
        return;
    }

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        if (existingItem.quantity >= 99) {
            alert("Maximum quantity reached.");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    showCartMessage(`${product.name} added to your cart.`);
}


// 10. REMOVE PRODUCT FROM CART

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    saveCart();
    renderCart();
}


// 11. CHANGE PRODUCT QUANTITY

function changeQuantity(productId, change) {

    const item = cart.find(
        item => item.id === productId
    );

    if (!item) {
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    if (item.quantity > 99) {
        item.quantity = 99;
    }

    saveCart();
    renderCart();
}


// 12. CART ELEMENTS

const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const cartOpenButton = document.getElementById("cart-open");
const cartCloseButton = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");

const cartCountElement = document.getElementById("cart-count");
const cartSubtotalElement = document.getElementById("cart-subtotal");
const cartShippingElement = document.getElementById("cart-shipping");

const checkoutOpenButton = document.getElementById("checkout-open");


// 13. RENDER CART

function renderCart() {

    const cartCount = getCartCount();
    const subtotal = getCartSubtotal();

    cartCountElement.textContent = cartCount;

    cartSubtotalElement.textContent = formatPrice(subtotal);

    checkoutOpenButton.disabled = cart.length === 0;

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="text-center py-16">

                <div class="text-5xl mb-5">🛍️</div>

                <h3 class="text-xl font-serif mb-2">
                    Your cart is empty
                </h3>

                <p class="text-stone-500 text-sm">
                    Discover your next signature fragrance.
                </p>

                <button
                    type="button"
                    id="continue-browsing"
                    class="mt-6 text-amber-800 underline">
                    Continue Shopping
                </button>

            </div>
        `;

        cartShippingElement.textContent = "Calculated at checkout";

        return;
    }

    cartShippingElement.textContent = "Calculated at checkout";

    cartItemsContainer.innerHTML = cart.map(item => {

        const product = products.find(
            product => product.id === item.id
        );

        return `
            <article class="flex gap-4 border-b border-stone-200 pb-5 mb-5">

                <img src="${product.image}" alt="${product.name}" class="w-16 h-16 object-cover rounded-lg shrink-0" loading="lazy">

                <div class="flex-1">

                    <div class="flex justify-between gap-2">

                        <h3 class="font-semibold">
                            ${product.name}
                        </h3>

                        <span class="font-semibold whitespace-nowrap">
                            ${formatPrice(product.price * item.quantity)}
                        </span>

                    </div>

                    <p class="text-sm text-stone-500 mt-1">
                        ${formatPrice(product.price)} each
                    </p>

                    <div class="flex justify-between items-center mt-3">

                        <div class="flex items-center border border-stone-300 rounded-lg">

                            <button
                                type="button"
                                data-quantity-change="${product.id}"
                                data-change="-1"
                                class="px-3 py-1 hover:bg-stone-100"
                                aria-label="Decrease quantity">
                                −
                            </button>

                            <span class="px-2 text-sm">
                                ${item.quantity}
                            </span>

                            <button
                                type="button"
                                data-quantity-change="${product.id}"
                                data-change="1"
                                class="px-3 py-1 hover:bg-stone-100"
                                aria-label="Increase quantity">
                                +
                            </button>

                        </div>

                        <button
                            type="button"
                            data-remove-item="${product.id}"
                            class="text-xs text-red-700 hover:underline">
                            Remove
                        </button>

                    </div>
                </div>
            </article>
        `;

    }).join("");

}


// 14. CART OPEN AND CLOSE

function openCart() {

    cartOverlay.classList.remove("hidden");
    cartOverlay.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {
        cartDrawer.classList.remove("translate-x-full");
    });

    document.body.classList.add("overflow-hidden");
}


function closeCart() {

    cartDrawer.classList.add("translate-x-full");
    cartOverlay.setAttribute("aria-hidden", "true");

    setTimeout(() => {
        cartOverlay.classList.add("hidden");
    }, 300);

    document.body.classList.remove("overflow-hidden");
}


cartOpenButton.addEventListener("click", openCart);
cartCloseButton.addEventListener("click", closeCart);


// Close cart when clicking outside drawer

cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {
        closeCart();
    }
});


// 15. CART BUTTON EVENTS

document.addEventListener("click", event => {

    const addButton = event.target.closest("[data-add-to-cart]");

    if (addButton) {

        addToCart(addButton.dataset.addToCart);

        return;
    }

    const quantityButton = event.target.closest("[data-quantity-change]");

    if (quantityButton) {

        changeQuantity(
            quantityButton.dataset.quantityChange,
            Number(quantityButton.dataset.change)
        );

        return;
    }

    const removeButton = event.target.closest("[data-remove-item]");

    if (removeButton) {

        removeFromCart(removeButton.dataset.removeItem);

        return;
    }

    if (event.target.closest("#continue-browsing")) {
        closeCart();
        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    }
});


// 16. CART FEEDBACK

let cartMessageTimeout;

function showCartMessage(message) {

    const previousMessage = document.getElementById("cart-feedback");

    if (previousMessage) {
        previousMessage.remove();
    }

    const feedback = document.createElement("div");

    feedback.id = "cart-feedback";

    feedback.className =
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] bg-stone-900 text-white px-6 py-3 rounded-full shadow-xl text-sm";

    feedback.textContent = message;

    document.body.appendChild(feedback);

    clearTimeout(cartMessageTimeout);

    cartMessageTimeout = setTimeout(() => {
        feedback.remove();
    }, 2500);
}


// 17. CHECKOUT ELEMENTS

const checkoutOverlay = document.getElementById("checkout-overlay");
const checkoutForm = document.getElementById("checkout-form");

const checkoutItemsElement = document.getElementById("checkout-items");
const checkoutSubtotalElement = document.getElementById("checkout-subtotal");
const checkoutShippingElement = document.getElementById("checkout-shipping");
const checkoutTotalElement = document.getElementById("checkout-total");

const checkoutCloseButton = document.getElementById("checkout-close");
const backToCartButton = document.getElementById("back-to-cart");


// 18. CHECKOUT TOTAL

function getCheckoutTotal() {

    return getCartSubtotal() + DEMO_SHIPPING;
}


// 19. RENDER CHECKOUT SUMMARY

function renderCheckout() {

    checkoutItemsElement.innerHTML = cart.map(item => {

        const product = products.find(
            product => product.id === item.id
        );

        return `
            <div class="flex justify-between gap-3 text-sm">

                <span>
                    ${product.name} × ${item.quantity}
                </span>

                <span class="font-medium whitespace-nowrap">
                    ${formatPrice(product.price * item.quantity)}
                </span>

            </div>
        `;

    }).join("");

    checkoutSubtotalElement.textContent =
        formatPrice(getCartSubtotal());

    checkoutShippingElement.textContent =
        formatPrice(DEMO_SHIPPING);

    checkoutTotalElement.textContent =
        formatPrice(getCheckoutTotal());
}


// 20. OPEN CHECKOUT

function openCheckout() {

    if (cart.length === 0) {
        return;
    }

    renderCheckout();

    closeCart();

    checkoutOverlay.classList.remove("hidden");

    document.body.classList.add("overflow-hidden");
}


checkoutOpenButton.addEventListener("click", openCheckout);


// 21. CLOSE CHECKOUT

function closeCheckout() {

    checkoutOverlay.classList.add("hidden");

    document.body.classList.remove("overflow-hidden");
}


checkoutCloseButton.addEventListener("click", closeCheckout);


backToCartButton.addEventListener("click", () => {

    closeCheckout();

    openCart();
});


// 22. DEMO CARD FORMATTING

const demoCardInput = document.getElementById("demo-card-number");

demoCardInput.addEventListener("input", () => {

    let digits = demoCardInput.value.replace(/\D/g, "").slice(0, 16);

    demoCardInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
});


// 23. DEMO PAYMENT VALIDATION

function validateDemoPayment() {

    const cardNumber = demoCardInput.value.replace(/\s/g, "");

    const expiry = document.getElementById("demo-expiry").value.trim();

    const cvv = document.getElementById("demo-cvv").value.trim();

    // Only the published demo test values are accepted.

    if (cardNumber !== "4242424242424242") {

        alert("For this demonstration, use the sample card number 4242 4242 4242 4242.");

        return false;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {

        alert("Enter a valid demo expiration date in MM/YY format.");

        return false;
    }

    if (!/^\d{3,4}$/.test(cvv)) {

        alert("Enter a 3 or 4 digit demo CVV.");

        return false;
    }

    if (cvv !== "123") {

        alert("For this demonstration, use the sample CVV 123.");

        return false;
    }

    return true;
}


// 24. PROCESS DEMO ORDER

checkoutForm.addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    if (!checkoutForm.reportValidity()) {
        return;
    }

    if (!validateDemoPayment()) {
        return;
    }

    // Create a fictional order number

    const orderNumber =
        "SA-" + Date.now().toString().slice(-8);

    const orderTotal = getCheckoutTotal();

    // IMPORTANT:
    // Customer information and card details are not saved.
    // No payment is processed or transmitted.

    // Clear cart after successful demo order

    cart = [];

    saveCart();
    renderCart();

    // Clear payment fields from memory and form

    checkoutForm.reset();

    document.getElementById("demo-expiry").value = "";
    document.getElementById("demo-cvv").value = "";
    demoCardInput.value = "";

    closeCheckout();

    // Display success message

    document.getElementById("order-number").textContent =
        orderNumber;

    document.getElementById("success-total").textContent =
        `Demo total: ${formatPrice(orderTotal)}`;

    const successOverlay = document.getElementById("success-overlay");

    successOverlay.classList.remove("hidden");
    successOverlay.classList.add("flex");

    document.body.classList.add("overflow-hidden");

});


// 25. CONTINUE SHOPPING

document.getElementById("continue-shopping").addEventListener("click", () => {

    const successOverlay = document.getElementById("success-overlay");

    successOverlay.classList.add("hidden");
    successOverlay.classList.remove("flex");

    document.body.classList.remove("overflow-hidden");

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});


// ============================================
// 26. CHAT HISTORY - CHALLENGE F
// ============================================

const CHAT_STORAGE_KEY = "scentAtelierChatHistory";

let chatHistory = [];


// Load saved conversation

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

    // Restore previous messages

    chatHistory.forEach(item => {
        displayMessage(item.message, item.sender, false);
    });
}


// Save conversation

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


// 27. DISPLAY CHAT MESSAGES

function displayMessage(message, sender, save = true) {

    const messageElement = document.createElement("div");

    messageElement.className =
        sender === "user"
            ? "bg-stone-900 text-white p-3 rounded-lg mb-3 ml-auto max-w-[85%]"
            : "bg-white text-stone-800 p-3 rounded-lg mb-3 mr-auto max-w-[85%]";

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    if (save) {

        chatHistory.push({
            message: message,
            sender: sender
        });

        saveChatHistory();
    }
}


// 28. CHATBOT LOADING MESSAGE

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


function hideLoading() {

    const loadingElement =
        document.getElementById("chat-loading");

    if (loadingElement) {
        loadingElement.remove();
    }
}


// 29. SEND MESSAGE TO GEMINI THROUGH RENDER

// Add recent conversation context so Gemini can understand
// follow-up questions without changing Challenge F storage.

function buildContextualMessage(message) {

    const MAX_PROXY_MESSAGE = 1000;
    const MAX_CONTEXT = 550;

    // The current user message is already in chatHistory.
    // Exclude it and send only the previous conversation turns.

    const previousMessages = chatHistory
        .slice(0, -1)
        .filter(item =>
            item &&
            (item.sender === "user" || item.sender === "bot") &&
            typeof item.message === "string"
        )
        .slice(-6);

    if (previousMessages.length === 0 || message.length >= MAX_PROXY_MESSAGE) {
        return message;
    }

    const prefix = "Previous conversation for context only:\n";

    const suffix = `\n\nCurrent customer question: ${message}`;

    const availableContext = Math.min(
        MAX_CONTEXT,
        MAX_PROXY_MESSAGE - prefix.length - suffix.length
    );

    if (availableContext <= 0) {
        return message;
    }

    const lines = previousMessages.map(item =>
        `${item.sender === "user" ? "Customer" : "Assistant"}: ${item.message.replace(/\s+/g, " ").trim()}`
    );

    const selected = [];

    let contextLength = 0;

    // Keep the most recent messages that fit within the proxy limit.

    for (let i = lines.length - 1; i >= 0; i--) {

        const line = lines[i];

        const addedLength = line.length + (selected.length ? 1 : 0);

        if (contextLength + addedLength > availableContext) {
            break;
        }

        selected.unshift(line);

        contextLength += addedLength;
    }

    if (selected.length === 0) {
        return message;
    }

    return prefix + selected.join("\n") + suffix;
}


async function sendMessage(message) {

    try {

        const contextualMessage = buildContextualMessage(message);

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: contextualMessage,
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


// 30. HANDLE CHAT FORM SUBMISSION

if (chatForm && chatInput && chatMessages) {

    loadChatHistory();

    chatForm.addEventListener("submit", async event => {

        event.preventDefault();

        const userMessage = chatInput.value.trim();

        if (!userMessage) {
            return;
        }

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


// ============================================
// 31. INITIALIZE APPLICATION
// ============================================

loadCart();
renderCart();

console.log("Scent Atelier initialized successfully!");
console.log(`${products.length} products loaded successfully.`);
console.log("Challenge F chat history initialized.");
console.log("Shopping cart initialized.");
console.log("Demo checkout initialized.");