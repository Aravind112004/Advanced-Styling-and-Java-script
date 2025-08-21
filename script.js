let quizData = [];
let currentQuestion = 0;
let score = 0;

// Fetch quiz questions from API
async function fetchQuiz() {
  try {
    let res = await fetch("https://opentdb.com/api.php?amount=5&type=multiple");
    let data = await res.json();
    quizData = data.results;
    loadQuestion();
  } catch (error) {
    document.getElementById("quiz-container").innerHTML = "⚠️ Failed to load quiz!";
  }
}

// Load Question
function loadQuestion() {
  if (currentQuestion < quizData.length) {
    let q = quizData[currentQuestion];

    let questionText = decodeHTML(q.question);
    document.getElementById("question").innerText = questionText;

    // Mix correct + incorrect answers
    let options = [...q.incorrect_answers, q.correct_answer];
    options = shuffleArray(options);

    let optionsHTML = "";
    options.forEach(opt => {
      optionsHTML += `<button onclick="checkAnswer('${opt}', '${q.correct_answer}')">${decodeHTML(opt)}</button>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;
    document.getElementById("result").innerText = "";
  } else {
    document.getElementById("quiz-container").innerHTML =
      `<h3>🎉 You’ve completed the quiz!</h3>
       <p>Your Score: ${score}/${quizData.length}</p>`;
  }
}

// Check Answer
function checkAnswer(selected, correct) {
  if (selected === correct) {
    document.getElementById("result").innerText = "✅ Correct!";
    score++;
  } else {
    document.getElementById("result").innerText = "❌ Wrong! Correct: " + decodeHTML(correct);
  }

  // Move to next question automatically
  setTimeout(() => {
    currentQuestion++;
    loadQuestion();
  }, 1500);
}

// Utility: Shuffle options
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Utility: Decode HTML entities
function decodeHTML(html) {
  var txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// ---------------- JOKE API ----------------
async function getJoke() {
  try {
    let res = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await res.json();
    document.getElementById("joke").innerText =
      data.setup + " - " + data.punchline;
  } catch (error) {
    document.getElementById("joke").innerText = "⚠️ Couldn’t fetch a joke!";
  }
}

// Start quiz when page loads
window.onload = fetchQuiz;
