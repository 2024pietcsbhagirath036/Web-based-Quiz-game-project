document.addEventListener("DOMContentLoaded", () => {
  const chatMessages = document.getElementById("chatMessages");
  const userInput = document.getElementById("userInput");
  const sendBtn = document.getElementById("sendBtn");

  // Send message function
  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;
    appendMessage(text, "user-msg");
    userInput.value = "";
    setTimeout(() => botReply(text), 500);
  }

  function appendMessage(msg, cls) {
    const div = document.createElement("div");
    div.classList.add(cls);
    div.textContent = msg;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function botReply(userText) {
    const txt = userText.toLowerCase();
    let reply = "🤔 I’m not sure about that. Try asking something related to Quiz Game!";

    if (txt.includes("hello") || txt.includes("hi")) {
      reply = "👋 Hello! How can I help you today?";
    } else if (txt.includes("how") && txt.includes("play")) {
      reply = "🎮 Just login or register, select a category, and start the quiz!";
    } else if (txt.includes("register")) {
      reply = "📝 You can register on the Register page with your name, email, and password.";
    } else if (txt.includes("question")) {
      reply = "📚 Each quiz has 5 random questions from 20 available per category.";
    } else if (txt.includes("score")) {
      reply = "🏆 Your score is automatically saved in the leaderboard after each quiz.";
    } else if (txt.includes("creator") || txt.includes("who made")) {
      reply = "💡 This Quiz Game is created by Bhagirath Sharma & Ankit Yadav!";
    } else if (txt.includes("bye")) {
      reply = "👋 Goodbye! Keep learning and having fun with quizzes!";
    }

    appendMessage(reply, "bot-msg");
  }
});
