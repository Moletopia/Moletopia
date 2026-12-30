
(function () {

    // ==================================
    // PUZZLE DATA
    // ==================================

    const puzzles = [

        {
            target: {
                "CO(g)": -1,
                "O₂(g)": -0.5,
                "CO₂(g)": 1
            },

            reactions: [

                {
                    reactants: {
                        "C(s, graphite)": 1,
                        "O₂(g)": 0.5
                    },

                    products: {
                        "CO(g)": 1
                    },

                    enthalpy: -110.5
                },

                {
                    reactants: {
                        "C(s, graphite)": 1,
                        "O₂(g)": 1
                    },

                    products: {
                        "CO₂(g)": 1
                    },

                    enthalpy: -393.5
                }

            ],

            hint:
                "CO must appear on the reactant side. " +
                "Look at Reaction 1 and consider reversing it."
        },

        {
            target: {
                "N₂(g)": -1,
                "O₂(g)": -2,
                "NO₂(g)": 2
            },

            reactions: [

                {
                    reactants: {
                        "N₂(g)": 0.5,
                        "O₂(g)": 0.5
                    },

                    products: {
                        "NO(g)": 1
                    },

                    enthalpy: 90.3
                },

                {
                    reactants: {
                        "NO(g)": 1,
                        "O₂(g)": 0.5
                    },

                    products: {
                        "NO₂(g)": 1
                    },

                    enthalpy: -57.1
                }

            ],

            hint:
                "The target produces two moles of NO₂. " +
                "Try doubling both reactions."
        },

        {
            target: {
                "H₂(g)": -1,
                "Cl₂(g)": -1,
                "HCl(aq)": 2
            },

            reactions: [

                {
                    reactants: {
                        "H₂(g)": 1,
                        "Cl₂(g)": 1
                    },

                    products: {
                        "HCl(g)": 2
                    },

                    enthalpy: -184.6
                },

                {
                    reactants: {
                        "HCl(aq)": 1
                    },

                    products: {
                        "HCl(g)": 1
                    },

                    enthalpy: 74.8
                }

            ],

            hint:
                "The target contains aqueous HCl, not gaseous HCl. " +
                "Reverse Reaction 2 and adjust its coefficient."
        }

    ];

    // ==================================
    // HTML ELEMENTS
    // ==================================

    const puzzleSelect =
        document.getElementById("hess-puzzle-select");

    const targetEquation =
        document.getElementById("hess-target-equation");

    const reactionCards =
        document.getElementById("hess-reaction-cards");

    const cancellationDisplay =
        document.getElementById("hess-cancellation");

    const netEquation =
        document.getElementById("hess-net-equation");

    const enthalpyCalculation =
        document.getElementById("hess-enthalpy-calculation");

    const totalDisplay =
        document.getElementById("hess-total");

    const feedback =
        document.getElementById("hess-feedback");

    const checkButton =
        document.getElementById("hess-check");

    const hintButton =
        document.getElementById("hess-hint");

    const resetButton =
        document.getElementById("hess-reset");

    let adjustments = [];

    // ==================================
    // FORMATTING
    // ==================================

    function formatNumber(value) {

        const rounded =
            Math.round(value * 10) / 10;

        if (rounded === 0) {

            return "0.0";

        }

        return rounded
            .toFixed(1)
            .replace("-", "−");

    }

    function signedNumber(value) {

        return value > 0
            ? "+" + formatNumber(value)
            : formatNumber(value);

    }

    function formatCoefficient(value) {

        if (value === 1) return "";

        if (value === 0.5) return "½";

        if (value === 1.5) return "³⁄₂";

        if (value === 2.5) return "⁵⁄₂";

        return String(value);

    }

    function formatTerm(species, coefficient) {

        return formatCoefficient(coefficient) + species;

    }

    function formatSide(side) {

        const terms = Object.entries(side)

            .filter(([species, amount]) => amount > 0)

            .map(([species, amount]) => {

                return formatTerm(species, amount);

            });

        return terms.length
            ? terms.join(" + ")
            : "—";

    }

    function formatEquation(reactants, products) {

        return formatSide(reactants)
            + " → "
            + formatSide(products);

    }

    // ==================================
    // CURRENT PUZZLE
    // ==================================

    function getPuzzle() {

        return puzzles[Number(puzzleSelect.value)];

    }

    function splitNetEquation(net) {

        const reactants = {};

        const products = {};

        Object.entries(net).forEach(

            ([species, amount]) => {

                if (amount < 0) {

                    reactants[species] = Math.abs(amount);

                }

                if (amount > 0) {

                    products[species] = amount;

                }

            }

        );

        return { reactants, products };

    }

    // ==================================
    // ADJUST REACTIONS
    // ==================================

    function scaleSide(side, multiplier) {

        const scaled = {};

        Object.entries(side).forEach(

            ([species, amount]) => {

                scaled[species] = amount * multiplier;

            }

        );

        return scaled;

    }

    function getAdjustedReaction(reaction, adjustment) {

        const originalReactants =
            adjustment.reversed
                ? reaction.products
                : reaction.reactants;

        const originalProducts =
            adjustment.reversed
                ? reaction.reactants
                : reaction.products;

        return {

            reactants: scaleSide(

                originalReactants,

                adjustment.multiplier

            ),

            products: scaleSide(

                originalProducts,

                adjustment.multiplier

            ),

            enthalpy:

                reaction.enthalpy

                * adjustment.multiplier

                * (adjustment.reversed ? -1 : 1)

        };

    }

    function getAdjustedReactions() {

        return getPuzzle().reactions.map(

            (reaction, index) => {

                return getAdjustedReaction(

                    reaction,

                    adjustments[index]

                );

            }

        );

    }

    // ==================================
    // COMBINE REACTIONS
    // ==================================

    function addSide(destination, source) {

        Object.entries(source).forEach(

            ([species, amount]) => {

                destination[species] =

                    (destination[species] || 0) + amount;

            }

        );

    }

    function combineReactions(reactions) {

        const reactants = {};

        const products = {};

        let enthalpy = 0;

        reactions.forEach(reaction => {

            addSide(reactants, reaction.reactants);

            addSide(products, reaction.products);

            enthalpy += reaction.enthalpy;

        });

        const speciesList = new Set([

            ...Object.keys(reactants),

            ...Object.keys(products)

        ]);

        const net = {};

        const cancelled = {};

        speciesList.forEach(species => {

            const left = reactants[species] || 0;

            const right = products[species] || 0;

            const cancellation = Math.min(left, right);

            if (cancellation > 0) {

                cancelled[species] = cancellation;

            }

            const difference = right - left;

            if (Math.abs(difference) > 0.000001) {

                net[species] = difference;

            }

        });

        return {

            reactants,

            products,

            net,

            cancelled,

            enthalpy

        };

    }

    // ==================================
    // CANCELLATION DISPLAY
    // ==================================

    function formatCancellationSide(side, cancelled) {

        const terms = [];

        Object.entries(side).forEach(

            ([species, amount]) => {

                const cancelledAmount =
                    cancelled[species] || 0;

                const remaining =
                    amount - cancelledAmount;

                if (cancelledAmount > 0) {

                    terms.push(

                        `<del class="hess-cancelled">

                            ${formatTerm(species, cancelledAmount)}

                        </del>`

                    );

                }

                if (remaining > 0) {

                    terms.push(

                        formatTerm(species, remaining)

                    );

                }

            }

        );

        return terms.length
            ? terms.join(" + ")
            : "—";

    }

    function displayCancellation(combined) {

        const left = formatCancellationSide(

            combined.reactants,

            combined.cancelled

        );

        const right = formatCancellationSide(

            combined.products,

            combined.cancelled

        );

        const cancelledSpecies =
            Object.entries(combined.cancelled);

        let explanation = "";

        if (cancelledSpecies.length === 0) {

            explanation =

                "<p>No substances cancel yet.</p>";

        } else {

            explanation = cancelledSpecies.map(

                ([species, amount]) => {

                    return `

                        <p>

                            ${amount} mol of ${species}

                            cancels from both sides.

                        </p>

                    `;

                }

            ).join("");

        }

        cancellationDisplay.innerHTML = `

            <div class="hess-cancellation-equation">

                ${left} → ${right}

            </div>

            <div class="hess-cancellation-list">

                ${explanation}

            </div>

        `;

    }

    // ==================================
    // CREATE REACTION CONTROLS
    // ==================================

    function createReactionCards() {

        const puzzle = getPuzzle();

        reactionCards.innerHTML = puzzle.reactions.map(

            (reaction, index) => {

                const colorClass = index % 2 === 0

                    ? "hess-soft-blue"

                    : "hess-soft-pink";

                return `

                    <div class="hess-puzzle-card ${colorClass}">

                        <p>REACTION ${index + 1}</p>

                        <div class="hess-puzzle-equation">

                            <div class="hess-adjusted-equation"
                                 id="hess-equation-${index}">
                            </div>

                            <strong id="hess-energy-${index}">
                            </strong>

                        </div>

                        <div class="hess-puzzle-controls">

                            <div>

                                <label for="hess-multiplier-${index}">
                                    Multiplier
                                </label>

                                <select id="hess-multiplier-${index}"
                                        data-index="${index}"
                                        class="hess-multiplier-select">

                                    <option value="0.5">× ½</option>

                                    <option value="1" selected>× 1</option>

                                    <option value="2">× 2</option>

                                    <option value="3">× 3</option>

                                </select>

                            </div>

                            <div>

                                <label>Direction</label>

                                <button type="button"
                                        id="hess-reverse-${index}"
                                        class="hess-reverse-button"
                                        data-index="${index}"
                                        aria-pressed="false">

                                    ⇄ Forward

                                </button>

                            </div>

                        </div>

                    </div>

                `;

            }

        ).join("");

    }

    // ==================================
    // UPDATE LAB
    // ==================================

    function updateLab() {

        const puzzle = getPuzzle();

        const target = splitNetEquation(puzzle.target);

        targetEquation.textContent = formatEquation(

            target.reactants,

            target.products

        );

        const reactions = getAdjustedReactions();

        reactions.forEach((reaction, index) => {

            document.getElementById(

                `hess-equation-${index}`

            ).textContent = formatEquation(

                reaction.reactants,

                reaction.products

            );

            document.getElementById(

                `hess-energy-${index}`

            ).textContent =

                "ΔH° = "

                + signedNumber(reaction.enthalpy)

                + " kJ";

            const reverseButton = document.getElementById(

                `hess-reverse-${index}`

            );

            reverseButton.textContent =

                adjustments[index].reversed

                    ? "⇄ Reversed"

                    : "⇄ Forward";

            reverseButton.classList.toggle(

                "is-reversed",

                adjustments[index].reversed

            );

            reverseButton.setAttribute(

                "aria-pressed",

                String(adjustments[index].reversed)

            );

        });

        const combined = combineReactions(reactions);

        displayCancellation(combined);

        const net = splitNetEquation(combined.net);

        netEquation.textContent = formatEquation(

            net.reactants,

            net.products

        );

        enthalpyCalculation.textContent =

            reactions.map((reaction, index) => {

                const value = formatNumber(reaction.enthalpy);

                return index === 0

                    ? value

                    : `(${value})`;

            }).join(" + ");

        totalDisplay.textContent =

            signedNumber(combined.enthalpy) + " kJ";

    }

    // ==================================
    // CHECK TARGET EQUATION
    // ==================================

    function matchesTarget(net, target) {

        const speciesList = new Set([

            ...Object.keys(net),

            ...Object.keys(target)

        ]);

        return [...speciesList].every(species => {

            const actual = net[species] || 0;

            const expected = target[species] || 0;

            return Math.abs(actual - expected) < 0.000001;

        });

    }

    function checkReaction() {

        const puzzle = getPuzzle();

        const combined = combineReactions(

            getAdjustedReactions()

        );

        feedback.hidden = false;

        if (matchesTarget(combined.net, puzzle.target)) {

            feedback.innerHTML = `

                <h3>Correct! You matched the target reaction.</h3>

                <p>

                    Your combined equation has the correct

                    substances, physical states, and coefficients.

                </p>

                <p>

                    <strong>

                        ΔH° =

                        ${signedNumber(combined.enthalpy)} kJ

                    </strong>

                </p>

                <p>

                    ${combined.enthalpy < 0

                        ? "The overall reaction is exothermic."

                        : combined.enthalpy > 0

                            ? "The overall reaction is endothermic."

                            : "The overall enthalpy change is zero."

                    }

                </p>

            `;

        } else {

            feedback.innerHTML = `

                <h3>Not quite yet!</h3>

                <p>

                    Compare your combined equation with

                    the target reaction.

                </p>

                <p>

                    Check the direction of each reaction,

                    the coefficients, and which substances cancel.

                </p>

            `;

        }

    }

    // ==================================
    // RESET
    // ==================================

    function resetPuzzle() {

        adjustments = getPuzzle().reactions.map(() => {

            return {

                multiplier: 1,

                reversed: false

            };

        });

        feedback.hidden = true;

        feedback.innerHTML = "";

        createReactionCards();

        updateLab();

    }

    // ==================================
    // EVENT LISTENERS
    // ==================================

    reactionCards.addEventListener("change", function (event) {

        if (

            !event.target.classList.contains(

                "hess-multiplier-select"

            )

        ) return;

        const index = Number(event.target.dataset.index);

        adjustments[index].multiplier =

            Number(event.target.value);

        feedback.hidden = true;

        updateLab();

    });

    reactionCards.addEventListener("click", function (event) {

        const button = event.target.closest(

            ".hess-reverse-button"

        );

        if (!button) return;

        const index = Number(button.dataset.index);

        adjustments[index].reversed =

            !adjustments[index].reversed;

        feedback.hidden = true;

        updateLab();

    });

    puzzleSelect.addEventListener("change", resetPuzzle);

    checkButton.addEventListener("click", checkReaction);

    resetButton.addEventListener("click", resetPuzzle);

    hintButton.addEventListener("click", function () {

        feedback.hidden = false;

        feedback.innerHTML = `

            <h3>Need a little help?</h3>

            <p>${getPuzzle().hint}</p>

        `;

    });

    // Initialize the first puzzle.

    resetPuzzle();

})();
