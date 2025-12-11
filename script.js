// --------------------------------------
// 1. Friend Button Animation
// --------------------------------------
document.querySelectorAll('.friend-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.transform = 'scale(1.2)';
        setTimeout(() => btn.style.transform = 'scale(1)', 300);
    });
});


// --------------------------------------
// 2. Chat System (with localStorage)
// --------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');

    // If any element is missing (example: homepage), stop the chat system
    if (!chatInput || !sendBtn || !chatMessages) return;

    // Unique chat storage for each page
    const pageKey = window.location.pathname;

    // Load saved chats
    let savedMessages = JSON.parse(localStorage.getItem(pageKey) || "[]");

    savedMessages.forEach(msg => displayMessage(msg));

    // When clicking the send button
    sendBtn.addEventListener('click', () => {
        sendMessage();
    });

    // When pressing Enter key
    chatInput.addEventListener('keypress', (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            sendMessage();
        }
    });

    // Send message function
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message === "") return; // stop empty msgs

        displayMessage(message);
        savedMessages.push(message);
        localStorage.setItem(pageKey, JSON.stringify(savedMessages));

        chatInput.value = "";
    }

    // Display message function
    function displayMessage(msg) {
        const msgDiv = document.createElement("div");
        msgDiv.textContent = msg;
        msgDiv.style.margin = "5px 0";
        msgDiv.style.padding = "8px";
        msgDiv.style.background = "rgba(255,255,255,0.2)";
        msgDiv.style.borderRadius = "8px";
        msgDiv.style.color = "white";

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
