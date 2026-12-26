(() => {

    const spreadParticles = [
        [35, 35], [115, 30],
        [210, 35], [260, 70],
        [45, 125], [125, 90],
        [190, 145], [265, 140]
    ];

    const coldParticles = [
        [65, 40], [90, 53],
        [210, 38], [235, 51],
        [65, 115], [90, 128],
        [205, 112], [230, 125]
    ];

    const compressedParticles = [
        [105, 35], [150, 35],
        [195, 35], [125, 85],
        [175, 85], [105, 135],
        [150, 135], [195, 135]
    ];

    function drawGas(svg, particles, radius, compressed, attractions) {

        if (!svg) return;

        let drawing = `
            <rect
                x="${compressed ? 85 : 10}"
                y="10"
                width="${compressed ? 130 : 280}"
                height="160"
                rx="14"
                fill="#FFF7F0"
                stroke="#B69BD7"
                stroke-width="2"
            />
        `;

        if (attractions) {

            for (let i = 0; i < particles.length; i += 2) {

                drawing += `
                    <line
                        x1="${particles[i][0]}"
                        y1="${particles[i][1]}"
                        x2="${particles[i + 1][0]}"
                        y2="${particles[i + 1][1]}"
                        stroke="#9879B6"
                        stroke-width="2"
                        stroke-dasharray="4 4"
                    />
                `;

            }

        }

        particles.forEach(([x, y]) => {

            drawing += `
                <circle
                    cx="${x}"
                    cy="${y}"
                    r="${radius}"
                    fill="#B69BD7"
                    stroke="#9175B0"
                    stroke-width="1.5"
                />
            `;

        });

        svg.innerHTML = drawing;

    }

    drawGas(
        document.getElementById("ideal-model"),
        spreadParticles,
        4,
        false,
        false
    );

    drawGas(
        document.getElementById("real-model"),
        coldParticles,
        9,
        false,
        true
    );

    const explorer =
        document.getElementById("gas-explorer");

    const title =
        document.getElementById("gas-observation-title");

    const description =
        document.getElementById("gas-observation-text");

    const buttons =
        document.querySelectorAll(".gas-condition");

    function updateGas(condition) {

        if (condition === "ideal") {

            drawGas(explorer, spreadParticles, 9, false, false);

            title.textContent = "Nearly Ideal Behavior";

            description.textContent =
                "At high temperature and low pressure, intermolecular attractions and particle volume have less effect on gas behavior.";

        } else if (condition === "cold") {

            drawGas(explorer, coldParticles, 9, false, true);

            title.textContent = "Intermolecular Attractions";

            description.textContent =
                "Lower average kinetic energy makes intermolecular attractions more significant. Measured pressure can be lower than predicted.";

        } else {

            drawGas(explorer, compressedParticles, 9, true, false);

            title.textContent = "Particle Volume Matters";

            description.textContent =
                "At very high pressure, the volume occupied by gas particles becomes significant. Measured pressure can be higher than predicted.";

        }

        buttons.forEach(button => {

            const active =
                button.dataset.condition === condition;

            button.classList.toggle("active", active);

            button.setAttribute("aria-pressed", active);

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            updateGas(button.dataset.condition);

        });

    });

    updateGas("ideal");

})();