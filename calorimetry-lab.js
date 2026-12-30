
(function () {

    // Material properties

    const materials = {

        water: {
            name: "Water",
            symbol: "H₂O",
            specificHeat: 4.184
        },

        aluminum: {
            name: "Aluminum",
            symbol: "Al",
            specificHeat: 0.897,
            top: "#E1E5EC",
            front: "#BFC7D4",
            side: "#929EAF"
        },

        iron: {
            name: "Iron",
            symbol: "Fe",
            specificHeat: 0.449,
            top: "#B6BAC4",
            front: "#9398A5",
            side: "#737987"
        },

        copper: {
            name: "Copper",
            symbol: "Cu",
            specificHeat: 0.385,
            top: "#E6B29B",
            front: "#CE947D",
            side: "#B77C68"
        },

        silver: {
            name: "Silver",
            symbol: "Ag",
            specificHeat: 0.235,
            top: "#E7E8EE",
            front: "#C8CCD8",
            side: "#A4AABB"
        }

    };

    // Controls

    const materialSelect = document.getElementById("cal-material");
    const massSlider = document.getElementById("cal-mass");
    const initialSlider = document.getElementById("cal-initial");
    const finalSlider = document.getElementById("cal-final");

    // Control labels

    const specificValue = document.getElementById("cal-specific-value");
    const massValue = document.getElementById("cal-mass-value");
    const initialValue = document.getElementById("cal-initial-value");
    const finalValue = document.getElementById("cal-final-value");

    // Results

    const deltaValue = document.getElementById("cal-delta-value");
    const deltaCalculation = document.getElementById("cal-delta-calculation");

    const result = document.getElementById("cal-result");
    const heatValue = document.getElementById("cal-heat-value");
    const heatType = document.getElementById("cal-heat-type");

    const substitution = document.getElementById("cal-substitution");
    const finalCalculation = document.getElementById("cal-final-calculation");

    const explanation = document.getElementById("cal-explanation");

    // SVG elements

    const waterVisual = document.getElementById("cal-water-visual");
    const waterLevel = document.getElementById("cal-water-level");

    const metalVisual = document.getElementById("cal-metal-visual");
    const metalTop = document.getElementById("cal-metal-top");
    const metalFront = document.getElementById("cal-metal-front");
    const metalSide = document.getElementById("cal-metal-side");
    const metalSymbol = document.getElementById("cal-metal-symbol");

    const thermometerLiquid =
        document.getElementById("cal-thermometer-liquid");

    const thermometerBulb =
        document.getElementById("cal-thermometer-bulb");

    const svgMaterial =
        document.getElementById("cal-svg-material");

    const svgTemperature =
        document.getElementById("cal-svg-temperature");

    const resetButton = document.getElementById("cal-reset");

    // Format numbers

    function formatNumber(value) {

        return Number(value.toFixed(2)).toLocaleString("en-US");

    }

    function formatSigned(value) {

        if (value > 0) {
            return "+" + formatNumber(value);
        }

        if (value < 0) {
            return "−" + formatNumber(Math.abs(value));
        }

        return "0";

    }

    // Update the material illustration

    function updateMaterial(material, mass) {

        if (materialSelect.value === "water") {

            waterVisual.style.display = "";
            metalVisual.style.display = "none";

            // Schematic water level based on sample mass

            const fraction = mass / 500;

            const surfaceY = 195 - fraction * 130;

            const leftX = 40 + (surfaceY - 60) * 0.075;
            const rightX = 190 - (surfaceY - 45) * 0.072;

            const middleX = (leftX + rightX) / 2;

            waterLevel.setAttribute("d", `
                M${leftX} ${surfaceY}
                Q${leftX + 35} ${surfaceY - 10}
                 ${middleX} ${surfaceY}
                T${rightX} ${surfaceY}
                L179 198
                Q178 206 165 206
                H65
                Q55 206 55 198
                Z
            `);

        } else {

            waterVisual.style.display = "none";
            metalVisual.style.display = "";

            metalTop.setAttribute("fill", material.top);
            metalFront.setAttribute("fill", material.front);
            metalSide.setAttribute("fill", material.side);

            metalSymbol.textContent = material.symbol;

            // Change the block size as mass changes

            const scale = 0.5 + 0.5 * Math.cbrt(mass / 500);

            metalVisual.setAttribute(
                "transform",
                `translate(110 200)
                 scale(${scale})
                 translate(-110 -200)`
            );

        }

        svgMaterial.textContent =
            material.name + " · " + mass + " g";

    }

    // Update the thermometer

    function updateThermometer(temperature, deltaT) {

        const liquidY = 160 - temperature * 1.2;

        thermometerLiquid.setAttribute("y", liquidY);

        thermometerLiquid.setAttribute(
            "height",
            190 - liquidY
        );

        let color = "#9673C7";

        if (deltaT > 0) {
            color = "#C7758D";
        }

        if (deltaT < 0) {
            color = "#6085B7";
        }

        thermometerLiquid.setAttribute("fill", color);
        thermometerBulb.setAttribute("fill", color);

        svgTemperature.textContent = temperature + "°C";

    }

    // Update the lab

    function updateLab() {

        const material = materials[materialSelect.value];

        const mass = Number(massSlider.value);

        const initialTemperature =
            Number(initialSlider.value);

        const finalTemperature =
            Number(finalSlider.value);

        const specificHeat = material.specificHeat;

        // Chemistry calculations

        const deltaT = finalTemperature - initialTemperature;

        const heat = mass * specificHeat * deltaT;

        // Update labels

        specificValue.textContent =
            specificHeat + " J/(g·°C)";

        massValue.textContent = mass + " g";

        initialValue.textContent =
            initialTemperature + "°C";

        finalValue.textContent =
            finalTemperature + "°C";

        // Temperature change

        deltaValue.textContent =
            formatSigned(deltaT) + "°C";

        deltaCalculation.textContent =
            `ΔT = ${finalTemperature} − ${initialTemperature} = ${formatSigned(deltaT)}°C`;

        // Heat calculation

        heatValue.textContent =
            formatSigned(heat) + " J";

        substitution.textContent =
            `q = (${mass})(${specificHeat})(${deltaT})`;

        finalCalculation.textContent =
            `q = ${formatSigned(heat)} J`;

        // Update illustrations

        updateMaterial(material, mass);

        updateThermometer(finalTemperature, deltaT);

        // Remove previous result colors

        result.classList.remove(
            "thermal-pink",
            "thermal-blue",
            "thermal-lavender"
        );

        // Heating

        if (heat > 0) {

            result.classList.add("thermal-pink");

            heatType.textContent = "Heat absorbed";

            explanation.textContent =
                `The ${material.name.toLowerCase()} absorbs energy as its temperature increases. Because ΔT is positive, q is also positive.`;

        }

        // Cooling

        else if (heat < 0) {

            result.classList.add("thermal-blue");

            heatType.textContent = "Heat released";

            explanation.textContent =
                `The ${material.name.toLowerCase()} releases energy as its temperature decreases. Because ΔT is negative, q is also negative.`;

        }

        // No temperature change

        else {

            result.classList.add("thermal-lavender");

            heatType.textContent = "No heat transferred";

            explanation.textContent =
                "The initial and final temperatures are equal. In this model, ΔT = 0, so q = 0.";

        }

    }

    // Connect controls

    materialSelect.addEventListener("change", updateLab);

    massSlider.addEventListener("input", updateLab);

    initialSlider.addEventListener("input", updateLab);

    finalSlider.addEventListener("input", updateLab);

    // Reset the lab

    resetButton.addEventListener("click", function () {

        materialSelect.value = "water";

        massSlider.value = 100;

        initialSlider.value = 20;

        finalSlider.value = 60;

        updateLab();

    });

    // Initialize

    updateLab();

})();
