// EXPLORE AND PRACTICE TABS
const xpReady = import("./xp.js").catch(error => {
    console.warn("XP unavailable:", error);
});
const exploreTab = document.getElementById("explore-tab");
const practiceTab = document.getElementById("practice-tab");

const explorePanel = document.getElementById("explore-panel");
const practicePanel = document.getElementById("practice-panel");

function switchPeriodicTab(mode) {

    const isExplore = mode === "explore";

    explorePanel.hidden = !isExplore;
    practicePanel.hidden = isExplore;

    exploreTab.classList.toggle("active", isExplore);
    practiceTab.classList.toggle("active", !isExplore);

}

exploreTab.addEventListener("click", () => {
    switchPeriodicTab("explore");
});

practiceTab.addEventListener("click", () => {
    switchPeriodicTab("practice");
});

// ELEMENT FAMILY SELECTION

const practiceFamily =
    document.getElementById("practice-family");

const rangeOptions =
    document.querySelectorAll(
        'input[name="element-range"]'
    );


// Populate the dropdown using our element database

Object.entries(elementFamilies).forEach(([key, family]) => {

    const option = document.createElement("option");

    option.value = key;
    option.textContent = family.name;

    practiceFamily.appendChild(option);

});


// Show the dropdown only when family mode is selected

rangeOptions.forEach(option => {

    option.addEventListener("change", () => {

        practiceFamily.hidden =
            option.value !== "family";

    });

});

// ELEMENT PRACTICE GAME

const practiceSetup =
    document.getElementById("element-practice-setup");

const practiceGame =
    document.getElementById("element-practice-game");

const practiceResults =
    document.getElementById("element-practice-results");

const startPracticeButton =
    document.getElementById("start-element-practice");

let elementQuestions = [];
let elementQuestionIndex = 0;
let elementSessionXP = 0;
let elementFirstTryCorrect = 0;
let elementMissedQuestions = [];
let elementAnswered = false;
let elementHadMistake = false;


// COMMON AP CHEMISTRY ELEMENTS

const commonAPElements = [
    "H", "He", "Li", "Be", "B", "C",
    "N", "O", "F", "Ne", "Na", "Mg",
    "Al", "Si", "P", "S", "Cl", "Ar",
    "K", "Ca", "Cr", "Mn", "Fe", "Co",
    "Ni", "Cu", "Zn", "Br", "Ag", "I",
    "Ba", "Pt", "Au", "Hg", "Pb", "Sn",
    "Sr"
];


// RANDOMIZE AN ARRAY

