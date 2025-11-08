document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("quiz_current_user") || "null");
  const category = localStorage.getItem("selected_category");
  const logoutLink = document.getElementById("logoutLink");

  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  if (!category) {
    alert("Please select a category first!");
    window.location.href = "category.html";
    return;
  }

  document.getElementById("categoryTitle").textContent = `Category: ${category.toUpperCase()}`;

  const questionBox = document.getElementById("questionBox");
  const optionsBox = document.getElementById("optionsBox");
  const nextBtn = document.getElementById("nextBtn");
  const resultBox = document.getElementById("resultBox");
  const scoreText = document.getElementById("scoreText");
  const progress = document.getElementById("progress");
  const timerDisplay = document.getElementById("timer");

  const allQuestions = quizData[category];

  // ✅ Pick 5 unique random questions each time
  const selectedQuestions = [];
  const usedIndexes = new Set();
  while (selectedQuestions.length < 5) {
    const randomIndex = Math.floor(Math.random() * allQuestions.length);
    if (!usedIndexes.has(randomIndex)) {
      usedIndexes.add(randomIndex);
      selectedQuestions.push(allQuestions[randomIndex]);
    }
  }

  let current = 0;
  let score = 0;
  let timer;
  let timeLeft = 15;

  function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    timerDisplay.textContent = timeLeft;
    timer = setInterval(() => {
      timeLeft--;
      timerDisplay.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        showCorrectAnswer();
        nextBtn.disabled = false;
      }
    }, 1000);
  }

  function loadQuestion() {
    clearInterval(timer);
    const q = selectedQuestions[current];
    questionBox.textContent = `Q${current + 1}. ${q.question}`;
    optionsBox.innerHTML = "";
    nextBtn.disabled = true;

    q.options.forEach(opt => {
      const btn = document.createElement("div");
      btn.textContent = opt;
      btn.classList.add("option");
      btn.addEventListener("click", () => handleAnswer(btn, q.answer));
      optionsBox.appendChild(btn);
    });

    progress.textContent = `Question ${current + 1} of ${selectedQuestions.length}`;
    startTimer();
  }

  function handleAnswer(selectedBtn, correctAnswer) {
    clearInterval(timer);
    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach(btn => btn.style.pointerEvents = "none"); // disable all

    if (selectedBtn.textContent === correctAnswer) {
      selectedBtn.classList.add("correct"); // green
      score++;
    } else {
      selectedBtn.classList.add("wrong"); // red
      // highlight correct option
      allOptions.forEach(btn => {
        if (btn.textContent === correctAnswer) btn.classList.add("correct");
      });
    }

    nextBtn.disabled = false;
  }

  function showCorrectAnswer() {
    const q = selectedQuestions[current];
    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach(btn => {
      btn.style.pointerEvents = "none";
      if (btn.textContent === q.answer) btn.classList.add("correct");
    });
  }

  nextBtn.addEventListener("click", () => {
    current++;
    if (current < selectedQuestions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  });

  // ✅ Final improved Result Section with Chart (No Extra Gap)
  function showResult() {
    clearInterval(timer);
    document.getElementById("quizBox").classList.add("hidden");
    resultBox.classList.remove("hidden");

    const total = selectedQuestions.length;
    const wrong = total - score;
    const percent = Math.round((score / total) * 100);

    scoreText.textContent = `You scored ${score} out of ${total} (${percent}%)`;

    // ✅ Save to leaderboard
    let leaderboard = JSON.parse(localStorage.getItem("quiz_leaderboard") || "[]");
    leaderboard.push({ name: user.name, email: user.email, score });
    localStorage.setItem("quiz_leaderboard", JSON.stringify(leaderboard));

    // ✅ Create Chart (tight & clean)
    const chartContainer = document.createElement("div");
    chartContainer.classList.add("result-chart");
    chartContainer.innerHTML = `
      <canvas id="scoreChart" 
        style="max-width:350px; margin: 15px auto 10px; display:block;">
      </canvas>
    `;
    // 👇 insert chart immediately below score text (tight layout)
    scoreText.insertAdjacentElement("afterend", chartContainer);

    // ✅ Render Doughnut Chart
    const ctx = document.getElementById("scoreChart").getContext("2d");
    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Correct", "Wrong"],
        datasets: [
          {
            data: [score, wrong],
            backgroundColor: ["#3dbf40", "#e74c3c"],
            borderWidth: 0,
          },
        ],
      },
      options: {
        cutout: "70%",
        plugins: {
          legend: { position: "bottom" },
          tooltip: { enabled: true },
        },
      },
    });
  }

  // ✅ Navigation buttons
  document.getElementById("goHome").addEventListener("click", () => {
    window.location.href = "index.html";
  });

  document.getElementById("seeLeaderboard").addEventListener("click", () => {
    window.location.href = "leaderboard.html";
  });

  logoutLink.addEventListener("click", () => {
    localStorage.removeItem("quiz_current_user");
    alert("You have been logged out.");
    window.location.href = "index.html";
  });

  loadQuestion();
});
