import("./analytics.js").catch(console.warn);
(() => {

    const content = document.getElementById("exam-content");

    const storageKey = "moletopia.practiceExams.v1";

    const letters = ["A", "B", "C", "D"];

    function readStorage() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(storageKey)
            );

            return {
                best: saved?.best || {},
                drafts: saved?.drafts || {}
            };

        } catch {

            return {
                best: {},
                drafts: {}
            };

        }

    }

    const state = readStorage();

    function saveStorage() {

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(state)
            );

            return true;

        } catch {

            return false;

        }

    }

    /* Safely display question text */

    function escapeHTML(value) {

        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#39;");

    }

    function totalPoints(exam) {

        return exam.questions.length +
            exam.frqs.reduce((sum, frq) => {
                return sum + frq.rubric.length;
            }, 0);

    }


    /* DISPLAY PRACTICE EXAM HUB */

    function showHub() {

        content.innerHTML = `

            <h2>Choose Your Unit</h2>

            <div class="exam-unit-grid">

                ${Object.entries(practiceExamBank)
                    .map(([unit, exam]) => {

                        const score = state.best[unit];

                        const best = Number.isFinite(score)
                            ? Math.round(
                                score / totalPoints(exam) * 100
                              ) + "%"
                            : "—";

                        const hasDraft =
                            Boolean(state.drafts[unit]);

                        return `

                            <div class="exam-unit-card">

                                <span class="exam-unit-label">
                                    UNIT ${unit}
                                </span>

                                <h2>${escapeHTML(exam.name)}</h2>

                                <p class="exam-unit-details">

                                    ${exam.questions.length}
                                    Multiple Choice

                                    ·

                                    ${exam.frqs.length}
                                    Free Response

                                    ·

                                ${Number(unit) === 6 ? 65 : 30} min suggested

                                </p>

                                <div class="exam-best-score">
                                    Best Score: <strong>${best}</strong>
                                </div>

                                <a class="exam-start"
                                    href="practice-exams.html?unit=${unit}">

                                    ${hasDraft
                                        ? "Resume Test"
                                        : "Start Test"} →

                                </a>

                            </div>

                        `;

                    }).join("")}

            </div>

            <div class="exam-coming-soon">

                <h3>Units 7–9</h3>

                <p>More practice exams coming soon!</p>

            </div>

            <p class="exam-note">
                Original Moletopia practice questions.
                These are not official College Board exams.
                Best scores include self-scored FRQ points.
            </p>

        `;

    }


    /* DISPLAY SELECTED TEST */

    function showExam(unit) {

        const exam = practiceExamBank[unit];

        const draft = state.drafts[unit] || {};

        let submitted = false;

        let mcqScore = 0;

        content.innerHTML = `

            <a href="practice-exams.html"
                class="exam-secondary">

                ← All Practice Exams

            </a>

            <section class="exam-intro-card">

                <p>UNIT ${unit}</p>

                <h2>${escapeHTML(exam.name)}</h2>

                <div class="exam-info-grid">

                    <div>
                        <h3>${exam.questions.length}</h3>
                        <p>Multiple Choice</p>
                    </div>

                    <div>
                        <h3>${exam.frqs.length}</h3>
                        <p>Free Response</p>
                    </div>

                    <div>
<h3>${Number(unit) === 6 ? 65 : 30} min</h3>
                        <p>Suggested Time</p>
                    </div>

                </div>

                <p>
                    Complete the questions before viewing
                    answers and scoring rubrics.
                </p>

            </section>

            <form id="exam-form">

                <h2>Section I — Multiple Choice</h2>

                <div class="exam-progress">

                    <p id="exam-progress-text"></p>

                    <div class="exam-progress-track">
                        <div id="exam-progress-fill"></div>
                    </div>

                </div>

                ${exam.questions.map((question, index) => `

                    <section class="exam-question"
                        id="exam-question-${index}">

                        <span class="exam-question-number">
                            QUESTION ${index + 1}
                        </span>

                        <h3>${escapeHTML(question.question)}</h3>

                        ${question.options.map((option, number) => `

                            <label class="exam-option">

                                <input type="radio"

                                    name="question-${index}"

                                    value="${number}"

                                    required>

                                <span>
                                    <strong>${letters[number]}.</strong>
                                    ${escapeHTML(option)}
                                </span>

                            </label>

                        `).join("")}

                        <div id="exam-feedback-${index}"></div>

                    </section>

                `).join("")}

                <h2 id="exam-frq">Section II — Free Response</h2>

                <p>
                    Show your calculations and explain your reasoning.
                    Scoring rubrics appear after submission.
                </p>

                ${exam.frqs.map((frq, index) => `

                    <section class="exam-question">

                        <span class="exam-question-number">
                            FRQ ${index + 1}
                        </span>

                        <h3>${escapeHTML(frq.title)}</h3>

                        <p class="exam-frq-prompt">
                            ${escapeHTML(frq.prompt)}
                        </p>

                        <textarea class="exam-response"

                            name="frq-${index}"

                            aria-label="Free response ${index + 1}"

                            placeholder="Write your answer here...">

                        </textarea>

                        <div id="exam-rubric-${index}"></div>

                    </section>

                `).join("")}

                <button type="submit"
                    class="exam-primary"
                    id="submit-exam">

                    Submit Practice Test

                </button>

            </form>

            <div id="exam-result-container"></div>

        `;

        const form = document.getElementById("exam-form");


        /* RESTORE SAVED ATTEMPT */

        form.querySelectorAll("input[type='radio']")
            .forEach(input => {

                input.checked =
                    draft.answers?.[input.name] === input.value;

            });

        form.querySelectorAll("textarea")
            .forEach(textarea => {

                textarea.value =
                    draft.responses?.[textarea.name] || "";

            });


        /* SAVE UNFINISHED ATTEMPTS */

        function saveDraft() {

            if (submitted) return;

            const answers = {};

            const responses = {};

            form.querySelectorAll("input[type='radio']:checked")
                .forEach(input => {
                    answers[input.name] = input.value;
                });

            form.querySelectorAll("textarea")
                .forEach(textarea => {
                    responses[textarea.name] = textarea.value;
                });

            state.drafts[unit] = {
                answers,
                responses
            };

            saveStorage();

        }


        /* UPDATE ANSWER PROGRESS */

        function updateProgress() {

            const answered = form.querySelectorAll(
                "input[type='radio']:checked"
            ).length;

            const total = exam.questions.length;

            document.getElementById("exam-progress-text")
                .textContent = `${answered} of ${total} answered`;

            document.getElementById("exam-progress-fill")
                .style.width = `${answered / total * 100}%`;

        }

        form.addEventListener("input", () => {

            if (!submitted) {

                updateProgress();

                saveDraft();

            }

        });

        updateProgress();


        /* GRADE MULTIPLE CHOICE */

        form.addEventListener("submit", event => {

            event.preventDefault();

            if (submitted) return;

            saveDraft();

            submitted = true;

            exam.questions.forEach((question, index) => {

                const questionCard = document.getElementById(
                    `exam-question-${index}`
                );

                const selected = questionCard.querySelector(
                    "input:checked"
                );

                const chosen = selected
                    ? Number(selected.value)
                    : -1;

                const correct = chosen === question.correct;

                if (correct) mcqScore++;

                const options = questionCard.querySelectorAll(
                    ".exam-option"
                );

                options.forEach((option, number) => {

                    if (number === question.correct) {

                        option.classList.add("exam-correct");

                    } else if (number === chosen) {

                        option.classList.add("exam-incorrect");

                    }

                });

                document.getElementById(
                    `exam-feedback-${index}`
                ).innerHTML = `

                    <div class="exam-feedback">

                        <strong>
                            ${correct
                                ? "Correct!"
                                : "Correct answer: " +
                                  letters[question.correct]}
                        </strong>

                        <p>
                            ${escapeHTML(question.explanation)}
                        </p>

                    </div>

                `;

            });


            /* LOCK SUBMITTED RESPONSES */

            form.querySelectorAll("input[type='radio']")
                .forEach(input => {
                    input.disabled = true;
                });

            form.querySelectorAll("textarea")
                .forEach(textarea => {
                    textarea.readOnly = true;
                });


            /* DISPLAY FRQ RUBRICS */

            exam.frqs.forEach((frq, index) => {

                const response = form.elements[`frq-${index}`];

                const answered =
                    response.value.trim().length > 0;

                document.getElementById(
                    `exam-rubric-${index}`
                ).innerHTML = `

                    <div class="exam-rubric">

                        <h3>Scoring Rubric</h3>

                        <p>
                            Check each point that your
                            original answer earned.
                        </p>

                        ${frq.rubric.map(point => `

                            <label>

                                <input type="checkbox"
                                    class="rubric-point"
                                    ${answered ? "" : "disabled"}>

                                <span>
                                    ${escapeHTML(point)}
                                </span>

                            </label>

                        `).join("")}

                    </div>

                `;

            });

            document.getElementById("submit-exam").hidden = true;

            showResults();

            document.querySelectorAll(".rubric-point")
                .forEach(checkbox => {

                    checkbox.addEventListener(
                        "change",
                        updateScore
                    );

                });

            document.getElementById("exam-frq")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });


        /* DISPLAY RESULTS */

        function showResults() {

            const frqTotal = exam.frqs.reduce(
                (sum, frq) => sum + frq.rubric.length,
                0
            );

            document.getElementById(
                "exam-result-container"
            ).innerHTML = `

                <section class="exam-results">

                    <h2>Practice Test Results</h2>

                    <div id="exam-final-score"
                        class="exam-score">
                    </div>

                    <div class="exam-result-grid">

                        <div>
                            <p>Multiple Choice</p>

                            <h3>
                                ${mcqScore}/${exam.questions.length}
                            </h3>
                        </div>

                        <div>
                            <p>Free Response</p>

                            <h3 id="exam-frq-score">
                                0/${frqTotal}
                            </h3>
                        </div>

                    </div>

                    <p>
                        Review the explanations and check
                        the FRQ rubric points you earned.
                    </p>

                    <button type="button"
                        id="save-exam-score"
                        class="exam-primary">

                        Save Final Score

                    </button>

                    <p id="exam-save-message"
                        aria-live="polite">
                    </p>

                    <a class="exam-secondary"
                        href="practice-exams.html?unit=${unit}">

                        Retake Test

                    </a>

                    <a class="exam-secondary"
                        href="practice-exams.html">

                        Return to Practice Exams

                    </a>

                </section>

            `;

            document.getElementById("save-exam-score")
                .addEventListener("click", saveFinalScore);

            updateScore();

        }

        function getFRQScore() {

            return document.querySelectorAll(
                ".rubric-point:checked"
            ).length;

        }

        function updateScore() {

            const frqScore = getFRQScore();

            const frqTotal = exam.frqs.reduce(
                (sum, frq) => sum + frq.rubric.length,
                0
            );

            const total = totalPoints(exam);

            const earned = mcqScore + frqScore;

            const percent = Math.round(earned / total * 100);

            document.getElementById("exam-final-score")
                .textContent = `${percent}%`;

            document.getElementById("exam-frq-score")
                .textContent = `${frqScore}/${frqTotal}`;

        }


        /* SAVE BEST SCORE */

        function saveFinalScore() {

            const earned = mcqScore + getFRQScore();

            const previous = state.best[unit] || 0;

            state.best[unit] = Math.max(previous, earned);

            delete state.drafts[unit];

            const saved = saveStorage();

            const message =
                document.getElementById("exam-save-message");

            if (saved) {

                message.textContent =
                    earned > previous
                        ? "New best score saved!"
                        : "Score saved! Your best score is preserved.";

                document.querySelectorAll(".rubric-point")
                    .forEach(checkbox => {
                        checkbox.disabled = true;
                    });

                document.getElementById("save-exam-score")
                    .disabled = true;

            } else {

                message.textContent =
                    "Unable to save your score in this browser.";

            }

        }

    }


    /* PAGE INITIALIZATION */

    const unit = new URLSearchParams(
        window.location.search
    ).get("unit");

    if (unit && Object.hasOwn(practiceExamBank, unit)) {

        showExam(unit);

    } else {

        showHub();

    }

})();