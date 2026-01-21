import apiKey from "./apikey.js";
confirm(`Special note: This is not like a high-performed ChatBot like ChatGPT or Copilot, so it can make mistakes.
This is just made using a pre-trained GPT-3 model that can assist students with their studies and other stuffs.
Also the previous conversations can't be saved because it doesn't use any database.`);
const chatWindow = document.getElementById("chat-window");
const userInput = document.getElementById("user-input");

const apiUrl =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
  apiKey;

function appendMessage(message, sender) {
  const messageElement = document.createElement("div");
  messageElement.className = `message ${sender}`;
  messageElement.textContent = message;
  chatWindow.appendChild(messageElement);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function sendMessage() {
  const userMessage = userInput.value.trim();
  if (!userMessage) return;

  appendMessage(userMessage, "user");
  userInput.value = "";

  try {
    const response = await axios({
        url: apiUrl,
        method: "POST",
        data: {
            "contents": [{
                "parts": [{"text": userMessage}]
            }]
        }
    });
    console.log(response);
    appendMessage(response['data']['candidates'][0]['content']['parts'][0]['text'], "bot");
  } catch (error) {
    console.error("Error making POST request:", error);
    appendMessage("Something went wrong. Please try again.", "bot");
  }
}

document.getElementById("send").addEventListener("click", sendMessage);