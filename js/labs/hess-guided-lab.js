
(function () {

    // ==================================
    // HTML ELEMENTS
    // ==================================

    const guidedMode =
        document.getElementById("hess-guided-mode");

    const independentMode =
        document.getElementById("hess-independent-mode");

    const guidedPanel =
        document.getElementById("hess-guided-panel");

    const independentPanel =
        document.getElementById("hess-independent-panel");

    const counter =
        document.getElementById("hess-guide-counter");

    const progressFill =
        document.getElementById("hess-guide-fill");

    const title =
        document.getElementById("hess-guide-title");

    const reactionOne =
        document.getElementById("hess-guide-reaction-one");

    const reactionTwo =
        document.getElementById("hess-guide-reaction-two");

    const energyOne =
        document.getElementById("hess-guide-energy-one");

    const heading =
        document.getElementById("hess-guide-heading");

    const explanation =
        document.getElementById("hess-guide-text");

    const netCard =
        document.getElementById("hess-guide-net");

    const netEquation =
        document.getElementById("hess-guide-net-equation");

    const result =
        document.getElementById("hess-guide-result");

    const nextButton =
        document.getElementById("hess-guide-next");

    const resetButton =
        document.getElementById("hess-guide-reset");

    let currentStep = 0;

    // ==================================
    // GUIDED STEPS
    // ==================================

    const steps = [

        {
            title: "Identify the Target",

            heading: "What are we trying to make?",

            explanation:
                "Look at the target reaction. CO(g) needs " +
                "to be on the reactant side, but it is " +
                "currently on the product side of Reaction 1. " +
                "We need to reverse Reaction 1.",

            button: "Reverse Reaction 1"
        },

        {
            title: "Reverse the Reaction",

            heading: "CO is now on the correct side!",

            explanation:
                "Reversing Reaction 1 moves CO to the " +
                "reactant side. It also changes ΔH from " +
                "−110.5 kJ to +110.5 kJ. Notice that " +
                "graphite now appears on opposite sides " +
                "of the two reactions.",

            button: "Cancel Carbon"
        },

        {
            title: "Cancel Carbon",

            heading: "The carbon cancels.",

            explanation:
                "One mole of graphite is produced in " +
                "Reaction 1 and consumed in Reaction 2. " +
                "These amounts cancel. Next, look at oxygen. " +
                "We have one mole on the reactant side " +
                "and half a mole on the product side.",

            button: "Cancel Oxygen"
        },

        {
            title: "Cancel Oxygen",

            heading: "Half a mole of oxygen remains.",

            explanation:
                "Subtract half a mole of oxygen from " +
                "both sides. This leaves half a mole " +
                "on the reactant side. Our combined " +
                "equation now matches the target exactly.",

            button: "Calculate Enthalpy"
        },

        {
            title: "Calculate ΔH",

            heading: "You solved the reaction!",

            explanation:
                "Now that the equations match, add their " +
                "adjusted enthalpy changes. The answer " +
                "is negative, meaning the overall " +
                "reaction is exothermic.",

            button: "Try Independent Mode"
        }

    ];

    // ==================================
    // MODE SELECTION
    // ==================================

    function setMode(mode) {

        const isGuided = mode === "guided";

        guidedPanel.hidden = !isGuided;

        independentPanel.hidden = isGuided;

        guidedMode.classList.toggle(
            "active",
            isGuided
        );

        independentMode.classList.toggle(
            "active",
            !isGuided
        );

        guidedMode.setAttribute(
            "aria-pressed",
            String(isGuided)
        );

        independentMode.setAttribute(
            "aria-pressed",
            String(!isGuided)
        );

    }

    // ==================================
    // UPDATE CHEMICAL EQUATIONS
    // ==================================

    function updateEquations() {

        const carbon = currentStep >= 2

            ? '<del class="hess-guide-carbon">' +
              'C(s, graphite)</del>'

            : 'C(s, graphite)';

        const oxygen = currentStep >= 3

            ? '<del class="hess-guide-oxygen">' +
              '½O₂(g)</del>'

            : '½O₂(g)';

        // Original first reaction

        if (currentStep === 0) {

            reactionOne.innerHTML =
                "C(s, graphite) + ½O₂(g) → CO(g)";

            energyOne.textContent =
                "ΔH° = −110.5 kJ";

        } else {

            // Reversed first reaction

            reactionOne.innerHTML =
                `CO(g) → ${carbon} + ${oxygen}`;

            energyOne.textContent =
                "ΔH° = +110.5 kJ";

        }

        // Second reaction

        if (currentStep >= 3) {

            reactionTwo.innerHTML =

                `${carbon} + ${oxygen} + ½O₂(g)` +
                ` → CO₂(g)`;

        } else {

            reactionTwo.innerHTML =

                `${carbon} + O₂(g) → CO₂(g)`;

        }

        // Combined equation

        netCard.hidden = currentStep < 1;

        if (currentStep === 1) {

            netEquation.textContent =

                "CO(g) + C(s, graphite) + O₂(g) → " +
                "C(s, graphite) + ½O₂(g) + CO₂(g)";

        } else if (currentStep === 2) {

            netEquation.textContent =

                "CO(g) + O₂(g) → ½O₂(g) + CO₂(g)";

        } else if (currentStep >= 3) {

            netEquation.textContent =

                "CO(g) + ½O₂(g) → CO₂(g)";

        }

    }

    // ==================================
    // UPDATE GUIDED LAB
    // ==================================

    function updateGuide() {

        const step = steps[currentStep];

        counter.textContent =

            `Step ${currentStep + 1} of ${steps.length}`;

        progressFill.style.width =

            ((currentStep + 1) / steps.length * 100) + "%";

        title.textContent = step.title;

        heading.textContent = step.heading;

        explanation.textContent = step.explanation;

        nextButton.textContent = step.button;

        result.hidden = currentStep !== 4;

        updateEquations();

    }

    // ==================================
    // EVENT LISTENERS
    // ==================================

    guidedMode.addEventListener("click", function () {

        setMode("guided");

    });

    independentMode.addEventListener("click", function () {

        setMode("independent");

    });

    nextButton.addEventListener("click", function () {

        if (currentStep < steps.length - 1) {

            currentStep++;

            updateGuide();

        } else {

            setMode("independent");

        }

    });

    resetButton.addEventListener("click", function () {

        currentStep = 0;

        updateGuide();

    });

    // Initialize guided mode

    setMode("guided");

    updateGuide();

})();
