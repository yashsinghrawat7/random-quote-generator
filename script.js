const quotes = [
    "Believe in yourself.",
    "Success comes to those who work hard.",
    "Dream big and dare to fail.",
    "Consistency is the key to success.",
    "Code, learn, and grow every day.",
    "Small steps lead to big achievements."
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}
