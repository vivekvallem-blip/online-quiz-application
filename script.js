const questions = [
    {
        question: "Which language is used to structure web pages?",
        options: ["CSS", "HTML", "Python", "Java"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to websites?",
        options: ["JavaScript", "SQL", "C", "HTML"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "**", "//", "##"],
        answer: "//"
    },
    {
        question: "Which method displays a message in the browser console?",
        options: ["console.log()", "print()", "display()", "write()"],
        answer: "console.log()"
    },
    {
        question: "Which HTML tag is used to insert an image?",
        options: ["<picture>", "<image>", "<src>", "<img>"],
        answer: "<img>"
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: "const"
    },
    {
        question: "Which property changes the background color in CSS?",
        options: [
            "font-color",
            "background-color",
            "text-style",
            "color-background"
        ],
        answer: "background-color"
    }
];

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");

const questionCounter = document.getElementById("questionCounter");
const scoreDisplay = document.getElementById("scoreDisplay");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const progressFill = document.getElementById("progressFill");

const finalScore = document.getElementById("finalScore");
const percentage = document.getElementById("percentage");
const resultMessage = document.getElementById("resultMessage");

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

const POINTS_PER_QUESTION = 10;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;

    welcomeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    selectedAnswer = null;

    const currentQuestion = questions[currentQuestionIndex];

    questionCounter.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionText.textContent = currentQuestion.question;

    progressFill.style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestionIndex === questions.length - 1
            ? "Finish Quiz"
            : "Next Question";

    currentQuestion.options.forEach(option => {
        const optionButton = document.createElement("button");

        optionButton.className = "option";
        optionButton.textContent = option;

        optionButton.addEventListener("click", () => {
            selectAnswer(option, optionButton);
        });

        optionsContainer.appendChild(optionButton);
    });
}

function selectAnswer(answer, selectedButton) {
    selectedAnswer = answer;

    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.classList.remove("selected");
    });

    selectedButton.classList.add("selected");

    nextButton.disabled = false;
}

function nextQuestion() {
    if (selectedAnswer === null) {
        return;
    }

    const correctAnswer = questions[currentQuestionIndex].answer;

    if (selectedAnswer === correctAnswer) {
        score += POINTS_PER_QUESTION;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const totalScore = questions.length * POINTS_PER_QUESTION;
    const resultPercentage = (score / totalScore) * 100;

    finalScore.textContent = `${score} / ${totalScore}`;
    percentage.textContent = `${resultPercentage}%`;

    if (resultPercentage === 100) {
        resultMessage.textContent = "Excellent! Perfect Score!";
    } else if (resultPercentage >= 70) {
        resultMessage.textContent = "Great job! Keep it up!";
    } else if (resultPercentage >= 40) {
        resultMessage.textContent = "Good effort! Keep practicing!";
    } else {
        resultMessage.textContent = "Don't give up! Try again!";
    }
}

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", startQuiz);