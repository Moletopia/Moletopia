(() => {

    let scenario = "first";

    let revealed = false;

    const buttons =
        document.querySelectorAll("[data-ml-type]");

    const revealButton =
        document.getElementById("ml-reveal");

    const answer =
        document.getElementById("ml-answer");

    const scenarios = {

        first: {

            equationOne: "A + B → I",

            equationTwo: "I → C",

            overall: "A + B → C",

            speedOne: "Slow",

            speedTwo: "Fast",

            rateLaw: "Rate = k[A][B]",

            explanation:
                "The first step is rate-determining. Both A and B have coefficients of one, so the reaction is second order overall."

        },

        second: {

            equationOne: "2A ⇌ I",

            equationTwo: "I + B → C",

            overall: "2A + B → C",

            speedOne: "Fast Equilibrium",

            speedTwo: "Slow",

            rateLaw: "Rate = k[A]<sup>2</sup>[B]",

            explanation:
                "The slow step gives Rate = k₂[I][B]. From the fast equilibrium, [I] = K[A]². Substitute to obtain Rate = k[A]²[B]."

        }

    };

    function updateLab() {

        const data = scenarios[scenario];

        document.getElementById("ml-equation-one")
            .textContent = data.equationOne;

        document.getElementById("ml-equation-two")
            .textContent = data.equationTwo;

        document.getElementById("ml-overall")
            .textContent = data.overall;

        const speedOne =
            document.getElementById("ml-speed-one");

        const speedTwo =
            document.getElementById("ml-speed-two");

        speedOne.textContent = data.speedOne;

        speedTwo.textContent = data.speedTwo;

        speedOne.className =
            scenario === "first" ? "ml-slow" : "ml-fast";

        speedTwo.className =
            scenario === "first" ? "ml-fast" : "ml-slow";

        const stepOne =
            document.getElementById("ml-step-one");

        const stepTwo =
            document.getElementById("ml-step-two");

        stepOne.style.background =
            scenario === "first" ? "#FAD4E2" : "#D8EEDB";

        stepTwo.style.background =
            scenario === "first" ? "#D8EEDB" : "#FAD4E2";

        document.getElementById("ml-result")
            .innerHTML = data.rateLaw;

        document.getElementById("ml-explanation")
            .textContent = data.explanation;

        answer.hidden = !revealed;

        revealButton.textContent =
            revealed ? "Hide Rate Law" : "Reveal Rate Law";

        revealButton.setAttribute(
            "aria-expanded",
            revealed
        );

        buttons.forEach(button => {

            const selected =
                button.dataset.mlType === scenario;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            scenario = button.dataset.mlType;

            revealed = false;

            updateLab();

        });

    });

    revealButton.addEventListener("click", () => {

        revealed = !revealed;

        updateLab();

    });

    document.getElementById("ml-reset")
        .addEventListener("click", () => {

            scenario = "first";

            revealed = false;

            updateLab();

        });

    updateLab();

})();