function shuffleElements(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


// READ SELECTED SETTINGS

function getPracticeSetting(name) {

    return document.querySelector(
        `input[name="${name}"]:checked`
    ).value;

}


// CHOOSE THE ELEMENT POOL

function getElementPool() {

    const range = getPracticeSetting("element-range");

    if (range === "first20") {

        return elements.filter(
            element => element.atomicNumber <= 20
        );

    }

    if (range === "common") {

        return elements.filter(
            element => commonAPElements.includes(element.symbol)
        );

    }

    if (range === "family") {

        return elements.filter(
            element => element.category === practiceFamily.value
        );

    }

    return elements;

}


// GENERATE AN INDIVIDUAL QUESTION

function generateElementQuestion(element, type, pool) {

    if (type === "mixed") {

        type = shuffleElements([
            "symbol-name",
            "name-symbol",
            "number-name"
        ])[0];

    }

    let prompt;
    let display;
    let answerProperty;

    if (type === "symbol-name") {

        prompt = "What element has this symbol?";
        display = element.symbol;
        answerProperty = "name";

    } else if (type === "name-symbol") {

        prompt = "What is the symbol for this element?";
        display = element.name;
        answerProperty = "symbol";

    } else {

        prompt = "Which element has this atomic number?";
        display = element.atomicNumber;
        answerProperty = "name";

    }

    const distractors = shuffleElements(
        pool.filter(item => item.symbol !== element.symbol)
    ).slice(0, 3);

    const choices = shuffleElements([
        element,
        ...distractors
    ]).map(item => item[answerProperty]);

    return {

        prompt: prompt,
        display: display,
        choices: choices,
        correct: element[answerProperty],

        explanation:
            `${element.name} (${element.symbol}) has
             atomic number ${element.atomicNumber}.`

    };

}


// START A NEW PRACTICE SESSION

function startElementPractice() {

    const pool = getElementPool();

    const type = getPracticeSetting(
        "element-question-type"
    );

    const count = Number(
        getPracticeSetting("element-question-count")
    );

    elementQuestions = [];

    while (elementQuestions.length < count) {

        const round = shuffleElements(pool);

        for (const element of round) {

            if (elementQuestions.length >= count) break;

            elementQuestions.push(
                generateElementQuestion(element, type, pool)
            );

        }

    }

    elementQuestionIndex = 0;
    elementSessionXP = 0;
    elementFirstTryCorrect = 0;
    elementMissedQuestions = [];

    practiceSetup.hidden = true;
    practiceResults.hidden = true;
    practiceGame.hidden = false;

    showElementQuestion();

}

startPracticeButton.addEventListener(
    "click",
    startElementPractice
);

// DISPLAY THE CURRENT QUESTION

function showElementQuestion() {

    elementAnswered = false;
    elementHadMistake = false;

    const question =
        elementQuestions[elementQuestionIndex];

    const progress = Math.round(
        (elementQuestionIndex + 1)
        / elementQuestions.length * 100
    );

    practiceGame.innerHTML = `

        <div class="element-game-header">

            <strong>
                Question ${elementQuestionIndex + 1}
                of ${elementQuestions.length}
            </strong>

            <span id="element-game-xp" class="xp-reward">
    ✦ ${elementSessionXP} XP
</span>

        </div>

        <div class="element-game-progress">

            <div style="width: ${progress}%"></div>

        </div>

        <div class="element-question">

            <h2>${question.prompt}</h2>

            <div class="element-question-display">
                ${question.display}
            </div>

        </div>

        <div class="element-answer-options">

            ${question.choices.map((choice, index) => `

                <button class="element-answer-option">

                    <span class="element-answer-letter">
                        ${"ABCD"[index]}
                    </span>

                    <span>${choice}</span>

                </button>

            `).join("")}

        </div>

        <div id="element-game-feedback"
             aria-live="polite">
        </div>

        <button id="next-element-question"
                class="element-practice-button"
                hidden>

            ${elementQuestionIndex === elementQuestions.length - 1
                ? "See Results →"
                : "Continue →"}

        </button>

        <button id="exit-element-practice"
                class="element-secondary-button">

            Exit Practice

        </button>

    `;

    document.querySelectorAll(
        ".element-answer-option"
    ).forEach((button, index) => {

        button.addEventListener("click", () => {

            checkElementAnswer(
                question.choices[index],
                button
            );

        });

    });

    document.getElementById(
        "next-element-question"
    ).addEventListener("click", nextElementQuestion);

    document.getElementById(
        "exit-element-practice"
    ).addEventListener("click", resetElementPractice);

}

// CHECK THE SELECTED ANSWER

function checkElementAnswer(answer, button) {

    if (elementAnswered) return;

    const question =
        elementQuestions[elementQuestionIndex];

    const feedback =
        document.getElementById("element-game-feedback");

    if (answer === question.correct) {

        elementAnswered = true;
        elementSessionXP += 10;
xpReady.then(xp => xp?.addXP(10));
        if (!elementHadMistake) {

            elementFirstTryCorrect++;

        }

        button.classList.add("element-correct");

        feedback.className = "element-feedback-correct";

        feedback.innerHTML = `
            <strong>Correct! +10 XP</strong>
            <p>${question.explanation}</p>
        `;

        document.getElementById(
            "element-game-xp"
        ).textContent = `✦ ${elementSessionXP} XP`;

        document.querySelectorAll(
            ".element-answer-option"
        ).forEach(option => {

            option.disabled = true;

        });

        document.getElementById(
            "next-element-question"
        ).hidden = false;

    } else {

        if (!elementHadMistake) {

            elementMissedQuestions.push(question);

        }

        elementHadMistake = true;

        button.classList.add("element-incorrect");
        button.disabled = true;

        feedback.className = "element-feedback-incorrect";

        feedback.innerHTML = `
            <strong>Not quite!</strong>
            <p>Try again. No XP lost.</p>
        `;

    }

}


// MOVE TO THE NEXT QUESTION

function nextElementQuestion() {

    if (!elementAnswered) return;

    elementQuestionIndex++;

    if (elementQuestionIndex >= elementQuestions.length) {

        showElementResults();

    } else {

        showElementQuestion();

    }

}


// RETURN TO PRACTICE SETTINGS

function resetElementPractice() {

    practiceGame.hidden = true;
    practiceResults.hidden = true;
    practiceSetup.hidden = false;

}

// DISPLAY SESSION RESULTS

function showElementResults() {

    practiceGame.hidden = true;
    practiceResults.hidden = false;

    const accuracy = Math.round(
        elementFirstTryCorrect
        / elementQuestions.length * 100
    );

    practiceResults.innerHTML = `

        <div class="element-results-heading">

            <img src="assets/milli.svg"
                 alt="Moletopia mascot">

            <h2>Practice Complete!</h2>

            <p>Small mole, big discoveries!</p>

        </div>

        <div class="element-results-stats">

            <div class="element-result-stat">

                <span>XP Earned</span>

                <strong>+${elementSessionXP}</strong>

            </div>

            <div class="element-result-stat">

                <span>First-try accuracy</span>

                <strong>${accuracy}%</strong>

            </div>

            <div class="element-result-stat">

                <span>Completed</span>

                <strong>
                    ${elementQuestions.length}/${elementQuestions.length}
                </strong>

            </div>

        </div>

        ${elementMissedQuestions.length > 0 ? `

            <div class="element-review">

                <h3>Elements to Review</h3>

                ${elementMissedQuestions.map(question => `

                    <div class="element-review-item">

                        <strong>${question.display}</strong>

                        <p>${question.explanation}</p>

                    </div>

                `).join("")}

            </div>

        ` : `

            <div class="element-perfect-score">

                Amazing! You answered every question
                correctly on your first try.

            </div>

        `}

        <button id="repeat-element-practice"
                class="element-practice-button">

            Practice Again →

        </button>

        <button id="return-element-settings"
                class="element-secondary-button">

            Change Settings

        </button>

    `;

    document.getElementById(
        "repeat-element-practice"
    ).addEventListener("click", startElementPractice);

    document.getElementById(
        "return-element-settings"
    ).addEventListener("click", resetElementPractice);

}
