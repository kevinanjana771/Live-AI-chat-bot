// ===== DOM References =====
const chatBox = document.getElementById("chat");
const msgInput = document.getElementById("msg");
const sendBtn = document.getElementById("sendBtn");

// Enter key to send
msgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

/**
 * Escapes HTML special characters to prevent XSS.
 */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Removes the welcome message if it exists.
 */
function clearWelcome() {
  const welcome = chatBox.querySelector(".welcome-message");
  if (welcome) {
    welcome.style.opacity = "0";
    welcome.style.transform = "translateY(-10px)";
    welcome.style.transition = "all 0.3s ease";
    setTimeout(() => welcome.remove(), 300);
  }
}

/**
 * Appends a chat message bubble.
 */
function appendMessage(role, text) {
  const bubble = document.createElement("div");
  bubble.className = `chat-message ${role}`;

  const label = document.createElement("span");
  label.className = "msg-label";
  label.textContent = role === "user" ? "You" : "AI";

  const body = document.createElement("span");
  if (role === "bot") {
    body.innerHTML = escapeHTML(text);
  } else {
    body.textContent = text;
  }

  bubble.appendChild(label);
  bubble.appendChild(body);
  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;
}

/**
 * Shows a typing indicator (three bouncing dots).
 */
function showTyping() {
  const indicator = document.createElement("div");
  indicator.className = "typing-indicator";
  indicator.id = "typingIndicator";
  indicator.innerHTML = "<span></span><span></span><span></span>";
  chatBox.appendChild(indicator);
  chatBox.scrollTop = chatBox.scrollHeight;
}

/**
 * Removes the typing indicator.
 */
function hideTyping() {
  const indicator = document.getElementById("typingIndicator");
  if (indicator) indicator.remove();
}

/**
 * Sets the disabled state for input and button.
 */
function setInputDisabled(disabled) {
  msgInput.disabled = disabled;
  sendBtn.disabled = disabled;
}

/**
 * Sends the user's message to the backend and displays the reply.
 */
async function sendMessage() {
  const msg = msgInput.value.trim();
  if (!msg) return;

  clearWelcome();
  appendMessage("user", msg);
  msgInput.value = "";
  setInputDisabled(true);
  showTyping();

  try {
    const res = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg }),
    });
    const data = await res.json();
    hideTyping();
    if (!res.ok) {
      appendMessage("bot", data.reply || "Something went wrong. Please try again.");
    } else {
      appendMessage("bot", data.reply);
    }
  } catch (err) {
    hideTyping();
    appendMessage("bot", "Error connecting to server. Make sure the backend is running.");
  }

  setInputDisabled(false);
  msgInput.focus();
}