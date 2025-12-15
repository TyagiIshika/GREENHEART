const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const newChatBtn = document.getElementById("newChatBtn");
const historyList = document.getElementById("historyList");

let chats = {};
let currentChatId = null;

function createNewChat() {
  currentChatId = Date.now().toString();
  chats[currentChatId] = [];

  renderHistory();
  renderChat();
}

function renderHistory() {
  historyList.innerHTML = "";

  Object.keys(chats).forEach((id) => {
    const div = document.createElement("div");
    div.className = "chat-item" + (id === currentChatId ? " active" : "");
    div.innerText = chats[id][0]?.text || "New conversation";
    div.onclick = () => {
      currentChatId = id;
      renderHistory();
      renderChat();
    };
    historyList.appendChild(div);
  });
}

function renderChat() {
  chatBox.innerHTML = "";
  chats[currentChatId].forEach((msg) => {
    const div = document.createElement("div");
    div.className = `message ${msg.role}`;
    div.innerText = msg.text;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

function addMessage(text, role) {
  chats[currentChatId].push({ text, role });
  renderChat();
}

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  addMessage(" GreenHeart is listening…", "bot");

  try {
    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();

    chats[currentChatId].pop(); 
    addMessage(data.reply, "bot");
    renderHistory();
  } catch {
    chats[currentChatId].pop();
    addMessage(" I’m here with you.", "bot");
  }
}


sendBtn.onclick = sendMessage;
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});
newChatBtn.onclick = createNewChat;


createNewChat();
