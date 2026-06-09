async function sendMessage() {
  const msgInput = document.getElementById("msg");
  const msg = msgInput.value.trim();
  if (!msg) return;

  const chatBox = document.getElementById("chat");
  chatBox.innerHTML += `<div class="chat-message user"><b>You:</b> ${msg}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;

  msgInput.value = "";
  msgInput.disabled = true;

  try {
    const res = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });
    const data = await res.json();
    chatBox.innerHTML += `<div class="chat-message bot"><b>Bot:</b> ${data.reply}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  } catch (err) {
    chatBox.innerHTML += `<div class="chat-message bot"><b>Bot:</b> Error connecting to server</div>`;
  }

  msgInput.disabled = false;
  msgInput.focus();
}