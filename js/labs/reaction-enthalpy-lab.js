
(function () {

    // ==================================
    // REACTION PROPERTIES
    // ==================================

    const BASE_ENTHALPY = -571.6;

    let direction = "forward";

    let multiplier = 1;

    // ==================================
    // ELEMENTS
    // ==================================

    const forwardButton =
        document.getElementById("enthalpy-forward");

    const reverseButton =
        document.getElementById("enthalpy-reverse");

    const multiplierButtons =
        document.querySelectorAll("[data-multiplier]");

    const amountSlider =
        document.getElementById("enthalpy-amount");

    const amountLabel =
        document.getElementById("enthalpy-amount-label");

    const amountValue =
        document.getElementById("enthalpy-amount-value");

    const equationDisplay =
        document.getElementById("enthalpy-lab-equation");

    const equationValue =
        document.getElementById("enthalpy-equation-value");

    const heatValue =
        document.getElementById("enthalpy-heat-value");

    const reactionType =
        document.getElementById("enthalpy-reaction-type");

    const typeCard =
        document.getElementById("enthalpy-type-card");

    const calculationSteps =
        document.getElementById("enthalpy-calculation-steps");

    const explanation =
        document.getElementById("enthalpy-explanation");

    const arrowGroup =
        document.getElementById("enthalpy-heat-arrows");

    const svgHeat =
        document.getElementById("enthalpy-svg-heat");

    const resetButton =
        document.getElementById("enthalpy-reset");

    // ==================================
    // HELPER FUNCTIONS
    // ==================================

    function signedNumber(value) {

        const sign = value < 0 ? "−" : "+";

        return sign +
            Math.abs(value).toLocaleString("en-US", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1
            });

    }

    function coefficient(value) {

        if (value === 1) {
            return "";
        }

        if (value === 0.5) {
            return "½";
        }

        return String(value);

    }

    // ==================================
    // UPDATE CHEMICAL EQUATION
    // ==================================

    function updateEquation() {

        const hydrogen =
            coefficient(2 * multiplier) + "H<sub>2</sub>(g)";

        const oxygen =
            coefficient(multiplier) + "O<sub>2</sub>(g)";

        const water =
            coefficient(2 * multiplier) + "H<sub>2</sub>O(l)";

        if (direction === "forward") {

            equationDisplay.innerHTML =
                hydrogen + " + " + oxygen + " → " + water;

        } else {

            equationDisplay.innerHTML =
                water + " → " + hydrogen + " + " + oxygen;

        }

    }

    // ==================================
    // UPDATE HEAT TRANSFER DIAGRAM
    // ==================================

    function updateArrows(amount) {

        const forward = direction === "forward";

        const rows = [70, 100, 130];

        rows.forEach((y, index) => {

            const leftArrow =
                document.getElementById(
                    "enthalpy-arrow-" + (index + 1)
                );

            const rightArrow =
                document.getElementById(
                    "enthalpy-arrow-" + (index + 4)
                );

            if (forward) {

                // Heat moves out of the system.

                leftArrow.setAttribute(
                    "d",
                    `M85 ${y}H25
                     M35 ${y - 6}L25 ${y}L35 ${y + 6}`
                );

                rightArrow.setAttribute(
                    "d",
                    `M255 ${y}H315
                     M305 ${y - 6}L315 ${y}L305 ${y + 6}`
                );

            } else {

                // Heat moves into the system.

                leftArrow.setAttribute(
                    "d",
                    `M25 ${y}H85
                     M75 ${y - 6}L85 ${y}L75 ${y + 6}`
                );

                rightArrow.setAttribute(
                    "d",
                    `M315 ${y}H255
                     M265 ${y - 6}L255 ${y}L265 ${y + 6}`
                );

            }

        });

        arrowGroup.setAttribute(
            "stroke",
            forward ? "#C7758D" : "#6085B7"
        );

        arrowGroup.setAttribute(
            "stroke-width",
            2 + amount / 3
        );

        svgHeat.textContent =
            forward ? "Heat released" : "Heat absorbed";

        svgHeat.setAttribute(
            "fill",
            forward ? "#AD526D" : "#476A9B"
        );

    }

    // ==================================
    // MAIN LAB UPDATE
    // ==================================

    function updateLab() {

        const amount = Number(amountSlider.value);

        const forward = direction === "forward";

        const sign = forward ? 1 : -1;

        // Enthalpy for the equation as written.

        const reactionEnthalpy =
            BASE_ENTHALPY * multiplier * sign;

        // Coefficient of H2 in the forward reaction
        // or H2O in the reverse reaction.

        const reactingCoefficient =
            2 * multiplier;

        // Heat for the actual amount reacting.

        const heat =
            amount / reactingCoefficient * reactionEnthalpy;

        const substance =
            forward ? "H<sub>2</sub>" : "H<sub>2</sub>O";

        updateEquation();

        equationValue.textContent =
            "ΔH = " + signedNumber(reactionEnthalpy) + " kJ";

        amountLabel.textContent =
            forward
                ? "Hydrogen reacting"
                : "Water decomposing";

        amountValue.textContent =
            amount.toFixed(1) + " mol";

        amountSlider.setAttribute(
            "aria-valuetext",
            amount.toFixed(1) + " moles"
        );

        heatValue.textContent =
            signedNumber(heat) + " kJ";

        reactionType.textContent =
            forward ? "Exothermic" : "Endothermic";

        typeCard.classList.toggle(
            "thermal-pink",
            forward
        );

        typeCard.classList.toggle(
            "thermal-blue",
            !forward
        );

        // Update the calculation.

        calculationSteps.innerHTML = `

            <p>
                q = amount × enthalpy ratio
            </p>

            <div class="composition-equation">

                <span>
                    q = ${amount.toFixed(1)} mol ${substance} ×
                </span>

                <span class="composition-fraction">

                    <span>
                        ${signedNumber(reactionEnthalpy)} kJ
                    </span>

                    <span>
                        ${reactingCoefficient} mol ${substance}
                    </span>

                </span>

            </div>

            <strong>
                q = ${signedNumber(heat)} kJ
            </strong>

        `;

        explanation.textContent =

            `The ${forward ? "forward" : "reverse"} reaction ` +

            `${forward ? "releases" : "absorbs"} ` +

            `${Math.abs(heat).toLocaleString("en-US", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1
            })} kJ of heat for ${amount.toFixed(1)} mol ` +

            `of ${forward ? "hydrogen" : "water"}. ` +

            `Multiplying the equation changes both its ` +

            `coefficients and ΔH by the same factor, ` +

            `so the heat per mole remains unchanged.`;

        updateArrows(amount);

    }

    // ==================================
    // REACTION DIRECTION
    // ==================================

    function changeDirection(newDirection) {

        direction = newDirection;

        forwardButton.classList.toggle(
            "active",
            direction === "forward"
        );

        reverseButton.classList.toggle(
            "active",
            direction === "reverse"
        );

        forwardButton.setAttribute(
            "aria-pressed",
            direction === "forward"
        );

        reverseButton.setAttribute(
            "aria-pressed",
            direction === "reverse"
        );

        updateLab();

    }

    forwardButton.addEventListener("click", function () {

        changeDirection("forward");

    });

    reverseButton.addEventListener("click", function () {

        changeDirection("reverse");

    });

    // ==================================
    // EQUATION MULTIPLIER
    // ==================================

    function changeMultiplier(newMultiplier) {

        multiplier = newMultiplier;

        multiplierButtons.forEach(button => {

            const active =
                Number(button.dataset.multiplier) === multiplier;

            button.classList.toggle("active", active);

            button.setAttribute("aria-pressed", active);

        });

        updateLab();

    }

    multiplierButtons.forEach(button => {

        button.addEventListener("click", function () {

            changeMultiplier(
                Number(button.dataset.multiplier)
            );

        });

    });

    // ==================================
    // AMOUNT CONTROL
    // ==================================

    amountSlider.addEventListener("input", updateLab);

    // ==================================
    // RESET
    // ==================================

    resetButton.addEventListener("click", function () {

        amountSlider.value = 2;

        changeMultiplier(1);

        changeDirection("forward");

    });

    // Initialize the lab.

    updateLab();

})();
