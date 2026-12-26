(() => {

    const h = 6.626e-34;

    const c = 3.00e8;

    const workFunction = 4.00e-19;

    function drawPhotoelectric(id, sufficient, wavelength) {

        const svg = document.getElementById(id);

        if (!svg) return;

        let drawing = `

            <rect
                x="20"
                y="125"
                width="280"
                height="45"
                rx="9"
                fill="#DCE6F8"
                stroke="#A8BEDA"
                stroke-width="1.5"
            />

        `;

        [50, 105, 160, 215, 270].forEach(x => {

            if (sufficient && x === 160) {

                drawing += `

                    <circle
                        cx="160"
                        cy="147"
                        r="12"
                        stroke="#B69BD7"
                        stroke-dasharray="3 3"
                        fill="none"
                    />

                `;

            } else {

                drawing += `

                    <circle
                        cx="${x}"
                        cy="147"
                        r="12"
                        fill="#B69BD7"
                    />

                    <text
                        x="${x}"
                        y="151"
                        fill="#59466C"
                        font-size="11"
                        text-anchor="middle">

                        e⁻

                    </text>

                `;

            }

        });

        let wave = "";

        const cycles = 750 / wavelength * 2.5;

        const color =
            sufficient ? "#A88CCB" : "#D97886";

        for (let i = 0; i <= 100; i++) {

            const t = i / 100;

            const x =
    65 + t * 95 +
    6 * (1 - t) * Math.sin(t * cycles * Math.PI * 2);

const y = 32 + t * 93;
            wave += `${i === 0 ? "M" : "L"}${x},${y} `;

        }

        drawing += `

            <path
                d="${wave}"
                fill="none"
                stroke="${color}"
                stroke-width="3"
            />

            <path
               d="M148 123 L160 125 L158 113"
stroke-linecap="round"
stroke-linejoin="round"
                fill="none"
                stroke="${color}"
                stroke-width="2"
            />

            <text
                x="15"
                y="15"
                fill="#59466C"
                font-size="12">

                Incoming photon

            </text>

            <text
                x="15"
                y="29"
                fill="#806A92"
                font-size="11">

                ${sufficient ? "Sufficient energy" : "Insufficient energy"}

            </text>

            <text
                x="160"
                y="184"
                font-size="11"
                text-anchor="middle"
                fill="#59466C">

                Metal surface

            </text>

        `;

        if (sufficient) {

            drawing += `

                <path
                    d="M160 125 L216 60
                       M205 64 L216 60 L216 72"
                    fill="none"
                    stroke="#806A92"
                    stroke-width="2"
                />

                <circle
                    cx="226"
                    cy="44"
                    r="13"
                    fill="#D8EEDB"
                    stroke="#8AB899"
                    stroke-width="1.5"
                />

                <text
                    x="226"
                    y="48"
                    font-size="12"
                    fill="#59466C"
                    text-anchor="middle">

                    e⁻

                </text>

                <text
                    x="244"
                    y="33"
                    font-size="10"
                    fill="#59466C">

                    Ejected

                </text>

                <text
                    x="244"
                    y="46"
                    font-size="10"
                    fill="#59466C">

                    electron

                </text>

            `;

        }

        svg.innerHTML = drawing;

    }

    // Learning diagrams

    drawPhotoelectric(
        "photoelectric-intro-model",
        true,
        400
    );

    drawPhotoelectric(
        "below-threshold-model",
        false,
        700
    );

    drawPhotoelectric(
        "above-threshold-model",
        true,
        350
    );

    // Interactive lab

    const wavelengthSlider =
        document.getElementById("photo-wavelength");

    const intensitySlider =
        document.getElementById("photo-intensity");

    function scientificNotation(value) {

        if (value <= 0) return "0 J";

        const exponent =
            Math.floor(Math.log10(value));

        const coefficient =
            value / Math.pow(10, exponent);

        const symbols = {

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
                .map(character => symbols[character])
                .join("");

        return `${coefficient.toFixed(2)} × 10${exponentText} J`;

    }

    function updatePhotoelectric() {

        const wavelength =
            Number(wavelengthSlider.value);

        const intensity =
            Number(intensitySlider.value);

        const wavelengthMeters =
            wavelength * 1e-9;

        const photonEnergy =
            h * c / wavelengthMeters;

        const sufficient =
            photonEnergy >= workFunction;

        const kineticEnergy =
            Math.max(0, photonEnergy - workFunction);

        document.getElementById(
            "photo-wavelength-value"
        ).textContent =
            `${wavelength} nm`;

        document.getElementById(
            "photo-intensity-value"
        ).textContent =
            `${intensity * 20}%`;

        document.getElementById(
            "photo-photon-energy"
        ).textContent =
            scientificNotation(photonEnergy);

        drawPhotoelectric(
            "photoelectric-explorer",
            sufficient,
            wavelength
        );

        const observation =
            document.getElementById(
                "photoelectric-observation"
            );

        observation.classList.toggle(
            "no-emission",
            !sufficient
        );

        document.getElementById(
            "photo-emission-status"
        ).textContent = sufficient
            ? "Electron Ejection"
            : "No Electrons Ejected";

        document.getElementById(
            "photo-kinetic-energy"
        ).textContent = sufficient

            ? `Maximum kinetic energy: ${
                scientificNotation(kineticEnergy)
            }`

            : "Photon energy is less than the work function.";

        let emission = "";

        for (let i = 0; i < 5; i++) {

            const active =
                sufficient && i < intensity;

            emission += `

                <span class="emission-dot ${active ? "active" : ""}">

                    ${active ? "e⁻" : ""}

                </span>

            `;

        }

        document.getElementById(
            "emission-particles"
        ).innerHTML = emission;

    }

    wavelengthSlider.addEventListener(
        "input",
        updatePhotoelectric
    );

    intensitySlider.addEventListener(
        "input",
        updatePhotoelectric
    );

    updatePhotoelectric();

})();