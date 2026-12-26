(() => {

    const solutionData = {

        NaCl: {

            particles: [
                "Na⁺", "Cl⁻", "Cl⁻",
                "Na⁺", "Na⁺", "Cl⁻"
            ],

            equation:
                "NaCl(s) → Na⁺(aq) + Cl⁻(aq)",

            explanation:
                "Each formula unit of NaCl dissociates into one sodium ion and one chloride ion."

        },

        CaCl2: {

            particles: [
                "Cl⁻", "Ca²⁺", "Cl⁻",
                "Cl⁻", "Cl⁻", "Ca²⁺",
                "Ca²⁺", "Cl⁻", "Cl⁻"
            ],

            equation:
                "CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)",

            explanation:
                "Each formula unit of CaCl₂ dissociates into one calcium ion and two chloride ions."

        },

        glucose: {

            particles: [
                "C₆H₁₂O₆",
                "C₆H₁₂O₆",
                "C₆H₁₂O₆"
            ],

            equation:
                "C₆H₁₂O₆(s) → C₆H₁₂O₆(aq)",

            explanation:
                "Glucose dissolves as intact molecules without producing ions."

        }

    };

    // Draw solution particle diagrams

    function drawSolution(id, solute) {

        const svg = document.getElementById(id);

        if (!svg) return;

        const particles = solutionData[solute].particles;

        let drawing = `

            <rect
                x="10"
                y="10"
                width="280"
                height="160"
                rx="14"
                fill="#EAF0FA"
                stroke="#C4D4EB"
                stroke-width="1.5"
            />

        `;

        const positions = [

            [52, 42],
            [153, 35],
            [248, 48],

            [65, 91],
            [151, 84],
            [233, 99],

            [43, 142],
            [141, 138],
            [254, 144]

        ];

        particles.forEach((particle, index) => {

            if (solute === "glucose") {

                const moleculePositions = [
                    [70, 48],
                    [210, 86],
                    [88, 132]
                ];

                const [x, y] = moleculePositions[index];

                drawing += `

                    <rect
                        x="${x - 42}"
                        y="${y - 18}"
                        width="84"
                        height="36"
                        rx="18"
                        fill="#E4D5F6"
                        stroke="#B69BD7"
                        stroke-width="1.5"
                    />

                    <text
                        x="${x}"
                        y="${y + 4}"
                        text-anchor="middle"
                        fill="#59466C"
                        font-size="13"
                        font-weight="bold">

                        ${particle}

                    </text>

                `;

            } else {

                const [x, y] = positions[index];

                const anion = particle === "Cl⁻";

                drawing += `

                    <circle
                        cx="${x}"
                        cy="${y}"
                        r="${anion ? 18 : 15}"
                        fill="${anion ? "#E4D5F6" : "#D8EEDB"}"
                        stroke="${anion ? "#A98BCB" : "#88B497"}"
                        stroke-width="1.5"
                    />

                    <text
                        x="${x}"
                        y="${y + 4}"
                        text-anchor="middle"
                        fill="#59466C"
                        font-size="12"
                        font-weight="bold">

                        ${particle}

                    </text>

                `;

            }

        });

        svg.innerHTML = drawing;

    }

    // Draw hydration models

    function drawHydration(id, positive) {

        const svg = document.getElementById(id);

        if (!svg) return;

        let drawing = `

            <circle
                cx="110"
                cy="110"
                r="24"
                fill="${positive ? "#D8EEDB" : "#E4D5F6"}"
                stroke="#A795B8"
                stroke-width="2"
            />

            <text
                x="110"
                y="115"
                fill="#59466C"
                font-size="16"
                font-weight="bold"
                text-anchor="middle">

                ${positive ? "Na⁺" : "Cl⁻"}

            </text>

        `;

        [0, 90, 180, 270].forEach(angle => {

            const oxygenY = positive ? -51 : -75;

            const hydrogenY = positive ? -65 : -61;

            drawing += `

                <g transform="translate(110 110) rotate(${angle})">

                    <line
                        x1="0"
                        y1="${oxygenY}"
                        x2="-15"
                        y2="${hydrogenY}"
                        stroke="#B4A3C4"
                        stroke-width="5"
                        stroke-linecap="round"
                    />

                    <line
                        x1="0"
                        y1="${oxygenY}"
                        x2="15"
                        y2="${hydrogenY}"
                        stroke="#B4A3C4"
                        stroke-width="5"
                        stroke-linecap="round"
                    />

                    <circle
                        cx="0"
                        cy="${oxygenY}"
                        r="12"
                        fill="#E7A8B8"
                        stroke="#C995A5"
                    />

                    <circle
                        cx="-15"
                        cy="${hydrogenY}"
                        r="8"
                        fill="#FFFFFF"
                        stroke="#B4A3C4"
                    />

                    <circle
                        cx="15"
                        cy="${hydrogenY}"
                        r="8"
                        fill="#FFFFFF"
                        stroke="#B4A3C4"
                    />

                </g>

            `;

        });

        svg.innerHTML = drawing;

    }

    // Learning diagrams

    drawSolution("ionic-solution-model", "NaCl");

    drawSolution("molecular-solution-model", "glucose");

    drawHydration("cation-hydration", true);

    drawHydration("anion-hydration", false);

    drawSolution("particle-example-model", "CaCl2");

    // Interactive lab

    const buttons =
        document.querySelectorAll(".particle-select");

    function updateExplorer(solute) {

        const data = solutionData[solute];

        drawSolution(
            "solution-particle-explorer",
            solute
        );

        document.getElementById(
            "particle-equation"
        ).textContent = data.equation;

        document.getElementById(
            "dissolved-particle-count"
        ).textContent = data.particles.length;

        document.getElementById(
            "particle-explanation"
        ).textContent = data.explanation;

        buttons.forEach(button => {

            const active =
                button.dataset.solute === solute;

            button.classList.toggle("active", active);

            button.setAttribute("aria-pressed", active);

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            updateExplorer(button.dataset.solute);

        });

    });

    updateExplorer("NaCl");

})();