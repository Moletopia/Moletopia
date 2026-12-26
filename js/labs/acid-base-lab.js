(() => {

    const reactions = [

        {
            equation: "CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻",
            options: ["CO₃²⁻", "H₂O"],
            correct: 1,
            conjugateBase: "OH⁻",
            conjugateAcid: "HCO₃⁻",
            explanation:
                "Water donates a proton to carbonate."
        },

        {
            equation: "HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺",
            options: ["HSO₄⁻", "H₂O"],
            correct: 0,
            conjugateBase: "SO₄²⁻",
            conjugateAcid: "H₃O⁺",
            explanation:
                "Hydrogen sulfate donates a proton to water."
        },

        {
            equation: "CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻",
            options: ["CH₃NH₂", "H₂O"],
            correct: 1,
            conjugateBase: "OH⁻",
            conjugateAcid: "CH₃NH₃⁺",
            explanation:
                "Water donates a proton to methylamine."
        },

        {
            equation: "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺",
            options: ["NH₄⁺", "H₂O"],
            correct: 0,
            conjugateBase: "NH₃",
            conjugateAcid: "H₃O⁺",
            explanation:
                "Ammonium donates a proton to water."
        },

        {
            equation: "H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺",
            options: ["H₂CO₃", "H₂O"],
            correct: 0,
            conjugateBase: "HCO₃⁻",
            conjugateAcid: "H₃O⁺",
            explanation:
                "Carbonic acid donates a proton to water."
        }

    ];

    let current = 0;

    const options =
        document.querySelectorAll(".acid-option");

    const feedback =
        document.getElementById("acid-feedback");

    const results =
        document.getElementById("acid-pair-results");

    const next =
        document.getElementById("acid-next");

    function loadReaction() {

        const reaction = reactions[current];

        document.getElementById("acid-equation-text").textContent =
            reaction.equation;

        document.getElementById("acid-counter").textContent =
            `Reaction ${current + 1} of ${reactions.length}`;

        const percent =
            Math.round((current + 1) / reactions.length * 100);

        document.getElementById("acid-percent").textContent =
            `${percent}%`;

        document.getElementById("acid-progress-fill").style.width =
            `${percent}%`;

        options.forEach((button, index) => {

            button.textContent = reaction.options[index];

            button.classList.remove("acid-selected");

        });

        feedback.className = "";

        feedback.textContent = "Select a reactant.";

        results.hidden = true;

        next.disabled = true;

        next.textContent =
            current === reactions.length - 1
                ? "Practice Again"
                : "Next Reaction →";

    }

    options.forEach(button => {

        button.addEventListener("click", () => {

            const reaction = reactions[current];

            options.forEach(option => {
                option.classList.remove("acid-selected");
            });

            button.classList.add("acid-selected");

            if (Number(button.dataset.index) === reaction.correct) {

                feedback.className = "acid-correct";

                feedback.textContent =
                    "✦ Correct! " + reaction.explanation;

                document.getElementById("conjugate-base-result")
                    .textContent = reaction.conjugateBase;

                document.getElementById("conjugate-acid-result")
                    .textContent = reaction.conjugateAcid;

                results.hidden = false;

                next.disabled = false;

            } else {

                feedback.className = "acid-incorrect";

                feedback.textContent =
                    "Not quite! Look for the reactant that loses H⁺.";

                results.hidden = true;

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