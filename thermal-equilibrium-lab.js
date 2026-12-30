
(function () {

    const sliderA = document.getElementById("equilibrium-slider-a");
    const sliderB = document.getElementById("equilibrium-slider-b");
    const progressSlider = document.getElementById("equilibrium-progress");

    const startA = document.getElementById("equilibrium-start-a");
    const startB = document.getElementById("equilibrium-start-b");

    const progressValue = document.getElementById("equilibrium-progress-value");

    const currentA = document.getElementById("equilibrium-current-a");
    const currentB = document.getElementById("equilibrium-current-b");

    const finalValue = document.getElementById("equilibrium-final");
    const calculation = document.getElementById("equilibrium-calculation");

    const objectA = document.getElementById("equilibrium-object-a");
    const objectB = document.getElementById("equilibrium-object-b");

    const mercuryA = document.getElementById("equilibrium-mercury-a");
    const mercuryB = document.getElementById("equilibrium-mercury-b");

    const bulbA = document.getElementById("equilibrium-bulb-a");
    const bulbB = document.getElementById("equilibrium-bulb-b");

    const svgA = document.getElementById("equilibrium-svg-a");
    const svgB = document.getElementById("equilibrium-svg-b");

    const heatGroup = document.getElementById("equilibrium-heat-group");
    const heatArrow = document.getElementById("equilibrium-heat-arrow");
    const equalSymbol = document.getElementById("equilibrium-equal");

    const resultA = document.getElementById("equilibrium-result-a");
    const resultB = document.getElementById("equilibrium-result-b");

    const explanation = document.getElementById("equilibrium-explanation");

    const transferButton = document.getElementById("equilibrium-transfer");
    const resetButton = document.getElementById("equilibrium-reset");

    // Format temperatures without unnecessary decimal places

    function formatTemperature(value) {

        return Number(value.toFixed(1)) + "°C";

    }

    // Update thermometer height and color

    function updateThermometer(mercury, bulb, temperature, color) {

        const height = 4 + temperature * 0.32;

        mercury.setAttribute("height", height);
        mercury.setAttribute("y", 125 - height);
        mercury.setAttribute("fill", color);

        bulb.setAttribute("fill", color);

    }

    // Change the object and result card colors

    function updateObject(object, result, mercury, bulb, temperature, otherTemperature) {

        result.classList.remove(
            "thermal-pink",
            "thermal-blue",
            "thermal-lavender"
        );

        let background;
        let color;

        if (temperature > otherTemperature) {

            background = "#FAD4E2";
            color = "#C7758D";

            result.classList.add("thermal-pink");

        } else if (temperature < otherTemperature) {

            background = "#DCE8FA";
            color = "#6085B7";

            result.classList.add("thermal-blue");

        } else {

            background = "#E5D5FA";
            color = "#9673C7";

            result.classList.add("thermal-lavender");

        }

        object.setAttribute("fill", background);

        updateThermometer(
            mercury,
            bulb,
            temperature,
            color
        );

    }

    // Update the entire lab

    function updateLab() {

        const initialA = Number(sliderA.value);
        const initialB = Number(sliderB.value);

        const progress = Number(progressSlider.value);

        const fraction = progress / 100;

        // Equal heat capacities

        const finalTemperature = (initialA + initialB) / 2;

        // Calculate current temperatures

        const temperatureA =
            initialA + (finalTemperature - initialA) * fraction;

        const temperatureB =
            initialB + (finalTemperature - initialB) * fraction;

        // Update starting temperature labels

        startA.textContent = formatTemperature(initialA);
        startB.textContent = formatTemperature(initialB);

        progressValue.textContent = progress + "%";

        // Update current temperatures

        currentA.textContent = formatTemperature(temperatureA);
        currentB.textContent = formatTemperature(temperatureB);

        svgA.textContent = formatTemperature(temperatureA);
        svgB.textContent = formatTemperature(temperatureB);

        // Update final temperature

        finalValue.textContent =
            formatTemperature(finalTemperature);

        calculation.textContent =
            `T = (${initialA} + ${initialB}) ÷ 2 = ${formatTemperature(finalTemperature)}`;

        // Update colors and thermometers

        updateObject(
            objectA,
            resultA,
            mercuryA,
            bulbA,
            temperatureA,
            temperatureB
        );

        updateObject(
            objectB,
            resultB,
            mercuryB,
            bulbB,
            temperatureB,
            temperatureA
        );

        // Check whether equilibrium has been reached

        const atEquilibrium =
            Math.abs(temperatureA - temperatureB) < 0.001;

        if (atEquilibrium) {

            heatGroup.style.display = "none";
            equalSymbol.style.display = "";

            explanation.textContent =
                "Both objects are at the same temperature. Thermal equilibrium has been reached, so there is no net heat transfer.";

            transferButton.disabled = true;

            transferButton.textContent = "Equilibrium Reached";

        } else {

            heatGroup.style.display = "";
            equalSymbol.style.display = "none";

            transferButton.disabled = false;

            transferButton.textContent = "Transfer Heat";

            if (temperatureA > temperatureB) {

                heatArrow.setAttribute(
                    "d",
                    "M138 105 H202 M193 97 L202 105 L193 113"
                );

                explanation.textContent =
                    "Heat flows from Object A to Object B. Object A cools down while Object B warms up.";

            } else {

                heatArrow.setAttribute(
                    "d",
                    "M202 105 H138 M147 97 L138 105 L147 113"
                );

                explanation.textContent =
                    "Heat flows from Object B to Object A. Object B cools down while Object A warms up.";

            }

        }

    }

    // Reset progress when starting temperatures change

    function changeTemperature() {

        progressSlider.value = 0;

        updateLab();

    }

    sliderA.addEventListener("input", changeTemperature);
    sliderB.addEventListener("input", changeTemperature);

    progressSlider.addEventListener("input", updateLab);

    // Transfer another portion of the heat

    transferButton.addEventListener("click", function () {

        const currentProgress = Number(progressSlider.value);

        progressSlider.value =
            Math.min(100, currentProgress + 10);

        updateLab();

    });

    // Reset the lab

    resetButton.addEventListener("click", function () {

        sliderA.value = 80;
        sliderB.value = 20;
        progressSlider.value = 0;

        updateLab();

    });

    // Initialize the lab

    updateLab();

})();
