
(function () {

    // ==================================
    // FORMATION ENTHALPY DATA
    // ==================================

    const reactions = {

        carbon: {

            equation:
                "2CO(g) + O<sub>2</sub>(g) → 2CO<sub>2</sub>(g)",

            reactants: [

                ["CO(g)", 2, -110.5],

                ["O₂(g)", 1, 0]

            ],

            products: [

                ["CO₂(g)", 2, -393.5]

            ]

        },

        waterLiquid: {

            equation:
                "2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(l)",

            reactants: [

                ["H₂(g)", 2, 0],

                ["O₂(g)", 1, 0]

            ],

            products: [

                ["H₂O(l)", 2, -285.8]

            ]

        },

        waterGas: {

            equation:
                "2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(g)",

            reactants: [

                ["H₂(g)", 2, 0],

                ["O₂(g)", 1, 0]

            ],

            products: [

                ["H₂O(g)", 2, -241.8]

            ]

        },

        nitric: {

            equation:
                "N<sub>2</sub>(g) + O<sub>2</sub>(g) → 2NO(g)",

            reactants: [

                ["N₂(g)", 1, 0],

                ["O₂(g)", 1, 0]

            ],

            products: [

                ["NO(g)", 2, 90.3]

            ]

        }

    };

    // ==================================
    // HTML ELEMENTS
    // ==================================

    const reactionSelect =
        document.getElementById("formation-reaction-select");

    const phaseControl =
        document.getElementById("formation-phase-control");

    const phaseSelect =
        document.getElementById("formation-phase");

    const equation =
        document.getElementById("formation-lab-equation");

    const valuesTable =
        document.getElementById("formation-lab-values");

    const productList =
        document.getElementById("formation-products");

    const reactantList =
        document.getElementById("formation-reactants");

    const productTotal =
        document.getElementById("formation-product-total");

    const reactantTotal =
        document.getElementById("formation-reactant-total");

    const result =
        document.getElementById("formation-result");

    const calculation =
        document.getElementById("formation-calculation");

    const deltaDisplay =
        document.getElementById("formation-delta");

    const reactionType =
        document.getElementById("formation-type");

    const explanation =
        document.getElementById("formation-explanation");

    const nextButton =
        document.getElementById("formation-next");

    const resetButton =
        document.getElementById("formation-reset");

    let stage = 0;

    // ==================================
    // GET SELECTED REACTION
    // ==================================

    function getReaction() {

        if (reactionSelect.value === "water") {

            return phaseSelect.value === "liquid"
                ? reactions.waterLiquid
                : reactions.waterGas;

        }

        return reactions[reactionSelect.value];

    }

    // ==================================
    // FORMAT NUMBERS
    // ==================================

    function formatNumber(value) {

        const rounded = Math.round(value * 10) / 10;

        if (rounded === 0) {

            return "0";

        }

        return rounded
            .toFixed(1)
            .replace("-", "−");

    }

    function signedNumber(value) {

        const rounded = Math.round(value * 10) / 10;

        if (rounded > 0) {

            return "+" + formatNumber(rounded);

        }

        return formatNumber(rounded);

    }

    // ==================================
    // CALCULATE ENTHALPY TOTAL
    // ==================================

    function calculateTotal(substances) {

        return substances.reduce(

            (total, [name, coefficient, enthalpy]) => {

                return total + coefficient * enthalpy;

            },

            0

        );

    }

    // ==================================
    // DISPLAY REFERENCE VALUES
    // ==================================

    function displayValues(reaction) {

        const substances = [

            ...reaction.reactants,

            ...reaction.products

        ];

        valuesTable.innerHTML = substances.map(

            ([name, coefficient, enthalpy]) => {

                return `

                    <tr>

                        <td>${name}</td>

                        <td>${formatNumber(enthalpy)}</td>

                    </tr>

                `;

            }

        ).join("");

    }

    // ==================================
    // DISPLAY CALCULATION STEPS
    // ==================================

    function displayCalculations(element, substances) {

        element.innerHTML = substances.map(

            ([name, coefficient, enthalpy]) => {

                const energy = coefficient * enthalpy;

                return `

                    <div class="formation-lab-row">

                        <p>

                            <strong>${name}</strong>

                        </p>

                        <p>

                            ${coefficient}
                            × (${formatNumber(enthalpy)})

                        </p>

                        <p>

                            = ${formatNumber(energy)} kJ

                        </p>

                    </div>

                `;

            }

        ).join("");

    }

    // ==================================
    // UPDATE INTERACTIVE LAB
    // ==================================

    function updateLab() {

        const reaction = getReaction();

        const products =
            calculateTotal(reaction.products);

        const reactants =
            calculateTotal(reaction.reactants);

        const delta =
            Math.round((products - reactants) * 10) / 10;

        equation.innerHTML = reaction.equation;

        phaseControl.hidden =
            reactionSelect.value !== "water";

        displayValues(reaction);

        // Step 1: Products

        if (stage >= 1) {

            displayCalculations(

                productList,

                reaction.products

            );

            productTotal.textContent =
                formatNumber(products) + " kJ";

        } else {

            productList.innerHTML =
                "<p>Not calculated yet</p>";

            productTotal.textContent = "";

        }

        // Step 2: Reactants

        if (stage >= 2) {

            displayCalculations(

                reactantList,

                reaction.reactants

            );

            reactantTotal.textContent =
                formatNumber(reactants) + " kJ";

        } else {

            reactantList.innerHTML =
                "<p>Not calculated yet</p>";

            reactantTotal.textContent = "";

        }

        // Step 3: Final reaction enthalpy

        result.hidden = stage < 3;

        if (stage === 3) {

            calculation.textContent =

                `ΔH° = ${formatNumber(products)} − (${formatNumber(reactants)})`;

            deltaDisplay.textContent =
                signedNumber(delta) + " kJ";

            if (delta < 0) {

                reactionType.textContent = "Exothermic";

                reactionType.style.color = "#AD526D";

                explanation.textContent =

                    "The products have lower enthalpy " +

                    "than the reactants. Energy is released.";

            } else if (delta > 0) {

                reactionType.textContent = "Endothermic";

                reactionType.style.color = "#476A9B";

                explanation.textContent =

                    "The products have higher enthalpy " +

                    "than the reactants. Energy is absorbed.";

            } else {

                reactionType.textContent =
                    "No enthalpy change";

                reactionType.style.color = "#59466C";

                explanation.textContent =

                    "The products and reactants have " +

                    "equal total formation enthalpies.";

            }

            if (reactionSelect.value === "water") {

                explanation.textContent +=

                    phaseSelect.value === "liquid"

                    ? " Forming liquid water releases more energy than forming gaseous water."

                    : " Forming gaseous water releases less energy than forming liquid water.";

            }

        }

        const buttonLabels = [

            "Calculate Products",

            "Calculate Reactants",

            "Find Reaction Enthalpy",

            "Calculation Complete"

        ];

        nextButton.textContent = buttonLabels[stage];

        nextButton.disabled = stage === 3;

    }

    // ==================================
    // RESET CALCULATION
    // ==================================

    function resetCalculation() {

        stage = 0;

        updateLab();

    }

    // ==================================
    // EVENT LISTENERS
    // ==================================

    reactionSelect.addEventListener(

        "change",

        resetCalculation

    );

    phaseSelect.addEventListener(

        "change",

        resetCalculation

    );

    nextButton.addEventListener("click", function () {

        if (stage < 3) {

            stage++;

            updateLab();

        }

    });

    resetButton.addEventListener("click", function () {

        reactionSelect.value = "carbon";

        phaseSelect.value = "liquid";

        resetCalculation();

    });

    // Initialize the lab.

    updateLab();

})();
