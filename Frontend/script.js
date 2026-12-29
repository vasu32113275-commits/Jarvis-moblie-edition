const chatBox = document.getElementById("chatBox");
const commandForm = document.getElementById("commandForm");
const commandInput = document.getElementById("commandInput");
const micBtn = document.getElementById("micBtn");
const statusText = document.getElementById("statusText");
const coreOrb = document.getElementById("coreOrb");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.innerHTML = `<span class="label">${sender === "jarvis" ? "JARVIS" : "YOU"}</span>${text}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function speak(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 0.95;
    window.speechSynthesis.speak(utterance);
  }
}

function handleCommand(rawText) {
  const text = rawText.trim();
  if (!text) return;

  addMessage(text, "user");
  const cmd = text.toLowerCase();
  let reply = "Command received. I am still learning that one — try asking for the time, date, or say 'open youtube'.";

  if (cmd.includes("hello") || cmd.includes("hi") || cmd.includes("hey")) {
    reply = "Hello! All systems are running smoothly. How can I help?";
  } else if (cmd.includes("time")) {
    reply = `The current time is ${new Date().toLocaleTimeString()}.`;
  } else if (cmd.includes("date") || cmd.includes("day")) {
    reply = `Today is ${new Date().toDateString()}.`;
  } else if (cmd.includes("open youtube")) {
    reply = "Opening YouTube.";
    window.open("https://www.youtube.com", "_blank");
  } else if (cmd.includes("open google")) {
    reply = "Opening Google.";
    window.open("https://www.google.com", "_blank");
  } else if (cmd.includes("who are you")) {
    reply = "I am J.A.R.V.I.S., your web-based assistant prototype.";
  }

  addMessage(reply, "jarvis");
  speak(reply);
}

commandForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleCommand(commandInput.value);
  commandInput.value = "";
});

// Voice recognition (works in Chrome / Edge)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;

  micBtn.addEventListener("click", () => {
    recognition.start();
    coreOrb.classList.add("listening");
    statusText.textContent = "Listening...";
  });

  recognition.addEventListener("result", (e) => {
    const transcript = e.results[0][0].transcript;
    handleCommand(transcript);
  });

  recognition.addEventListener("end", () => {
    coreOrb.classList.remove("listening");
    statusText.textContent = "System Online — Ready";
  });

  recognition.addEventListener("error", () => {
    coreOrb.classList.remove("listening");
    statusText.textContent = "Mic error — check browser permissions";
  });
} else {
  micBtn.disabled = true;
  micBtn.title = "Voice recognition is not supported in this browser";
}
