(() => {

    const reactions = [

        {
            equation: "Sr²⁺(aq) + CO₃²⁻(aq) → SrCO₃(s)",
            type: "Precipitation",
            explanation:
                "Dissolved ions combine to form an insoluble solid."
        },

        {
            equation: "HF + H₂O ⇌ H₃O⁺ + F⁻",
            type: "Acid-Base",
            explanation:
                "HF donates a proton to water."
        },

        {
            equation: "Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)",
            type: "Redox",
            explanation:
                "Iron loses electrons while copper ions gain electrons."
        },

        {
            equation: "Ca²⁺(aq) + 2F⁻(aq) → CaF₂(s)",
            type: "Precipitation",
            explanation:
                "Calcium and fluoride ions form solid calcium fluoride."
        },

        {
            equation: "HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺",
            type: "Acid-Base",
            explanation:
                "Bicarbonate donates a proton to water."
        }

    ];

    let current = 0;

    const options =
        document.querySelectorAll(".type-option");

    const feedback =
        document.getElementById("type-feedback");

    const next =
        document.getElementById("type-next");

    function loadReaction() {

        document.getElementById("type-equation").textContent =
            reactions[current].equation;

        document.getElementById("type-counter").textContent =
            `Reaction ${current + 1} of ${reactions.length}`;

        const percent =
            Math.round((current + 1) / reactions.length * 100);

        document.getElementById("type-percent").textContent =
            `${percent}%`;

        document.getElementById("type-progress-fill").style.width =
            `${percent}%`;

        options.forEach(option => {
            option.classList.remove("type-selected");
        });

        feedback.className = "";

        feedback.textContent =
            "Select a reaction type above.";

        next.disabled = true;

        next.textContent =
            current === reactions.length - 1
                ? "Practice Again"
                : "Next Reaction →";

    }

    options.forEach(option => {

        option.addEventListener("click", () => {

            options.forEach(button => {
                button.classList.remove("type-selected");
            });

            option.classList.add("type-selected");

            if (option.dataset.type === reactions[current].type) {

                feedback.className = "type-correct";

                feedback.textContent =
                    "✦ Correct! " + reactions[current].explanation;

                next.disabled = false;

            } else {

                feedback.className = "type-incorrect";

                feedback.textContent =
                    "Not quite! Look for solid formation, proton transfer, or electron transfer.";

                next.disabled = true;

            }

        });

    });

    next.addEventListener("click", () => {

        current = (current + 1) % reactions.length;

        loadReaction();

    });

    loadReaction();

})();