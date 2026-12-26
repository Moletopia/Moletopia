(() => {

    // Generate electromagnetic spectrum

    const spectrumDiagram =
        document.getElementById("electromagnetic-diagram");

    const spectrumRegions = [

        ["Radio", "#D8EEDB"],
        ["Microwave", "#DCE6F8"],
        ["Infrared", "#E4D5F6"],
        ["Visible", "#FFF7F0"],
        ["Ultraviolet", "#F8D4E1"],
        ["X-ray", "#FFE8B5"],
        ["Gamma", "#D8CFEB"]

    ];

    function drawSpectrum() {

        if (!spectrumDiagram) return;

        let drawing = "";

        spectrumRegions.forEach(([name, color], index) => {

            const x = 6 + index * 99;

            drawing += `

                <rect
                    x="${x}"
                    y="10"
                    width="93"
                    height="125"
                    rx="10"
                    fill="${color}"
                />

            `;

            let wave = "";

            const cycles = 0.5 + index * 0.65;

            for (let i = 0; i <= 100; i++) {

                const waveX = x + 7 + i / 100 * 79;

                const waveY =
                    62 - 23 * Math.sin(
                        i / 100 * Math.PI * 2 * cycles
                    );

                wave +=
                    `${i === 0 ? "M" : "L"}${waveX},${waveY} `;

            }

            drawing += `

                <path
                    d="${wave}"
                    stroke="#806A92"
                    stroke-width="2"
                    fill="none"
                />

                <text
                    x="${x + 46.5}"
                    y="115"
                    text-anchor="middle"
                    font-size="12"
                    fill="#59466C"
                    font-weight="bold">

                    ${name}

                </text>

            `;

        });

        drawing += `

            <line x1="15" y1="151"
                x2="680" y2="151"
                stroke="#806A92"
                stroke-width="2"/>

            <path d="M673 145 L682 151 L673 157"
                stroke="#806A92"
                fill="none"/>

            <text x="350" y="170"
                text-anchor="middle"
                fill="#59466C"
                font-size="14">

                Increasing frequency and energy

            </text>

            <line x1="680" y1="191"
                x2="15" y2="191"
                stroke="#806A92"
                stroke-width="2"/>

            <path d="M22 185 L13 191 L22 197"
                stroke="#806A92"
                fill="none"/>

            <text x="350" y="213"
                text-anchor="middle"
                fill="#59466C"
                font-size="14">

                Increasing wavelength

            </text>

        `;

        spectrumDiagram.innerHTML = drawing;

    }

    drawSpectrum();

    // Light Explorer

    const wavelengthSlider =
        document.getElementById("light-wavelength");

    const lightWave =
        document.getElementById("light-wave");

    const speedOfLight = 3.00e8;

    const planckConstant = 6.626e-34;

    function wavelengthColor(wavelength) {

        if (wavelength < 450) return "#9476D7";

        if (wavelength < 495) return "#6F9CE5";

        if (wavelength < 570) return "#72B690";

        if (wavelength < 590) return "#DDBB58";

        if (wavelength < 620) return "#E5A064";

        return "#D97886";

    }

    function scientificNotation(value) {

        const exponent =
            Math.floor(Math.log10(value));

        const coefficient =
            value / Math.pow(10, exponent);

        const superscripts = {

            "-": "⁻",
            "0": "⁰",
            "1": "¹",
            "2": "²",
            "3": "³",
            "4": "⁴",
            "5": "⁵",
            "6": "⁶",
            "7": "⁷",
            "8": "⁸",
            "9": "⁹"

        };

        const exponentText =
            String(exponent)
                .split("")
                .map(character => superscripts[character])
                .join("");

        return `${coefficient.toFixed(2)} × 10${exponentText}`;

    }

    function updateLight() {

        const wavelength =
            Number(wavelengthSlider.value);

        const wavelengthMeters =
            wavelength * 1e-9;

        const frequency =
            speedOfLight / wavelengthMeters;

        const energy =
            planckConstant * frequency;

        document.getElementById(
            "wavelength-value"
        ).textContent = `${wavelength} nm`;

        document.getElementById(
            "frequency-result"
        ).textContent = scientificNotation(frequency);

        document.getElementById(
            "energy-result"
        ).textContent = scientificNotation(energy);

        document.getElementById(
            "spectrum-marker"
        ).style.left =
            `${(wavelength - 380) / 370 * 100}%`;

        const cycles = 750 / wavelength * 3;

        let wavePath = "";

        for (let i = 0; i <= 250; i++) {

            const x = 15 + i / 250 * 470;

            const y =
                60 - 32 * Math.sin(
                    i / 250 * Math.PI * 2 * cycles
                );

            wavePath +=
                `${i === 0 ? "M" : "L"}${x},${y} `;

        }

        lightWave.innerHTML = `

            <line
                x1="10" y1="60"
                x2="490" y2="60"
                stroke="#D5C8DD"
                stroke-dasharray="5 5"
            />

            <path
                d="${wavePath}"
                stroke="${wavelengthColor(wavelength)}"
                stroke-width="3.5"
                stroke-linecap="round"
                fill="none"
            />

        `;

    }

    wavelengthSlider.addEventListener(
        "input",
        updateLight
    );

    updateLight();

})();