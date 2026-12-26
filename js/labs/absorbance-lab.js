(() => {

    const molarAbsorptivity = 100;

    // Comparison diagrams

    function drawCuvette(id, concentration) {

        const svg = document.getElementById(id);

        if (!svg) return;

        const opacity = concentration * 0.65 + 0.1;

        const count = Math.round(concentration * 12);

        let drawing = `

            <rect
                x="43"
                y="15"
                width="74"
                height="135"
                rx="5"
                fill="#FFFFFF"
                stroke="#B8A8CD"
                stroke-width="2"
            />

            <rect
                x="47"
                y="38"
                width="66"
                height="108"
                rx="3"
                fill="#B69BD7"
                opacity="${opacity}"
            />

        `;

        for (let i = 0; i < count; i++) {

            const x = 57 + (i % 3) * 23;

            const y = 51 + Math.floor(i / 3) * 25;

            drawing += `

                <circle
                    cx="${x}"
                    cy="${y}"
                    r="4"
                    fill="#9576B8"
                />

            `;

        }

        svg.innerHTML = drawing;

    }

    drawCuvette("dilute-absorbance-model", 0.33);

    drawCuvette("concentrated-absorbance-model", 1);

    // Draw light passing through a solution

    function drawAbsorbance(id, concentration, pathLength) {

        const svg = document.getElementById(id);

        if (!svg) return;

        const absorbance =
            molarAbsorptivity * concentration * pathLength;

        const transmittance =
            Math.pow(10, -absorbance);

        const width = 70 * pathLength;

        const left = 160 - width / 2;

        const right = 160 + width / 2;

        const colorOpacity =
            Math.min(0.9, concentration / 0.010 * 0.8);

        const incomingArrow = `${id}-incoming-arrow`;

        const outgoingArrow = `${id}-outgoing-arrow`;

        let drawing = `

            <defs>

                <marker
                    id="${incomingArrow}"
                    markerWidth="5"
                    markerHeight="5"
                    refX="4"
                    refY="2.5"
                    orient="auto">

                    <path d="M0 0 L5 2.5 L0 5"
                        fill="#AC8ACF"/>

                </marker>

                <marker
                    id="${outgoingArrow}"
                    markerWidth="5"
                    markerHeight="5"
                    refX="4"
                    refY="2.5"
                    orient="auto">

                    <path d="M0 0 L5 2.5 L0 5"
                        fill="#AC8ACF"/>

                </marker>

            </defs>

            <rect
                x="${left}"
                y="30"
                width="${width}"
                height="115"
                rx="6"
                fill="#F4F2FA"
                stroke="#A8BEDA"
                stroke-width="2"
            />

            <rect
                x="${left + 3}"
                y="48"
                width="${width - 6}"
                height="93"
                fill="#B69BD7"
                opacity="${colorOpacity}"
            />

        `;

        [75, 87, 99].forEach(y => {

            drawing += `

                <line
                    x1="12"
                    y1="${y}"
                    x2="${left - 7}"
                    y2="${y}"
                    stroke="#AC8ACF"
                    stroke-width="2.5"
                    marker-end="url(#${incomingArrow})"
                />

            `;

        });

        drawing += `

            <line
                x1="${right + 7}"
                y1="87"
                x2="307"
                y2="87"
                stroke="#AC8ACF"
                stroke-width="${1 + transmittance * 4}"
                opacity="${0.12 + transmittance * 0.88}"
                marker-end="url(#${outgoingArrow})"
            />

            <line
                x1="${left}"
                y1="20"
                x2="${right}"
                y2="20"
                stroke="#806A92"
                stroke-width="1.5"
            />

            <text x="160" y="13"
                text-anchor="middle"
                fill="#59466C"
                font-size="11">

                Path length

            </text>

            <text x="${left / 2}" y="59"
                text-anchor="middle"
                font-size="10"
                fill="#59466C">

                Incident light

            </text>

            <text x="${(right + 320) / 2}" y="52"
                text-anchor="middle"
                font-size="10"
                fill="#59466C">

                Transmitted

            </text>

            <text x="${(right + 320) / 2}" y="64"
                text-anchor="middle"
                font-size="10"
                fill="#59466C">

                light

            </text>

            <text x="160" y="163"
                text-anchor="middle"
                font-size="11"
                fill="#59466C">

                Sample in cuvette

            </text>

        `;

        svg.innerHTML = drawing;

    }

    drawAbsorbance(
        "absorbance-intro-model",
        0.005,
        1
    );

    // Interactive absorbance lab

    const concentrationSlider =
        document.getElementById(
            "absorbance-concentration"
        );

    const pathSlider =
        document.getElementById(
            "absorbance-path"
        );

    function updateAbsorbance() {

        const concentration =
            Number(concentrationSlider.value);

        const pathLength =
            Number(pathSlider.value);

        const absorbance =
            molarAbsorptivity *
            pathLength *
            concentration;

        const percentTransmittance =
            100 * Math.pow(10, -absorbance);

        document.getElementById(
            "absorbance-concentration-value"
        ).textContent =
            `${concentration.toFixed(3)} M`;

        document.getElementById(
            "absorbance-path-value"
        ).textContent =
            `${pathLength.toFixed(1)} cm`;

        document.getElementById(
            "absorbance-result"
        ).textContent =
            absorbance.toFixed(2);

        document.getElementById(
            "transmittance-result"
        ).textContent =
            `${percentTransmittance.toFixed(1)}%`;

        document.getElementById(
            "absorbance-calculation"
        ).textContent =

            `A = (100)(${pathLength.toFixed(1)})(${concentration.toFixed(3)})`;

        drawAbsorbance(
            "absorbance-explorer",
            concentration,
            pathLength
        );

    }

    concentrationSlider.addEventListener(
        "input",
        updateAbsorbance
    );

    pathSlider.addEventListener(
        "input",
        updateAbsorbance
    );

    updateAbsorbance();

    // Calibration curve

    function drawCalibrationCurve() {

        const svg =
            document.getElementById("beer-calibration-graph");

        if (!svg) return;

        let drawing = `

            <rect
                x="2" y="2"
                width="336" height="251"
                rx="12"
                fill="#FFF7F0"
            />

        `;

        for (let i = 0; i <= 5; i++) {

            const value = i * 0.2;

            const y = 205 - value * 175;

            drawing += `

                <line
                    x1="50"
                    y1="${y}"
                    x2="300"
                    y2="${y}"
                    stroke="#E2D9EB"
                    stroke-width="1"
                />

                <text
                    x="42"
                    y="${y + 3}"
                    font-size="10"
                    fill="#806A92"
                    text-anchor="end">

                    ${value.toFixed(1)}

                </text>

                <text
                    x="${50 + i * 50}"
                    y="220"
                    font-size="10"
                    fill="#806A92"
                    text-anchor="middle">

                    ${(i * 0.002).toFixed(3)}

                </text>

            `;

        }

        drawing += `

            <path
                d="M50 25 V205 H305"
                fill="none"
                stroke="#806A92"
                stroke-width="1.5"
            />

            <line
                x1="50"
                y1="205"
                x2="300"
                y2="30"
                stroke="#B69BD7"
                stroke-width="2.5"
            />

        `;

        for (let i = 0; i <= 5; i++) {

            drawing += `

                <circle
                    cx="${50 + i * 50}"
                    cy="${205 - i * 35}"
                    r="4"
                    fill="#9875B8"
                />

            `;

        }

        drawing += `

            <path
                d="M50 100 H200 V205"
                stroke="#60977B"
                stroke-width="1.5"
                stroke-dasharray="5 4"
                fill="none"
            />

            <circle
                cx="200"
                cy="100"
                r="5"
                fill="#60977B"
                stroke="#FFFFFF"
            />

            <text
                x="208"
                y="89"
                font-size="10"
                fill="#42684C">

                Unknown

            </text>

            <text
                x="175"
                y="244"
                text-anchor="middle"
                font-size="12"
                fill="#59466C">

                Concentration (M)

            </text>

            <text
                transform="translate(15 115) rotate(-90)"
                text-anchor="middle"
                font-size="12"
                fill="#59466C">

                Absorbance

            </text>

        `;

        svg.innerHTML = drawing;

    }

    drawCalibrationCurve();

})();