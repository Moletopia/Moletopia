const gasVolumeSlider =
    document.getElementById("gas-volume");

const gasTemperatureSlider =
    document.getElementById("gas-temperature");

const gasMoles = 0.100;

const gasConstant = 0.08206;

function updateGasSlider(slider) {

    const percent =
        (Number(slider.value) - Number(slider.min)) /
        (Number(slider.max) - Number(slider.min)) * 100;

    slider.style.setProperty(
        "--fill", `${percent}%`
    );

}

function drawGasPiston(volume) {

    const chamberHeight = volume * 28;

    const pistonTop = 165 - chamberHeight;

    const gasTop = 177 - chamberHeight;

    const positions = [

        [0.13, 0.22],
        [0.39, 0.28],
        [0.67, 0.22],
        [0.85, 0.38],

        [0.20, 0.70],
        [0.45, 0.78],
        [0.72, 0.69],
        [0.88, 0.78]

    ];

    let particles = "";

    positions.forEach(([x, y]) => {

        particles += `
            <circle
                cx="${85 + x * 130}"
                cy="${gasTop + y * chamberHeight}"
                r="4.5"
                fill="#9275B5"/>
        `;

    });

    document.getElementById("gas-piston").innerHTML = `

        <svg viewBox="0 0 300 195"
             role="img"
             aria-label="Gas container with a movable piston">

            <rect x="82" y="18"
                width="136" height="165"
                rx="9"
                fill="#FFFFFF"
                stroke="#806A92"
                stroke-width="2"/>

            <rect x="85" y="${gasTop}"
                width="130"
                height="${chamberHeight}"
                fill="#E5D5FA"/>

            <rect x="82" y="${pistonTop}"
                width="136" height="12"
                rx="3"
                fill="#BBA0DD"
                stroke="#806A92"/>

            <rect x="144" y="0"
                width="12"
                height="${pistonTop}"
                fill="#BBA0DD"/>

            ${particles}

            <text x="231" y="${pistonTop + 8}"
                font-size="12"
                fill="#806A92">Piston</text>

        </svg>

    `;

}

function updateGasLab() {

    const volume = Number(gasVolumeSlider.value);

    const temperature = Number(gasTemperatureSlider.value);

    const pressure =
        (gasMoles * gasConstant * temperature) / volume;

    document.getElementById("gas-volume-value").textContent =
        `${volume.toFixed(1)} L`;

    document.getElementById("gas-temperature-value").textContent =
        `${temperature} K`;

    document.getElementById("gas-pressure").textContent =
        `${pressure.toFixed(2)} atm`;

    document.getElementById("gas-numerator").textContent =
        `(0.100)(0.08206)(${temperature})`;

    document.getElementById("gas-denominator").textContent =
        volume.toFixed(1);

    document.getElementById("gas-calculation-answer").textContent =
        `${pressure.toFixed(2)} atm`;

    updateGasSlider(gasVolumeSlider);

    updateGasSlider(gasTemperatureSlider);

    drawGasPiston(volume);

}

gasVolumeSlider.addEventListener("input", updateGasLab);

gasTemperatureSlider.addEventListener("input", updateGasLab);

document.getElementById("reset-gas")
    .addEventListener("click", () => {

        gasVolumeSlider.value = 2.5;

        gasTemperatureSlider.value = 300;

        updateGasLab();

    });

updateGasLab();