(() => {

    let selectedSolute = "sugar";

    let selectedSolvent = "water";

    const combinations = {

        "sugar-water": {
            favorable: true,
            explanation:
                "Sugar forms favorable hydrogen bonds and dipole-dipole attractions with water."
        },

        "sugar-nonpolar": {
            favorable: false,
            explanation:
                "Polar sugar molecules do not form sufficiently favorable attractions with a typical nonpolar solvent."
        },

        "oil-water": {
            favorable: false,
            explanation:
                "Nonpolar oil does not form sufficiently favorable attractions with polar water molecules."
        },

        "oil-nonpolar": {
            favorable: true,
            explanation:
                "Oil and a compatible nonpolar solvent interact through London dispersion forces."
        },

        "salt-water": {
            favorable: true,
            explanation:
                "Ion-dipole attractions stabilize dissolved sodium and chloride ions in water."
        },

        "salt-nonpolar": {
            favorable: false,
            explanation:
                "Nonpolar solvents generally cannot stabilize separated sodium and chloride ions effectively."
        }

    };

    function beakerOutline() {

        return `

            <path
                d="M55 15 V155
                   Q55 170 70 170
                   H190 Q205 170 205 155 V15"
                fill="none"
                stroke="#806A92"
                stroke-width="3"
                stroke-linecap="round"
            />

        `;

    }

    function drawSolution(id, solute, solvent) {

        const svg = document.getElementById(id);

        if (!svg) return;

        const data =
            combinations[`${solute}-${solvent}`];

        const liquidColor =
            solvent === "water"
                ? "#DCE6F8"
                : "#FFF0CE";

        let drawing = `

            <path
                d="M55 45 H205 V155
                   Q205 170 190 170
                   H70 Q55 170 55 155 Z"
                fill="${liquidColor}"
            />

        `;

        if (solute === "oil" && solvent === "water") {

            drawing += `

                <rect
                    x="55"
                    y="45"
                    width="150"
                    height="35"
                    fill="#FFE8B5"
                />

                <text
                    x="130"
                    y="67"
                    text-anchor="middle"
                    fill="#806A52"
                    font-size="12">

                    Oil

                </text>

                <text
                    x="130"
                    y="120"
                    text-anchor="middle"
                    fill="#59466C"
                    font-size="12">

                    Water

                </text>

            `;

        } else if (data.favorable) {

            const count = solute === "salt" ? 8 : 6;

            const positions = [

                [82, 70],
                [132, 72],
                [180, 65],
                [95, 110],
                [161, 112],
                [76, 145],
                [130, 145],
                [185, 145]

            ];

            for (let i = 0; i < count; i++) {

                const [x, y] = positions[i];

                const color =
                    solute === "salt" && i % 2 === 0
                        ? "#99C5AF"
                        : "#B69BD7";

                drawing += `

                    <circle
                        cx="${x}"
                        cy="${y}"
                        r="${solute === "salt" ? 11 : 7}"
                        fill="${color}"
                    />

                `;

                if (solute === "salt") {

                    drawing += `

                        <text
                            x="${x}"
                            y="${y + 3}"
                            text-anchor="middle"
                            fill="#59466C"
                            font-size="8"
                            font-weight="bold">

                            ${i % 2 === 0 ? "Na⁺" : "Cl⁻"}

                        </text>

                    `;

                }

            }

        } else {

            for (let i = 0; i < 8; i++) {

                const x = 81 + (i % 4) * 30;

                const y = 142 + Math.floor(i / 4) * 17;

                drawing += `

                    <circle
                        cx="${x}"
                        cy="${y}"
                        r="7"
                        fill="${
                            solute === "salt" && i % 2 === 0
                                ? "#99C5AF"
                                : "#B69BD7"
                        }"
                    />

                `;

            }

        }

        drawing += beakerOutline();

        svg.innerHTML = drawing;

    }

    // Learning diagrams

    drawSolution("sugar-water-model", "sugar", "water");

    drawSolution("oil-water-model", "oil", "water");

    drawSolution("ionic-solubility-model", "salt", "water");

    // Interactive solubility explorer

    const soluteButtons =
        document.querySelectorAll(".solute-choice");

    const solventButtons =
        document.querySelectorAll(".solvent-choice");

    function updateExplorer() {

        const data =
            combinations[
                `${selectedSolute}-${selectedSolvent}`
            ];

        drawSolution(
            "solubility-explorer",
            selectedSolute,
            selectedSolvent
        );

        document.getElementById(
            "solubility-result-title"
        ).textContent = data.favorable
            ? "Favorable Interactions"
            : "Less Favorable Interactions";

        document.getElementById(
            "solubility-result-text"
        ).textContent = data.explanation;

        document.getElementById(
            "solubility-observation"
        ).classList.toggle(
            "unfavorable",
            !data.favorable
        );

        soluteButtons.forEach(button => {

            const active =
                button.dataset.solute === selectedSolute;

            button.classList.toggle("active", active);

            button.setAttribute("aria-pressed", active);

        });

        solventButtons.forEach(button => {

            const active =
                button.dataset.solvent === selectedSolvent;

            button.classList.toggle("active", active);

            button.setAttribute("aria-pressed", active);

        });

    }

    soluteButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedSolute = button.dataset.solute;

            updateExplorer();

        });

    });

    solventButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedSolvent = button.dataset.solvent;

            updateExplorer();

        });

    });

    updateExplorer();

    // Saturation mini lab

    const saturationSlider =
        document.getElementById("saturation-slider");

    function updateSaturation() {

        const amount =
            Number(saturationSlider.value);

        const dissolved = Math.min(amount, 10);

        const undissolved = Math.max(0, amount - 10);

        document.getElementById(
            "saturation-value"
        ).textContent = `${amount} units`;

        document.getElementById(
            "dissolved-count"
        ).textContent = dissolved;

        document.getElementById(
            "undissolved-count"
        ).textContent = undissolved;

        const status =
            document.getElementById("saturation-status");

        if (amount < 10) {

            status.textContent =
                "Unsaturated Solution";

        } else if (amount === 10) {

            status.textContent =
                "Saturated Solution";

        } else {

            status.textContent =
                "Saturated Solution with Undissolved Solid";

        }

        let drawing = `

            <path
                d="M55 45 H205 V155
                   Q205 170 190 170
                   H70 Q55 170 55 155 Z"
                fill="#E4D5F6"
            />

        `;

        for (let i = 0; i < dissolved; i++) {

            const x = 76 + (i % 4) * 36;

            const y =
                65 + Math.floor(i / 4) * 32;

            drawing += `

                <circle
                    cx="${x}"
                    cy="${y}"
                    r="6"
                    fill="#B69BD7"
                />

            `;

        }

        for (let i = 0; i < undissolved; i++) {

            const x = 73 + i * 12;

            drawing += `

                <rect
                    x="${x}"
                    y="157"
                    width="9"
                    height="9"
                    rx="2"
                    fill="#806A92"
                />

            `;

        }

        drawing += beakerOutline();

        document.getElementById(
            "saturation-model"
        ).innerHTML = drawing;

    }

    saturationSlider.addEventListener(
        "input",
        updateSaturation
    );

    updateSaturation();

})();