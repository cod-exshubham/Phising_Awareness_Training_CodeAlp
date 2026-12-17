// =====================================
// CYBER SHIELD JAVASCRIPT
// =====================================


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


// =====================================
// QUIZ QUESTIONS
// =====================================

const questions = [

    {
        question: "What is phishing?",

        answers: [
            "A computer programming language",
            "A cyberattack used to steal sensitive information",
            "A type of computer hardware",
            "An internet browser"
        ],

        correct: 1
    },

    {
        question: "What should you do if you receive a suspicious email?",

        answers: [
            "Click the link immediately",
            "Share it with friends",
            "Verify the sender before taking action",
            "Reply with your password"
        ],

        correct: 2
    },

    {
        question: "What does OTP stand for?",

        answers: [
            "One Time Password",
            "Online Transfer Protocol",
            "Open Text Program",
            "One Transfer Process"
        ],

        correct: 0
    },

    {
        question: "What is Smishing?",

        answers: [
            "Phishing through SMS messages",
            "Phishing through phone calls",
            "A computer virus",
            "A strong password"
        ],

        correct: 0
    },

    {
        question: "Which is a warning sign of phishing?",

        answers: [
            "Official verified communication",
            "Unexpected urgent requests for information",
            "A normal software update",
            "A known contact"
        ],

        correct: 1
    },

    {
        question: "What should you do if someone asks for your OTP?",

        answers: [
            "Share it",
            "Send it through email",
            "Never share it",
            "Post it online"
        ],

        correct: 2
    },

    {
        question: "What is Two-Factor Authentication?",

        answers: [
            "Using two computers",
            "An additional layer of account security",
            "Sharing two passwords",
            "Installing two browsers"
        ],

        correct: 1
    },

    {
        question: "What is Vishing?",

        answers: [
            "Phishing through voice calls",
            "Phishing through websites",
            "Phishing through emails",
            "A computer game"
        ],

        correct: 0
    },

    {
        question: "What should you do after entering your password on a fake website?",

        answers: [
            "Ignore it",
            "Change your password through the official website",
            "Share your password again",
            "Delete your browser"
        ],

        correct: 1
    },

    {
        question: "What is the safest way to visit your bank's website?",

        answers: [
            "Click any link received through SMS",
            "Use a link from an unknown email",
            "Type the official website address yourself",
            "Use any website with a bank logo"
        ],

        correct: 2
    }

];


// =====================================
// QUIZ VARIABLES
// =====================================

let currentQuestion = 0;

let score = 0;

let answered = false;


const questionElement = document.getElementById("question");

const answersElement = document.getElementById("answers");

const nextBtn = document.getElementById("nextBtn");

const feedback = document.getElementById("feedback");

const questionNumber = document.getElementById("questionNumber");

const scoreDisplay = document.getElementById("scoreDisplay");

const progress = document.getElementById("progress");

const quizResult = document.getElementById("quizResult");


// =====================================
// DISPLAY QUESTION
// =====================================

function showQuestion() {

    answered = false;

    feedback.textContent = "";

    nextBtn.disabled = true;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersElement.innerHTML = "";


    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.classList.add("answer-btn");

        button.addEventListener("click", function () {

            checkAnswer(index, button);

        });

        answersElement.appendChild(button);

    });

}


// =====================================
// CHECK ANSWER
// =====================================

function checkAnswer(selected, selectedButton) {

    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].correct;

    const buttons = answersElement.querySelectorAll("button");


    if (selected === correct) {

        score++;

        feedback.textContent = "Correct Answer! Well Done!";

        feedback.style.color = "#00ff99";

    } else {

        feedback.textContent =
            "Incorrect! The correct answer is highlighted.";

        feedback.style.color = "#ff6262";

    }


    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correct) {

            button.classList.add("correct");

        }

        if (index === selected && selected !== correct) {

            button.classList.add("wrong");

        }

    });


    scoreDisplay.textContent = `Score: ${score}`;

    nextBtn.disabled = false;

}


// =====================================
// NEXT QUESTION
// =====================================

nextBtn.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// =====================================
// SHOW FINAL RESULT
// =====================================

function showResult() {

    questionElement.textContent = "Quiz Completed!";

    answersElement.innerHTML = "";

    feedback.textContent = "";

    nextBtn.style.display = "none";

    questionNumber.textContent = "Completed";

    scoreDisplay.textContent = `Score: ${score}`;

    let message = "";

    if (score >= 8) {

        message = "Excellent! You are a Cyber Safety Champion!";

    } else if (score >= 5) {

        message = "Good Job! Keep learning about cybersecurity.";

    } else {

        message = "Keep Practicing! Improve your cyber awareness.";

    }


    quizResult.innerHTML = `
        <h2>Your Score: ${score}/${questions.length}</h2>
        <p>${message}</p>
        <button class="btn" onclick="restartQuiz()">
            Try Again
        </button>
    `;

}


// =====================================
// RESTART QUIZ
// =====================================

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    nextBtn.style.display = "inline-block";

    quizResult.innerHTML = "";

    showQuestion();

}


// START QUIZ

showQuestion();

console.log("Cyber Shield Loaded Successfully!");