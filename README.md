
# Scent Atelier

## Business Theme

Scent Atelier is a fictional artisan perfume boutique offering elegant fragrances and curated discovery sets. The store helps customers explore scents that express their personality and style.

## Live Website

https://alexandraortiz25-beep.github.io/scent-atelier/

## GitHub Repository

https://github.com/alexandraortiz25-beep/scent-atelier

## Products

- Velvet Bloom — $65
- Amber Noir — $78
- Citrus Muse — $52
- Midnight Rose — $72
- Vanilla Élan — $60
- Discovery Set — $28

## Store Information

- **Location:** 123 Scent Avenue, Baton Rouge, LA 70801 (fictional address)
- **Hours:** Monday–Saturday, 10:00 AM–6:00 PM
- **Sunday:** Closed

## AI Chatbot and Proxy-Key

The AI chatbot connects to the Gemini API through a proxy-key server hosted on Render.

**Proxy URL:** https://proxy-key-j9ii.onrender.com

The Gemini API key is stored securely in Render environment variables and must never be exposed in the public frontend code.

## System Prompt and Chatbot Rules

The chatbot is designed to answer customer questions using only Scent Atelier's official business information, including:

- Available fragrances and descriptions
- Product prices
- Store hours and location

The chatbot must:

- Politely decline unrelated questions.
- Never invent products, discounts, prices, or business information.
- Recommend only fragrances sold by Scent Atelier.
- Respond in the same language as the customer.
- Maintain a friendly and professional tone.

## Completed Coding Challenges

### Challenge A – Products from Data

Product information is stored in a JavaScript array, and product cards are generated dynamically using JavaScript.

**Status:** Completed and verified.

### Challenge F – Remember the Chat

Chat messages are saved using `localStorage`, allowing the conversation to remain visible after refreshing the page.

The implementation uses:

- `localStorage`
- `JSON.stringify()`
- `JSON.parse()`

**Status:** Completed and verified.

## Technologies

- Semantic HTML5
- Tailwind CSS
- Vanilla JavaScript
- Gemini API through a Render proxy-key server
- localStorage
- GitHub Pages
- Git and GitHub
- Render
