const questions = [
    {
        q: "2 + 2 = ?",
        options: ["2", "3", "4", "5"],
        answer: 2
    },
    {
        q: "Capital of India?",
        options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
        answer: 1
    },
    {
        q: "HTML is used for?",
        options: ["Logic", "Structure", "Styling", "Database"],
        answer: 1
    },
    {
        q: "CSS is used for?",
        options: ["Structure", "Logic", "Styling", "Storage"],
        answer: 2
    },
    {
        q: "JS is used for?",
        options: ["Styling", "Structure", "Interactivity", "Design"],
        answer: 2
    }
];

let index = 0;
let score = 0;
let selected = -1;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");

nextBtn.style.display = "none";

startBtn.onclick = startQuiz;
nextBtn.onclick = nextQuestion;

function startQuiz() {
    startBtn.style.display = "none";
    nextBtn.style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    selected = -1;
    optionsEl.innerHTML = "";
    questionEl.innerText = questions[index].q;

    questions[index].options.forEach((opt, i) => {
        const div = document.createElement("div");
        div.className = "option";
        div.innerText = opt;
        div.onclick = () => selectOption(div, i);
        optionsEl.appendChild(div);
    });
}

function selectOption(el, i) {
    document.querySelectorAll(".option").forEach(o =>
        o.classList.remove("selected")
    );
    el.classList.add("selected");
    selected = i;
}

function nextQuestion() {
    if (selected === questions[index].answer) {
        score++;
    }

    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        questionEl.innerText = "Quiz Completed 🎉";
        optionsEl.innerHTML = "Your Score: " + score + " / " + questions.length;
        nextBtn.style.display = "none";
    }
}
function shuffleQuestions(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
function startQuiz() {
    shuffleQuestions(questions);   // 👈 ADD THIS LINE
    index = 0;
    score = 0;

    startBtn.style.display = "none";
    nextBtn.style.display = "block";

    loadQuestion();
}
