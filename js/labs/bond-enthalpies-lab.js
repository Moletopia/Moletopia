
(function () {

    // ==================================
    // BOND ENTHALPY DATA
    // ==================================

    const bondEnergies = {

        "H–H": 436,
        "Cl–Cl": 243,
        "H–Cl": 431,
        "C–H": 413,
        "C–C": 347,
        "C=C": 614,
        "C≡C": 839,
        "O–H": 463,
        "O=O": 498,
        "C–O": 358,
        "C=O (in CO₂)": 799,
        "N–H": 391,
        "N≡N": 945

    };

    // ==================================
    // REFERENCE TABLE
    // ==================================

    const referenceBody =
        document.getElementById("bond-reference-body");

    const maximumEnergy =
        Math.max(...Object.values(bondEnergies));

    Object.entries(bondEnergies).forEach(([bond, energy]) => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${bond}</td>

            <td>${energy}</td>

            <td>

                <div class="bond-strength-track">

                    <div class="bond-strength-fill"
                         style="width: ${energy / maximumEnergy * 100}%">
                    </div>

                </div>

            </td>

        `;

        referenceBody.appendChild(row);

    });

    // ==================================
    // SVG HELPER
    // ==================================

    const SVG_NS = "http://www.w3.org/2000/svg";

    function createSVG(tag, attributes) {

        const element =
            document.createElementNS(SVG_NS, tag);

        Object.entries(attributes).forEach(([key, value]) => {

            element.setAttribute(key, value);

        });

        return element;

    }

    // ==================================
    // ATOM STYLES
    // ==================================

    const atomStyles = {

        H: {
            radius: 11,
            className: "bond-atom-h"
        },

        C: {
            radius: 15,
            className: "bond-atom-c"
        },

        O: {
            radius: 14,
            className: "bond-atom-o"
        },

        Cl: {
            radius: 16,
            className: "bond-atom-cl"
        },

        N: {
            radius: 15,
            className: "bond-atom-n"
        }

    };

    // ==================================
    // DRAW AN ATOM
    // ==================================

    function drawAtom(parent, symbol, x, y) {

        const style = atomStyles[symbol];

        const circle = createSVG("circle", {

            cx: x,
            cy: y,
            r: style.radius,
            class: style.className

        });

        parent.appendChild(circle);

        const label = createSVG("text", {

            x: x,
            y: y + 4,
            class: "bond-atom-label"

        });

        label.style.fontSize =
            symbol === "H" ? "11px" : "13px";

        label.textContent = symbol;

        parent.appendChild(label);

    }

    // ==================================
    // DRAW A BOND
    // ==================================

    function drawBond(parent, atomA, atomB, order) {

        const x1 = atomA[1];
        const y1 = atomA[2];

        const x2 = atomB[1];
        const y2 = atomB[2];

        const dx = x2 - x1;
        const dy = y2 - y1;

        const length = Math.hypot(dx, dy);

        if (length === 0) return;

        // Find a direction perpendicular to the bond.
        // This keeps double and triple bonds parallel.

        const perpendicularX = -dy / length;

        const perpendicularY = dx / length;

        for (let i = 0; i < order; i++) {

            const offset =
                (i - (order - 1) / 2) * 6;

            const line = createSVG("line", {

                x1: x1 + perpendicularX * offset,
                y1: y1 + perpendicularY * offset,

                x2: x2 + perpendicularX * offset,
                y2: y2 + perpendicularY * offset,

                class: "bond-line"

            });

            parent.appendChild(line);

        }

    }

    // ==================================
    // DRAW A COMPLETE MOLECULE
    // ==================================

    function drawMolecule(parent, atoms, bonds) {

        const group = createSVG("g", {});

        // Draw bonds first so their ends sit
        // underneath the atom circles.

        bonds.forEach(([first, second, order]) => {

            drawBond(

                group,
                atoms[first],
                atoms[second],
                order

            );

        });

        atoms.forEach(([symbol, x, y]) => {

            drawAtom(group, symbol, x, y);

        });

        parent.appendChild(group);

    }

    // ==================================
    // REUSABLE MOLECULAR STRUCTURES
    // ==================================

    function diatomic(first, second, x, y, order = 1) {

        return {

            atoms: [

                [first, x - 23, y],
                [second, x + 23, y]

            ],

            bonds: [[0, 1, order]]

        };

    }

    function water(x, y) {

        return {

            atoms: [

                ["O", x, y],

                ["H", x - 27, y + 23],

                ["H", x + 27, y + 23]

            ],

            bonds: [

                [0, 1, 1],
                [0, 2, 1]

            ]

        };

    }

    function methane(x, y) {

        return {

            atoms: [

                ["C", x, y],

                ["H", x - 34, y],
                ["H", x + 34, y],

                ["H", x, y - 34],
                ["H", x, y + 34]

            ],

            bonds: [

                [0, 1, 1],
                [0, 2, 1],
                [0, 3, 1],
                [0, 4, 1]

            ]

        };

    }

    function carbonDioxide(x, y) {

        return {

            atoms: [

                ["O", x - 42, y],

                ["C", x, y],

                ["O", x + 42, y]

            ],

            bonds: [

                [0, 1, 2],
                [1, 2, 2]

            ]

        };

    }

    // ==================================
    // REACTION DATA
    // ==================================

    const reactions = {

        hcl: {

            equation:
                "H<sub>2</sub>(g) + Cl<sub>2</sub>(g) → 2HCl(g)",

            reactants: [

                diatomic("H", "H", 81, 48),

                diatomic("Cl", "Cl", 81, 128)

            ],

            products: [

                diatomic("H", "Cl", 259, 48),

                diatomic("H", "Cl", 259, 128)

            ],

            broken: [

                ["H–H", 1],

                ["Cl–Cl", 1]

            ],

            formed: [

                ["H–Cl", 2]

            ]

        },

        water: {

            equation:
                "2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(g)",

            reactants: [

                diatomic("H", "H", 81, 32),

                diatomic("H", "H", 81, 85),

                diatomic("O", "O", 81, 139, 2)

            ],

            products: [

                water(259, 35),

                water(259, 112)

            ],

            broken: [

                ["H–H", 2],

                ["O=O", 1]

            ],

            formed: [

                ["O–H", 4]

            ]

        },

        nitrogen: {

            equation:
                "N<sub>2</sub>(g) → 2N(g)",

            reactants: [

                diatomic("N", "N", 81, 89, 3)

            ],

            products: [

                {

                    atoms: [

                        ["N", 222, 89],

                        ["N", 296, 89]

                    ],

                    bonds: []

                }

            ],

            broken: [

                ["N≡N", 1]

            ],

            formed: []

        }

    };

    // ==================================
    // DRAW MOLECULE COLLECTION
    // ==================================

    function drawCollection(parent, molecules) {

        parent.replaceChildren();

        molecules.forEach(molecule => {

            drawMolecule(

                parent,

                molecule.atoms,

                molecule.bonds

            );

        });

    }

    // ==================================
    // METHANE WORKED EXAMPLE
    // ==================================

    const methaneReactants =
        document.getElementById("bond-methane-reactants");

    const methaneProducts =
        document.getElementById("bond-methane-products");

    drawCollection(methaneReactants, [

        methane(81, 53),

        diatomic("O", "O", 81, 125, 2),

        diatomic("O", "O", 81, 170, 2)

    ]);

    drawCollection(methaneProducts, [

        carbonDioxide(259, 30),

        water(259, 80),

        water(259, 146)

    ]);

    // ==================================
    // INTERACTIVE LAB ELEMENTS
    // ==================================

    const reactionSelect =
        document.getElementById("bond-reaction-select");

    const equation =
        document.getElementById("bond-lab-equation");

    const reactantGroup =
        document.getElementById("bond-reactant-molecules");

    const productGroup =
        document.getElementById("bond-product-molecules");

    const reactantPanel =
        document.getElementById("bond-reactant-panel");

    const productPanel =
        document.getElementById("bond-product-panel");

    const brokenList =
        document.getElementById("bond-broken-list");

    const formedList =
        document.getElementById("bond-formed-list");

    const brokenTotal =
        document.getElementById("bond-broken-total");

    const formedTotal =
        document.getElementById("bond-formed-total");

    const finalResult =
        document.getElementById("bond-final-result");

    const calculation =
        document.getElementById("bond-lab-calculation");

    const deltaValue =
        document.getElementById("bond-delta-value");

    const reactionType =
        document.getElementById("bond-reaction-type");

    const explanation =
        document.getElementById("bond-lab-explanation");

    const nextButton =
        document.getElementById("bond-next");

    const resetButton =
        document.getElementById("bond-reset");

    let stage = 0;

    // ==================================
    // CALCULATE TOTAL BOND ENERGY
    // ==================================

    function calculateTotal(bonds) {

        return bonds.reduce((total, [bond, count]) => {

            return total + bondEnergies[bond] * count;

        }, 0);

    }

    // ==================================
    // DISPLAY BOND CALCULATIONS
    // ==================================

    function displayBondList(element, bonds) {

        if (bonds.length === 0) {

            element.innerHTML = "<p>No new bonds</p>";

            return;

        }

        element.innerHTML = bonds.map(([bond, count]) => {

            const energy = bondEnergies[bond];

            return `

                <div class="bond-energy-row">

                    <p>

                        <strong>${count} × ${bond}</strong>

                    </p>

                    <p>

                        ${count} × ${energy}
                        = ${count * energy} kJ

                    </p>

                </div>

            `;

        }).join("");

    }

    function signedEnergy(value) {

        if (value === 0) return "0 kJ";

        return (

            (value > 0 ? "+" : "−") +

            Math.abs(value).toLocaleString("en-US") +

            " kJ"

        );

    }

    // ==================================
    // UPDATE LAB
    // ==================================

    function updateLab() {

        const reaction = reactions[reactionSelect.value];

        const broken = calculateTotal(reaction.broken);

        const formed = calculateTotal(reaction.formed);

        const delta = broken - formed;

        equation.innerHTML = reaction.equation;

        // Highlight the current calculation.

        reactantPanel.setAttribute(

            "stroke",

            stage === 1 ? "#6085B7" : "#DCE8FA"

        );

        reactantPanel.setAttribute(

            "stroke-width",

            stage === 1 ? "2" : "1"

        );

        productPanel.setAttribute(

            "stroke",

            stage === 2 ? "#C7758D" : "#FAD4E2"

        );

        productPanel.setAttribute(

            "stroke-width",

            stage === 2 ? "2" : "1"

        );

        // Step 1: Bonds broken.

        if (stage >= 1) {

            displayBondList(brokenList, reaction.broken);

            brokenTotal.textContent = signedEnergy(broken);

        } else {

            brokenList.innerHTML =
                "<p>Not calculated yet</p>";

            brokenTotal.textContent = "";

        }

        // Step 2: Bonds formed.

        if (stage >= 2) {

            displayBondList(formedList, reaction.formed);

            formedTotal.textContent = signedEnergy(-formed);

        } else {

            formedList.innerHTML =
                "<p>Not calculated yet</p>";

            formedTotal.textContent = "";

        }

        // Step 3: Reaction enthalpy.

        finalResult.hidden = stage < 3;

        if (stage === 3) {

            calculation.textContent =

                `ΔH ≈ ${broken} − ${formed}`;

            deltaValue.textContent = signedEnergy(delta);

            if (delta < 0) {

                reactionType.textContent = "Exothermic";

                reactionType.style.color = "#AD526D";

                explanation.textContent =

                    "More energy is released forming bonds " +

                    "than is required to break bonds.";

            } else if (delta > 0) {

                reactionType.textContent = "Endothermic";

                reactionType.style.color = "#476A9B";

                explanation.textContent =

                    "More energy is required to break bonds " +

                    "than is released forming bonds.";

            } else {

                reactionType.textContent =
                    "No estimated enthalpy change";

                reactionType.style.color = "#59466C";

                explanation.textContent =

                    "The calculated energy required and " +

                    "energy released are equal.";

            }

        }

        const buttonLabels = [

            "Count Bonds Broken",

            "Count Bonds Formed",

            "Calculate Reaction Enthalpy",

            "Calculation Complete"

        ];

        nextButton.textContent = buttonLabels[stage];

        nextButton.disabled = stage === 3;

    }

    // ==================================
    // LOAD A REACTION
    // ==================================

    function loadReaction() {

        const reaction = reactions[reactionSelect.value];

        stage = 0;

        drawCollection(

            reactantGroup,

            reaction.reactants

        );

        drawCollection(

            productGroup,

            reaction.products

        );

        updateLab();

    }

    // ==================================
    // EVENT LISTENERS
    // ==================================

    reactionSelect.addEventListener("change", loadReaction);

    nextButton.addEventListener("click", function () {

        if (stage < 3) {

            stage++;

            updateLab();

        }

    });

    resetButton.addEventListener("click", function () {

        reactionSelect.value = "hcl";

        loadReaction();

    });

    // Initialize the lab.

    loadReaction();

})();
