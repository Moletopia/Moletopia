(() => {

    function drawBeaker(id, moles, volume) {

        const svg = document.getElementById(id);

        if (!svg) return;

        const concentration = moles / volume;

        const liquidHeight = volume * 75;

        const liquidTop = 185 - liquidHeight;

        const particleCount = Math.round(moles * 20);

        const opacity = Math.min(
            0.80,
            0.15 + concentration * 0.25
        );

        let model = `

            <path
                d="M45 ${liquidTop}
                   H195 V175
                   Q195 185 185 185
                   H55 Q45 185 45 175 Z"
                fill="#AD8BCF"
                fill-opacity="${opacity}"
            />

        `;

        const columns = Math.min(
            7,
            Math.max(1, Math.ceil(
                Math.sqrt(particleCount * 1.5)
            ))
        );

        const rows = Math.ceil(
            particleCount / columns
        );

        for (let i = 0; i < particleCount; i++) {

            const column = i % columns;

            const row = Math.floor(i / columns);

            const x =
                45 + (column + 0.5) * (150 / columns);

            const y =
                liquidTop +
                (row + 0.5) * (liquidHeight / rows);

            model += `

                <circle
                    cx="${x}"
                    cy="${y}"
                    r="4"
                    fill="#9576B8"
                />

            `;

        }

        model += `

            <path
                d="M45 15 V175
                   Q45 185 55 185
                   H185 Q195 185 195 175
                   V15"
                fill="none"
                stroke="#806A92"
                stroke-width="3"
                stroke-linecap="round"
            />

        `;

        for (let i = 1; i <= 4; i++) {

            const y = 185 - i * 37.5;

            model += `

                <line
                    x1="45"
                    y1="${y}"
                    x2="57"
                    y2="${y}"
                    stroke="#806A92"
                    stroke-width="1.5"
                />

            `;

        }

        svg.innerHTML = model;

    }

    // Learning diagrams

    drawBeaker("dilute-model", 0.25, 1.5);

    drawBeaker("concentrated-model", 0.75, 1.5);

    // Dilution diagrams

    drawBeaker("dilution-before", 1, 0.5);

    drawBeaker("dilution-after", 1, 1);

    // Interactive concentration lab

    const soluteSlider =
        document.getElementById("solute-slider");

    const volumeSlider =
        document.getElementById("volume-slider");

    function updateConcentration() {

        const moles = Number(soluteSlider.value);

        const volume = Number(volumeSlider.value);

        const molarity = moles / volume;

        document.getElementById("solute-value").textContent =
            `${moles.toFixed(2)} mol`;

        document.getElementById("solution-volume-value").textContent =
            `${volume.toFixed(2)} L`;

        document.getElementById("molarity-value").textContent =
            `${molarity.toFixed(2)} M`;

        document.getElementById("molarity-calculation").textContent =
            `${moles.toFixed(2)} mol ÷ ${volume.toFixed(2)} L`;

        drawBeaker(
            "concentration-beaker",
            moles,
            volume
        );

    }

    soluteSlider.addEventListener(
        "input",
        updateConcentration
    );

    volumeSlider.addEventListener(
        "input",
        updateConcentration
    );

    updateConcentration();

})();