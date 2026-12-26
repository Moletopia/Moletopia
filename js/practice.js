const xpReady = import("./xp.js").catch(error => {
    console.warn("XP unavailable:", error);
});
// Load the shared progress system on every lesson.
const lessonProgressReady = import("../js/progress.js").catch(error => {
    console.warn("Progress unavailable:", error);
});

let currentQuestion = 0;
let selectedAnswer = null;
let answeredCorrectly = false;
let sessionXP = 0;

const answerButtons = document.querySelectorAll(".answer-option");
const checkButton = document.getElementById("check-answer");

answerButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        if (answeredCorrectly) return;

        answerButtons.forEach(option => {
            option.classList.remove("selected", "incorrect");
        });

        button.classList.add("selected");

        selectedAnswer = index;

        checkButton.disabled = false;

        document.getElementById("feedback").textContent = "";
document.getElementById("feedback").className = "";
    });

});

if (checkButton) {

    checkButton.addEventListener("click", () => {

        if (answeredCorrectly) {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }

    return;
}

if (selectedAnswer === null) return;

        const question = questions[currentQuestion];
        const feedback = document.getElementById("feedback");

        if (selectedAnswer === question.correct) {

            answeredCorrectly = true;
            sessionXP += 10;
xpReady.then(xp => xp?.addXP(10));
            answerButtons[selectedAnswer].classList.remove("selected");
            answerButtons[selectedAnswer].classList.add("correct");

            feedback.className = "feedback-correct";

            feedback.innerHTML = `
                <h4>Amazing work! +10 XP</h4>
                <p>${question.explanation}</p>
            `;

            checkButton.textContent = "Continue";

        } else {

            answerButtons[selectedAnswer].classList.remove("selected");
            answerButtons[selectedAnswer].classList.add("incorrect");

            feedback.className = "feedback-incorrect";

            feedback.innerHTML = `
                <h4>Not quite! Try again.</h4>
                <p>${question.hint}</p>
            `;

            selectedAnswer = null;
            checkButton.disabled = true;

        }

    });

}

function loadQuestion() {

    const question = questions[currentQuestion];

    selectedAnswer = null;
    answeredCorrectly = false;

    document.getElementById("question-text").textContent =
        question.question;

    document.getElementById("question-hint").textContent =
        question.hint;

    answerButtons.forEach((button, index) => {

        button.lastElementChild.textContent =
            question.answers[index];

        button.classList.remove(
            "selected", "correct", "incorrect"
        );

    });

    document.getElementById("question-counter").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-percent").textContent =
        `${progress}%`;

    document.getElementById("quiz-progress-fill").style.width =
        `${progress}%`;

    const feedback = document.getElementById("feedback");

    feedback.innerHTML = "";
    feedback.className = "";

    checkButton.textContent = "Check answer";
    checkButton.disabled = true;

}

function finishQuiz() {

    lessonProgressReady.then(() => {
        window.MoletopiaProgress?.completeLesson();
    });

    document.querySelector(".practice").innerHTML = `

        <div class="quiz-complete">

            <img src="../assets/milli.svg" alt="Milli">

            <h2>Practice complete!</h2>

            <p>Small mole, big discoveries!</p>

            <div class="quiz-results">

                <div class="xp-result">
                    <p>XP EARNED</p>
                    <h2>+${sessionXP} XP</h2>
                </div>

                <div class="questions-result">
                    <p>COMPLETED</p>
                    <h2>${questions.length}/${questions.length}</h2>
                </div>

            </div>

            <button onclick="location.reload()"
                class="practice-again">
                Practice again
            </button>

<a href="${document.body.dataset.worldLink || '../worlds/atomic.html'}"
    class="return-world">

    Return to ${document.body.dataset.worldName || 'Atomic Island'}

</a>

        </div>

    `;

}

if (checkButton) {
    loadQuestion();
}