(() => {

    const changes = [

        {
            question: "Ice melting",
            type: "Physical",
            explanation:
                "Water changes state but remains H₂O."
        },

       {
    question: "A cut apple turning brown",
    type: "Chemical",
    explanation:
        "The apple undergoes oxidation, forming new substances."
},

        {
            question: "Sugar dissolving in water",
            type: "Physical",
            explanation:
                "Sugar molecules retain their chemical identity."
        },

        {
            question: "Silver tarnishing",
            type: "Chemical",
            explanation:
                "New substances form on the surface of silver."
        },

        {
            question: "Water boiling",
            type: "Physical",
            explanation:
                "Water becomes a gas, but its molecules remain H₂O."
        }

    ];

    let current = 0;

    const options = document.querySelectorAll(".change-option");

    const feedback = document.getElementById("change-feedback");

    const next = document.getElementById("change-next");

    function loadChange() {

        document.getElementById("change-question").textContent =
            changes[current].question;

        document.getElementById("change-counter").textContent =
            `Change ${current + 1} of ${changes.length}`;

        const percent =
            Math.round((current + 1) / changes.length * 100);

        document.getElementById("change-percent").textContent =
            `${percent}%`;

        document.getElementById("change-progress-fill").style.width =
            `${percent}%`;

        options.forEach(option => {
            option.classList.remove("change-selected");
        });

        feedback.className = "";

        feedback.textContent = "Select a type of change.";

        next.disabled = true;

        next.textContent =
            current === changes.length - 1
                ? "Practice Again"
                : "Next Change →";

    }

    options.forEach(option => {

        option.addEventListener("click", () => {

            options.forEach(button => {
                button.classList.remove("change-selected");
            });

            option.classList.add("change-selected");

            if (option.dataset.type === changes[current].type) {

                feedback.className = "change-correct";

                feedback.textContent =
                    "✦ Correct! " + changes[current].explanation;

                next.disabled = false;

            } else {

                feedback.className = "change-incorrect";

                feedback.textContent =
                    "Not quite! Think about whether a new substance forms.";

                next.disabled = true;

            }

        });

    });

    next.addEventListener("click", () => {

        current = (current + 1) % changes.length;

        loadChange();

    });

    loadChange();

})();