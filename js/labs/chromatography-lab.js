(() => {

    const slider =
        document.getElementById("solvent-slider");

    const explorer =
        document.getElementById("chromatography-explorer");

    const solventButtons =
        document.querySelectorAll(".solvent-option");

    const resetButton =
        document.getElementById("chromatography-reset");

    let selectedSolvent = "less-polar";

    const retentionFactors = {

        "less-polar": [0.15, 0.35, 0.75],

        "more-polar": [0.45, 0.65, 0.85]

    };

    const soluteColors = [

        "#99C5AF",
        "#E7A8B8",
        "#B69BD7"

    ];

    function updateChromatography() {

        const progress = Number(slider.value);

        const solventDistance = progress * 0.08;

        const factors =
            retentionFactors[selectedSolvent];

        document.getElementById(
            "solvent-progress"
        ).textContent = `${progress}%`;

        document.getElementById(
            "solvent-front-distance"
        ).textContent = `${solventDistance.toFixed(2)} cm`;

        const distanceIds = [

            "solute-a-distance",
            "solute-b-distance",
            "solute-c-distance"

        ];

        factors.forEach((factor, index) => {

            const distance = solventDistance * factor;

            document.getElementById(
                distanceIds[index]
            ).textContent = `${distance.toFixed(2)} cm`;

        });

        const origin = 200;

        const solventFront =
            origin - progress * 1.65;

        let drawing = `

            <rect
                x="78"
                y="10"
                width="124"
                height="220"
                rx="6"
                fill="#FFF7F0"
                stroke="#C4B0CF"
                stroke-width="1.5"
            />

            <rect
                x="55"
                y="215"
                width="170"
                height="25"
                rx="5"
                fill="#DCE6F8"
                opacity="0.8"
            />

            <rect
                x="79"
                y="${solventFront}"
                width="122"
                height="${230 - solventFront}"
                fill="#DCE6F8"
                opacity="0.3"
            />

            <line
                x1="79"
                y1="${origin}"
                x2="201"
                y2="${origin}"
                stroke="#806A92"
                stroke-dasharray="4 4"
            />

        `;

        if (progress > 0) {

            drawing += `

                <line
                    x1="79"
                    y1="${solventFront}"
                    x2="201"
                    y2="${solventFront}"
                    stroke="#806A92"
                    stroke-dasharray="4 4"
                />

                <text
                    x="207"
                    y="${solventFront + 4}"
                    fill="#806A92"
                    font-size="10">

                    Front

                </text>

            `;

        }

        if (progress === 0) {

            drawing += `

                <ellipse
                    cx="140"
                    cy="${origin}"
                    rx="13"
                    ry="8"
                    fill="#806A92"
                />

            `;

        } else {

            factors.forEach((factor, index) => {

                const position =
                    origin - progress * 1.65 * factor;

                drawing += `

                    <ellipse
                        cx="140"
                        cy="${position}"
                        rx="13"
                        ry="8"
                        fill="${soluteColors[index]}"
                        opacity="0.9"
                    />

                `;

            });

        }

        drawing += `

            <text
                x="207"
                y="204"
                font-size="10"
                fill="#59466C">

                Origin

            </text>

        `;

        explorer.innerHTML = drawing;

        const observation =
            document.getElementById(
                "chromatography-observation"
            );

        if (progress === 0) {

            observation.textContent =
                "The mixture begins at the origin line.";

        } else if (selectedSolvent === "less-polar") {

            observation.textContent =
                "In this model, solute A is retained most strongly and travels the shortest distance.";

        } else {

            observation.textContent =
                "The more polar solvent interacts more favorably with these hypothetical solutes, allowing them to travel farther.";

        }

    }

    solventButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedSolvent = button.dataset.solvent;

            solventButtons.forEach(option => {

                const active = option === button;

                option.classList.toggle("active", active);

                option.setAttribute("aria-pressed", active);

            });

            updateChromatography();

        });

    });

    slider.addEventListener(
        "input",
        updateChromatography
    );

    resetButton.addEventListener("click", () => {

        slider.value = 0;

        updateChromatography();

    });

    solventButtons.forEach(button => {

        button.setAttribute(
            "aria-pressed",
            button.dataset.solvent === selectedSolvent
        );

    });

    updateChromatography();

})();