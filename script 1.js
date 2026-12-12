 
/* =====================================
   PEACEPOINT - SDG 16 JAVASCRIPT
   ===================================== */
 
// QUIZ QUESTIONS
 
const questions = [
    {
        question: "What is SDG 16 about?",
        options: [
            "Climate Action",
            "Peace, Justice and Strong Institutions",
            "Quality Education",
            "Clean Water"
        ],
        answer: 1
    },
 
    {
        question: "What does justice mean?",
        options: [
            "Treating people unfairly",
            "Ignoring rules",
            "Treating everyone fairly",
            "Discrimination"
        ],
        answer: 2
    },
 
    {
        question: "Which of these promotes peace?",
        options: [
            "Violence",
            "Discrimination",
            "Respect and cooperation",
            "Corruption"
        ],
        answer: 2
    },
 
    {
        question: "What is corruption?",
        options: [
            "Honest behaviour",
            "Misuse of power for personal benefit",
            "Helping others",
            "Following rules"
        ],
        answer: 1
    },
 
    {
        question: "How can students support SDG 16?",
        options: [
            "Spread hatred",
            "Ignore equality",
            "Promote awareness and respect",
            "Break rules"
        ],
        answer: 2
    }
];
 
 
// QUIZ VARIABLES
 
let currentQuestion = 0;
let score = 0;
let quizStarted = false;
 
 
// START QUIZ FUNCTION
 
function startQuiz() {
 
    currentQuestion = 0;
    score = 0;
    quizStarted = true;
 
    showQuestion();
}
 
 
// DISPLAY QUESTION
 
function showQuestion() {
 
    const quizSection = document.getElementById("quiz");
 
    const question = questions[currentQuestion];
 
    quizSection.innerHTML = `
        <h2>SDG 16 Knowledge Quiz</h2>
 
        <p>
            Question ${currentQuestion + 1}
            of ${questions.length}
        </p>
 
        <h3>${question.question}</h3>
 
        <div id="options"></div>
 
        <p id="feedback"></p>
 
        <button class="btn" id="nextButton"
        onclick="nextQuestion()" disabled>
            Next Question
        </button>
    `;
 
    const optionsDiv = document.getElementById("options");
 
    question.options.forEach((option, index) => {
 
        const button = document.createElement("button");
 
        button.textContent = option;
 
        button.style.display = "block";
        button.style.width = "100%";
        button.style.maxWidth = "550px";
        button.style.margin = "12px auto";
        button.style.padding = "14px";
        button.style.border = "1px solid #d9363e";
        button.style.borderRadius = "6px";
        button.style.backgroundColor = "white";
        button.style.cursor = "pointer";
        button.style.fontSize = "15px";
 
        button.onclick = function() {
            checkAnswer(index, button);
        };
 
        optionsDiv.appendChild(button);
    });
}
 
 
// CHECK ANSWER FUNCTION
 
function checkAnswer(selected, selectedButton) {
 
    const correctAnswer = questions[currentQuestion].answer;
 
    const buttons = document.querySelectorAll("#options button");
 
    buttons.forEach(button => {
        button.disabled = true;
    });
 
    if (selected === correctAnswer) {
 
        score++;
 
        selectedButton.style.backgroundColor = "#c8f7d2";
        selectedButton.style.borderColor = "green";
 
        document.getElementById("feedback").textContent =
            "Correct! Well done.";
 
    } else {
 
        selectedButton.style.backgroundColor = "#ffd5d5";
        selectedButton.style.borderColor = "red";
 
        buttons[correctAnswer].style.backgroundColor = "#c8f7d2";
 
        document.getElementById("feedback").textContent =
            "Incorrect! The correct answer is: " +
            questions[currentQuestion].options[correctAnswer];
    }
 
    document.getElementById("nextButton").disabled = false;
}
 
 
// NEXT QUESTION FUNCTION
 
function nextQuestion() {
 
    currentQuestion++;
 
    if (currentQuestion < questions.length) {
 
        showQuestion();
 
    } else {
 
        showResult();
    }
}
 
 
// SHOW FINAL RESULT
 
function showResult() {
 
    const percentage = (score / questions.length) * 100;
 
    let message = "";
 
    if (score === 5) {
        message = "Excellent! You are an SDG 16 champion!";
    } else if (score >= 3) {
        message = "Good job! Keep learning about SDG 16.";
    } else {
        message = "Keep practising and learn more about peace and justice.";
    }
 
    document.getElementById("quiz").innerHTML = `
 
        <h2>Quiz Completed!</h2>
 
        <h3>Your Score: ${score} / ${questions.length}</h3>
 
        <h3>Percentage: ${percentage}%</h3>
 
        <p>${message}</p>
 
        <button class="btn" onclick="startQuiz()">
            Try Again
        </button>
    `;
}
 
 
// CONTACT FORM VALIDATION
 
document.getElementById("contactForm").addEventListener(
    "submit",
    function(event) {
 
        event.preventDefault();
 
        const name = this.querySelector(
            'input[type="text"]'
        ).value.trim();
 
        const email = this.querySelector(
            'input[type="email"]'
        ).value.trim();
 
        const message = this.querySelector(
            "textarea"
        ).value.trim();
 
        const result = document.getElementById("form-message");
 
        // Check empty fields
 
        if (name === "" || email === "" || message === "") {
 
            result.style.color = "red";
            result.textContent =
                "Please fill in all the fields.";
 
            return;
        }
 
        // Validate email
 
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
        if (!emailPattern.test(email)) {
 
            result.style.color = "red";
            result.textContent =
                "Please enter a valid email address.";
 
            return;
        }
 
        // Success message
 
        result.style.color = "green";
 
        result.textContent =
            "Thank you, " + name +
            "! Your message has been checked successfully.";
 
        this.reset();
    }
);
 
console.log("PeacePoint website JavaScript loaded successfully!");
 