(() => {

    let step = 0;

    const titles = [
        "Count Valence Electrons",
        "Connect the Atoms",
        "Fill the Outer Atoms",
        "Complete Carbon's Octet"
    ];

    const explanations = [
        "Carbon has 4 valence electrons and each oxygen has 6. Total: 4 + 6 + 6 = 16 electrons.",

        "Place carbon in the center and connect both oxygen atoms with single bonds. This uses 4 electrons.",

        "Give each oxygen three lone pairs. All 16 electrons are used, but carbon only has 4 electrons around it.",

        "Turn one lone pair from each oxygen into a bonding pair. This creates two double bonds. Every atom now has a complete octet!"
    ];

    const diagram = document.getElementById("lewis-diagram");
    const backButton = document.getElementById("lewis-back");
    const nextButton = document.getElementById("lewis-next");

    function dot(x, y) {

        return `
            <circle cx="${x}" cy="${y}"
                r="3.5" fill="#806A92"/>
        `;

    }

    function render() {

        let drawing = "";

        if (step === 1 || step === 2) {

            drawing += `
                <path d="M83 62 H124 M176 62 H217"
                    stroke="#806A92" stroke-width="3.5"/>
            `;

        }

        if (step === 3) {

            drawing += `
                <path d="M83 56 H124 M83 68 H124
                         M176 56 H217 M176 68 H217"
                    stroke="#806A92" stroke-width="3.5"/>
            `;

        }

        drawing += `
            <g fill="#59466C" font-size="30"
                font-weight="bold" text-anchor="middle">

                <text x="61" y="72">O</text>
                <text x="150" y="72">C</text>
                <text x="239" y="72">O</text>

            </g>
        `;

        if (step === 0) {

            drawing += `
                <g fill="#806A92" font-size="14"
                    text-anchor="middle">

                    <text x="61" y="98">6 e⁻</text>
                    <text x="150" y="98">4 e⁻</text>
                    <text x="239" y="98">6 e⁻</text>

                </g>
            `;

        }

        if (step >= 2) {

            [61, 239].forEach(x => {

                drawing += dot(x - 6, 31);
                drawing += dot(x + 6, 31);

                drawing += dot(x - 6, 97);
                drawing += dot(x + 6, 97);

            });

        }

        if (step === 2) {

            drawing += dot(35, 56);
            drawing += dot(35, 68);

            drawing += dot(265, 56);
            drawing += dot(265, 68);

        }

        diagram.innerHTML = drawing;

        diagram.setAttribute(
            "aria-label",
            titles[step] + ". " + explanations[step]
        );

        document.getElementById("lewis-step-title").textContent =
            titles[step];

        document.getElementById("lewis-explanation").textContent =
            explanations[step];

        document.getElementById("lewis-step-counter").textContent =
            `Step ${step + 1} of 4`;

        const percent = (step + 1) * 25;

        document.getElementById("lewis-percent").textContent =
            `${percent}%`;

        document.getElementById("lewis-progress-fill").style.width =
            `${percent}%`;

        backButton.disabled = step === 0;

        nextButton.textContent =
            step === 3 ? "Restart Lab" : "Next Step →";

    }

    nextButton.addEventListener("click", () => {

        step = step === 3 ? 0 : step + 1;

        render();

    });

    backButton.addEventListener("click", () => {

        if (step > 0) step--;

        render();

    });

    render();

})();