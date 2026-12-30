
(function () {

    // ==================================
    // WATER PROPERTIES
    // ==================================

    const WATER = {

        molarMass: 18.015,

        iceSpecificHeat: 2.09,

        liquidSpecificHeat: 4.184,

        vaporSpecificHeat: 2.01,

        fusionEnthalpy: 6.01,

        vaporizationEnthalpy: 40.7

    };

    const SVG_NS = "http://www.w3.org/2000/svg";

    let mode = "heating";

    let currentEnergy = 0;

    let previousMass = 100;

    // ==================================
    // ELEMENTS
    // ==================================

    const heatingButton =
        document.getElementById("phase-heating");

    const coolingButton =
        document.getElementById("phase-cooling");

    const massSlider =
        document.getElementById("phase-mass");

    const energySlider =
        document.getElementById("phase-energy");

    const massValue =
        document.getElementById("phase-mass-value");

    const energyLabel =
        document.getElementById("phase-energy-label");

    const energyValue =
        document.getElementById("phase-energy-value");

    const temperatureDisplay =
        document.getElementById("phase-temperature");

    const stageName =
        document.getElementById("phase-stage-name");

    const processName =
        document.getElementById("phase-process-name");

    const explanation =
        document.getElementById("phase-explanation");

    const equation =
        document.getElementById("phase-equation");

    const resultPanel =
        document.getElementById("phase-result-panel");

    const stageProgress =
        document.getElementById("phase-stage-progress");

    const progressLabel =
        document.getElementById("phase-progress-label");

    const solidPercent =
        document.getElementById("phase-solid-percent");

    const liquidPercent =
        document.getElementById("phase-liquid-percent");

    const gasPercent =
        document.getElementById("phase-gas-percent");

    const breakdownRows =
        document.getElementById("phase-breakdown-rows");

    const totalHeat =
        document.getElementById("phase-total-heat");

    const nextButton =
        document.getElementById("phase-next");

    const resetButton =
        document.getElementById("phase-reset");

    // Sample illustration

    const beakerGroup =
        document.getElementById("phase-beaker-group");

    const waterLevel =
        document.getElementById("phase-water-level");

    const iceGroup =
        document.getElementById("phase-ice-group");

    const vaporGroup =
        document.getElementById("phase-vapor-group");

    const vaporOutline =
        document.getElementById("phase-vapor-outline");

    const sampleLabel =
        document.getElementById("phase-sample-label");

    const thermometerLiquid =
        document.getElementById("phase-thermometer-liquid");

    const thermometerBulb =
        document.getElementById("phase-thermometer-bulb");

    const svgTemperature =
        document.getElementById("phase-svg-temperature");

    // Graph

    const gridLines =
        document.getElementById("phase-grid-lines");

    const curveSegments =
        document.getElementById("phase-curve-segments");

    const currentPoint =
        document.getElementById("phase-current-point");

    const currentGuide =
        document.getElementById("phase-current-guide");

    const energyTicks =
        document.getElementById("phase-energy-ticks");

    const energyAxis =
        document.getElementById("phase-energy-axis");

    // ==================================
    // HELPER FUNCTIONS
    // ==================================

    function clamp(value, min, max) {

        return Math.max(min, Math.min(max, value));

    }

    function formatNumber(value, decimals = 2) {

        return Number(value.toFixed(decimals))
            .toLocaleString("en-US");

    }

    function signedNumber(value) {

        if (Math.abs(value) < 0.000001) {
            return "0";
        }

        if (value > 0) {
            return "+" + formatNumber(value);
        }

        return "−" + formatNumber(Math.abs(value));

    }

    function formatTemperature(value) {

        const rounded = Number(value.toFixed(1));

        return String(rounded).replace("-", "−") + "°C";

    }

    function createSVG(tag, attributes, content) {

        const element =
            document.createElementNS(SVG_NS, tag);

        Object.entries(attributes).forEach(
            ([key, value]) => {
                element.setAttribute(key, value);
            }
        );

        if (content !== undefined) {
            element.textContent = content;
        }

        return element;

    }

    // ==================================
    // CALCULATE THE FIVE STAGES
    // ==================================

    function getStages(mass) {

        const moles = mass / WATER.molarMass;

        const heatingStages = [

            {
                name: "Heating ice",

                startTemp: -20,

                endTemp: 0,

                energy:
                    mass *
                    WATER.iceSpecificHeat *
                    20 / 1000,

                phaseChange: false,

                equation: "q = mc<sub>ice</sub>ΔT",

                explanation:
                    "The ice absorbs energy and its temperature increases.",

                startComposition: [1, 0, 0],

                endComposition: [1, 0, 0]
            },

            {
                name: "Melting",

                startTemp: 0,

                endTemp: 0,

                energy:
                    moles * WATER.fusionEnthalpy,

                phaseChange: true,

                equation: "q = nΔH<sub>fus</sub>",

                explanation:
                    "Energy is used to overcome intermolecular attractions. Ice melts while the temperature remains at 0°C.",

                startComposition: [1, 0, 0],

                endComposition: [0, 1, 0]
            },

            {
                name: "Heating liquid water",

                startTemp: 0,

                endTemp: 100,

                energy:
                    mass *
                    WATER.liquidSpecificHeat *
                    100 / 1000,

                phaseChange: false,

                equation: "q = mc<sub>water</sub>ΔT",

                explanation:
                    "The liquid water absorbs energy and its temperature increases.",

                startComposition: [0, 1, 0],

                endComposition: [0, 1, 0]
            },

            {
                name: "Vaporization",

                startTemp: 100,

                endTemp: 100,

                energy:
                    moles * WATER.vaporizationEnthalpy,

                phaseChange: true,

                equation: "q = nΔH<sub>vap</sub>",

                explanation:
                    "Energy separates water molecules into the gas phase. The temperature remains at 100°C.",

                startComposition: [0, 1, 0],

                endComposition: [0, 0, 1]
            },

            {
                name: "Heating water vapor",

                startTemp: 100,

                endTemp: 120,

                energy:
                    mass *
                    WATER.vaporSpecificHeat *
                    20 / 1000,

                phaseChange: false,

                equation: "q = mc<sub>vapor</sub>ΔT",

                explanation:
                    "The water vapor absorbs energy and its temperature increases.",

                startComposition: [0, 0, 1],

                endComposition: [0, 0, 1]
            }

        ];

        if (mode === "heating") {

            return heatingStages;

        }

        // Cooling reverses all five stages.

        const coolingNames = [

            "Cooling water vapor",
            "Condensation",
            "Cooling liquid water",
            "Freezing",
            "Cooling ice"

        ];

        const coolingExplanations = [

            "Water vapor releases energy and its temperature decreases.",

            "Water vapor becomes liquid and releases energy. The temperature remains at 100°C.",

            "Liquid water releases energy and its temperature decreases.",

            "Liquid water becomes ice and releases energy. The temperature remains at 0°C.",

            "Ice releases energy and its temperature decreases."

        ];

        return heatingStages
            .slice()
            .reverse()
            .map((stage, index) => {

                let coolingEquation = stage.equation;

                if (index === 1) {

                    coolingEquation =
                        "q = −nΔH<sub>vap</sub>";

                }

                if (index === 3) {

                    coolingEquation =
                        "q = −nΔH<sub>fus</sub>";

                }

                return {

                    ...stage,

                    name: coolingNames[index],

                    startTemp: stage.endTemp,

                    endTemp: stage.startTemp,

                    startComposition: stage.endComposition,

                    endComposition: stage.startComposition,

                    explanation: coolingExplanations[index],

                    equation: coolingEquation

                };

            });

    }

    // ==================================
    // FIND ENERGY BOUNDARIES
    // ==================================

    function getBoundaries(stages) {

        const boundaries = [0];

        stages.forEach(stage => {

            boundaries.push(
                boundaries[boundaries.length - 1]
                + stage.energy
            );

        });

        return boundaries;

    }

    // ==================================
    // FIND CURRENT TEMPERATURE AND STATE
    // ==================================

    function getCurrentState(stages, boundaries, energy) {

        let stageIndex = stages.length - 1;

        for (let i = 0; i < stages.length; i++) {

            if (energy < boundaries[i + 1] - 0.0000001) {

                stageIndex = i;

                break;

            }

        }

        const stage = stages[stageIndex];

        const stageEnergy =
            energy - boundaries[stageIndex];

        const progress = clamp(
            stageEnergy / stage.energy,
            0,
            1
        );

        const temperature =
            stage.startTemp +
            (stage.endTemp - stage.startTemp) *
            progress;

        const composition =
            stage.startComposition.map((start, index) => {

                const end =
                    stage.endComposition[index];

                return start + (end - start) * progress;

            });

        return {

            stageIndex,

            stage,

            progress,

            temperature,

            composition

        };

    }

    // ==================================
    // DRAW THE HEATING OR COOLING CURVE
    // ==================================

    function drawGraph(stages, boundaries, state, energy) {

        const maxEnergy =
            boundaries[boundaries.length - 1];

        const xStart = 43;

        const xEnd = 318;

        const yBottom = 190;

        const yTop = 20;

        function graphX(value) {

            return xStart +
                value / maxEnergy *
                (xEnd - xStart);

        }

        function graphY(temp) {

            return yBottom -
                (temp + 20) / 140 *
                (yBottom - yTop);

        }

        gridLines.replaceChildren();

        curveSegments.replaceChildren();

        energyTicks.replaceChildren();

        // Temperature grid lines

        for (let temp = -20; temp <= 120; temp += 20) {

            const y = graphY(temp);

            const line = createSVG("line", {

                x1: xStart,

                x2: xEnd,

                y1: y,

                y2: y,

                stroke: "#E0D6EB",

                "stroke-width": 1,

                "stroke-dasharray": "3 3"

            });

            const label = createSVG("text", {

                x: 35,

                y: y + 3.5,

                "font-size": 10,

                "text-anchor": "end",

                fill: "#806A92"

            }, String(temp).replace("-", "−"));

            gridLines.append(line, label);

        }

        // Draw each stage to scale

        stages.forEach((stage, index) => {

            const line = createSVG("line", {

                x1: graphX(boundaries[index]),

                y1: graphY(stage.startTemp),

                x2: graphX(boundaries[index + 1]),

                y2: graphY(stage.endTemp),

                stroke:
                    stage.phaseChange
                    ? "#C7758D"
                    : "#82B1D9",

                "stroke-width": 4,

                "stroke-linecap": "round"

            });

            curveSegments.appendChild(line);

        });

        // Energy axis labels

        for (let i = 0; i <= 4; i++) {

            const value = maxEnergy * i / 4;

            const x = graphX(value);

            const tick = createSVG("line", {

                x1: x,

                x2: x,

                y1: 190,

                y2: 195,

                stroke: "#806A92"

            });

            const label = createSVG("text", {

                x: x,

                y: 209,

                "font-size": 9,

                "text-anchor": "middle",

                fill: "#806A92"

            }, formatNumber(value, 1));

            energyTicks.append(tick, label);

        }

        // Current point

        const pointX = graphX(energy);

        const pointY = graphY(state.temperature);

        currentPoint.setAttribute("cx", pointX);

        currentPoint.setAttribute("cy", pointY);

        currentGuide.setAttribute("x1", pointX);

        currentGuide.setAttribute("x2", pointX);

        currentGuide.setAttribute("y1", pointY);

        currentGuide.setAttribute("y2", yBottom);

        energyAxis.textContent =
            mode === "heating"
            ? "Energy added (kJ)"
            : "Energy removed (kJ)";

    }

    // ==================================
    // UPDATE SAMPLE ILLUSTRATION
    // ==================================

    function updateSample(state, mass) {

        const [solid, liquid, gas] =
            state.composition;

        const condensedFraction = solid + liquid;

        beakerGroup.style.display =
            condensedFraction > 0.0001 ? "" : "none";

        // Show ice cubes according to solid fraction.

        const iceCubes =
            Array.from(iceGroup.querySelectorAll("use"));

        iceCubes.forEach((cube, index) => {

            const opacity = clamp(
                solid * iceCubes.length - index,
                0,
                1
            );

            cube.style.opacity = opacity;

        });

        // Schematic liquid level

        if (liquid > 0.0001) {

            waterLevel.style.display = "";

            const massFactor =
                0.55 + 0.45 * mass / 200;

            const surfaceY =
                207 - liquid * 110 * massFactor;

            const leftX =
                42 + (surfaceY - 50) * 0.06;

            const rightX =
                190 - (surfaceY - 35) * 0.07;

            const centerX =
                (leftX + rightX) / 2;

            waterLevel.setAttribute("d", `
                M${leftX} ${surfaceY}
                Q${leftX + 28} ${surfaceY - 7}
                 ${centerX} ${surfaceY}
                T${rightX} ${surfaceY}
                L179 194
                Q178 206 162 206
                H68
                Q56 206 55 194
                Z
            `);

        } else {

            waterLevel.style.display = "none";

        }

        // Show vapor molecules according to gas fraction.

        vaporGroup.style.display =
            gas > 0.0001 ? "" : "none";

        vaporOutline.style.display =
            gas > 0.9999 ? "" : "none";

        const vaporMolecules =
            Array.from(vaporGroup.querySelectorAll("use"));

        vaporMolecules.forEach((molecule, index) => {

            const opacity = clamp(
                gas * vaporMolecules.length - index,
                0,
                1
            );

            molecule.style.opacity = opacity;

        });

        sampleLabel.textContent = mass + " g H₂O";

        // Thermometer

        const liquidY =
            160 - (state.temperature + 20) * 0.9;

        thermometerLiquid.setAttribute("y", liquidY);

        thermometerLiquid.setAttribute(
            "height",
            190 - liquidY
        );

        const color =
            state.temperature <= 0
            ? "#6085B7"
            : "#C7758D";

        thermometerLiquid.setAttribute("fill", color);

        thermometerBulb.setAttribute("fill", color);

        svgTemperature.textContent =
            formatTemperature(state.temperature);

    }

    // ==================================
    // UPDATE ENERGY BREAKDOWN
    // ==================================

    function updateBreakdown(stages, boundaries, energy) {

        breakdownRows.replaceChildren();

        const direction =
            mode === "heating" ? 1 : -1;

        stages.forEach((stage, index) => {

            const transferred = clamp(

                energy - boundaries[index],

                0,

                stage.energy

            );

            const fraction =
                transferred / stage.energy;

            const row = document.createElement("div");

            row.className = "phase-breakdown-row";

            const label =
                document.createElement("div");

            label.className = "phase-breakdown-label";

            const name =
                document.createElement("span");

            name.textContent = stage.name;

            const value =
                document.createElement("strong");

            value.textContent =
                signedNumber(transferred * direction)
                + " kJ";

            label.append(name, value);

            const track =
                document.createElement("div");

            track.className = "phase-breakdown-track";

            const fill =
                document.createElement("div");

            fill.className = "phase-breakdown-fill";

            fill.style.width =
                fraction * 100 + "%";

            fill.style.background =
                stage.phaseChange
                ? "#C7758D"
                : "#82B1D9";

            track.appendChild(fill);

            row.append(label, track);

            breakdownRows.appendChild(row);

        });

        totalHeat.textContent =
            signedNumber(energy * direction) + " kJ";

    }

    // ==================================
    // MAIN LAB UPDATE
    // ==================================

    function updateLab() {

        const mass = Number(massSlider.value);

        const stages = getStages(mass);

        const boundaries = getBoundaries(stages);

        const maxEnergy =
            boundaries[boundaries.length - 1];

        currentEnergy = clamp(
            currentEnergy,
            0,
            maxEnergy
        );

        // A normalized slider allows the exact endpoint
        // to be reached for every sample mass.

        energySlider.max = 10000;

        energySlider.step = 1;

        energySlider.value =
            currentEnergy / maxEnergy * 10000;

        energySlider.setAttribute(
            "aria-valuetext",
            formatNumber(currentEnergy) + " kilojoules"
        );

        const state = getCurrentState(
            stages,
            boundaries,
            currentEnergy
        );

        const complete =
            currentEnergy >= maxEnergy - 0.0000001;

        massValue.textContent = mass + " g";

        energyValue.textContent =
            formatNumber(currentEnergy) + " kJ";

        energyLabel.textContent =
            mode === "heating"
            ? "Energy added"
            : "Energy removed";

        temperatureDisplay.textContent =
            formatTemperature(state.temperature);

        stageName.textContent =
            complete
            ? "Process complete"
            : state.stage.name;

        processName.textContent =
            complete
            ? "Process complete"
            : state.stage.name;

        explanation.textContent =
            complete
            ? (
                mode === "heating"
                ? "All of the sample is now water vapor at 120°C."
                : "All of the sample is now ice at −20°C."
            )
            : state.stage.explanation;

        equation.innerHTML =
            complete
            ? "q<sub>total</sub> = q₁ + q₂ + q₃ + q₄ + q₅"
            : state.stage.equation;

        resultPanel.classList.toggle(
            "is-phase-change",
            state.stage.phaseChange && !complete
        );

        stageProgress.style.width =
            state.progress * 100 + "%";

        const percent =
            Math.round(state.progress * 100);

        if (complete) {

            progressLabel.textContent =
                "100% complete";

        } else if (state.stage.phaseChange) {

            const processWords = {

                "Melting": "melted",

                "Vaporization": "vaporized",

                "Condensation": "condensed",

                "Freezing": "frozen"

            };

            progressLabel.textContent =
                percent + "% " +
                processWords[state.stage.name];

        } else {

            progressLabel.textContent =
                percent + "% of current stage";

        }

        // Phase composition

        solidPercent.textContent =
            Math.round(state.composition[0] * 100) + "%";

        liquidPercent.textContent =
            Math.round(state.composition[1] * 100) + "%";

        gasPercent.textContent =
            Math.round(state.composition[2] * 100) + "%";

        nextButton.disabled = complete;

        nextButton.textContent =
            complete
            ? "Complete ✓"
            : "Next Stage →";

        drawGraph(
            stages,
            boundaries,
            state,
            currentEnergy
        );

        updateSample(state, mass);

        updateBreakdown(
            stages,
            boundaries,
            currentEnergy
        );

    }

    // ==================================
    // HEATING AND COOLING MODES
    // ==================================

    function changeMode(newMode) {

        mode = newMode;

        currentEnergy = 0;

        heatingButton.classList.toggle(
            "active",
            mode === "heating"
        );

        coolingButton.classList.toggle(
            "active",
            mode === "cooling"
        );

        heatingButton.setAttribute(
            "aria-pressed",
            mode === "heating"
        );

        coolingButton.setAttribute(
            "aria-pressed",
            mode === "cooling"
        );

        updateLab();

    }

    heatingButton.addEventListener("click", function () {

        changeMode("heating");

    });

    coolingButton.addEventListener("click", function () {

        changeMode("cooling");

    });

    // ==================================
    // MASS CONTROL
    // ==================================

    massSlider.addEventListener("input", function () {

        const newMass = Number(massSlider.value);

        // Preserve the same energy per gram so the
        // current temperature and phase remain consistent.

        currentEnergy =
            currentEnergy * newMass / previousMass;

        previousMass = newMass;

        updateLab();

    });

    // ==================================
    // ENERGY CONTROL
    // ==================================

    energySlider.addEventListener("input", function () {

        const mass = Number(massSlider.value);

        const stages = getStages(mass);

        const boundaries = getBoundaries(stages);

        const maxEnergy =
            boundaries[boundaries.length - 1];

        currentEnergy =
            Number(energySlider.value) / 10000
            * maxEnergy;

        updateLab();

    });

    // ==================================
    // NEXT STAGE BUTTON
    // ==================================

    nextButton.addEventListener("click", function () {

        const mass = Number(massSlider.value);

        const stages = getStages(mass);

        const boundaries = getBoundaries(stages);

        const nextBoundary = boundaries.find(
            boundary =>
                boundary > currentEnergy + 0.0000001
        );

        if (nextBoundary !== undefined) {

            currentEnergy = nextBoundary;

        }

        updateLab();

    });

    // ==================================
    // RESET BUTTON
    // ==================================

    resetButton.addEventListener("click", function () {

        massSlider.value = 100;

        previousMass = 100;

        currentEnergy = 0;

        changeMode("heating");

    });

    // Initialize the lab

    updateLab();

})();
