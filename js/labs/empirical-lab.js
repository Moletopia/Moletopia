let empiricalStep = 0;
let empiricalMultiplier = 1;

const empiricalSteps = [
    {
        title: "Convert Percent to Grams",
        description:
            "Assume a 100 g sample, so each percentage becomes a mass in grams."
    },
    {
        title: "Convert Grams to Moles",
        description:
            "Divide each element's mass by its molar mass."
    },
    {
        title: "Divide by the Smallest",
        description:
            "Divide both mole amounts by 1.252, the smallest mole amount."
    },
    {
        title: "Multiply if Needed",
        description:
            "Choose a multiplier that gives the simplest whole-number ratio."
    }
];

function updateEmpiricalLab() {

    const step = empiricalSteps[empiricalStep];

    document.getElementById("empirical-step-title")
        .textContent = step.title;

    document.getElementById("empirical-step-description")
        .textContent = step.description;

    document.getElementById("empirical-step-counter")
        .textContent = `STEP ${empiricalStep + 1} OF 4`;

    document.getElementById("empirical-progress-percent")
        .textContent = `${(empiricalStep + 1) * 25}%`;

    const segments = document.querySelectorAll(
        ".empirical-segment"
    );

    segments.forEach((segment, index) => {
        segment.classList.toggle(
            "active",
            index <= empiricalStep
        );
    });

    const ironCalculation =
        document.getElementById("iron-calculation");

    const oxygenCalculation =
        document.getElementById("oxygen-calculation");

    const ironResult =
        document.getElementById("iron-result");

    const oxygenResult =
        document.getElementById("oxygen-result");

    const multiplierPanel =
        document.getElementById("empirical-multiplier-panel");

    multiplierPanel.hidden = empiricalStep !== 3;

    if (empiricalStep === 0) {

        ironCalculation.innerHTML = "69.94%<br>↓";
        oxygenCalculation.innerHTML = "30.06%<br>↓";

        ironResult.textContent = "69.94 g";
        oxygenResult.textContent = "30.06 g";

    } else if (empiricalStep === 1) {

        ironCalculation.innerHTML = `
            <span class="composition-fraction">
                <span>69.94 g</span>
                <span>55.85 g/mol</span>
            </span>
        `;

        oxygenCalculation.innerHTML = `
            <span class="composition-fraction">
                <span>30.06 g</span>
                <span>16.00 g/mol</span>
            </span>
        `;

        ironResult.textContent = "1.252 mol";
        oxygenResult.textContent = "1.879 mol";

    } else if (empiricalStep === 2) {

        ironCalculation.innerHTML = `
            <span class="composition-fraction">
                <span>1.252</span>
                <span>1.252</span>
            </span>
        `;

        oxygenCalculation.innerHTML = `
            <span class="composition-fraction">
                <span>1.879</span>
                <span>1.252</span>
            </span>
        `;

        ironResult.textContent = "1";
        oxygenResult.textContent = "≈ 1.5";

    } else {

        updateEmpiricalMultiplier();

    }

    document.getElementById("empirical-back")
        .disabled = empiricalStep === 0;

    document.getElementById("empirical-next")
        .textContent = empiricalStep === 3
            ? "↻ Start over"
            : "Next step →";
}

function updateEmpiricalMultiplier() {

    document.getElementById("iron-calculation")
        .textContent = `1 × ${empiricalMultiplier}`;

    document.getElementById("oxygen-calculation")
        .textContent = `1.5 × ${empiricalMultiplier}`;

    document.getElementById("iron-result")
        .textContent = 1 * empiricalMultiplier;

    document.getElementById("oxygen-result")
        .textContent = 1.5 * empiricalMultiplier;

    const feedback =
        document.getElementById("empirical-feedback");

    feedback.classList.remove("success");

    if (empiricalMultiplier === 2) {

        feedback.classList.add("success");

        feedback.innerHTML = `
            <p>EMPIRICAL FORMULA</p>
            <h2>Fe<sub>2</sub>O<sub>3</sub></h2>
            <p>Perfect! The simplest whole-number
            ratio is 2 : 3.</p>
        `;

    } else if (empiricalMultiplier === 4) {

        feedback.innerHTML = `
            <h2>Fe<sub>4</sub>O<sub>6</sub></h2>
            <p>These are whole numbers, but both
            subscripts can still be divided by 2.</p>
        `;

    } else {

        feedback.innerHTML = `
            <p>Not quite! Your ratio still contains
            a fraction. Try another multiplier.</p>
        `;
    }

    document.querySelectorAll(
        ".empirical-multipliers button"
    ).forEach(button => {

        button.classList.toggle(
            "selected",
            Number(button.dataset.factor)
                === empiricalMultiplier
        );

    });
}

/* Next button */

document.getElementById("empirical-next")
    .addEventListener("click", () => {

        if (empiricalStep < 3) {

            empiricalStep++;

        } else {

            empiricalStep = 0;
            empiricalMultiplier = 1;

        }

        updateEmpiricalLab();
    });

/* Back button */

document.getElementById("empirical-back")
    .addEventListener("click", () => {

        if (empiricalStep > 0) {

            empiricalStep--;
            updateEmpiricalLab();

        }
    });

/* Multiplier buttons */

document.querySelectorAll(
    ".empirical-multipliers button"
).forEach(button => {

    button.addEventListener("click", () => {

        empiricalMultiplier =
            Number(button.dataset.factor);

        updateEmpiricalMultiplier();

    });
});

/* Display the first step */

updateEmpiricalLab();