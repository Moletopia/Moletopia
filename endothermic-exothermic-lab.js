
// =================================
// 6.1 — HEAT TRANSFER EXPLORER
// =================================

(() => {

    const endoButton = document.getElementById("thermal-endo");
    const exoButton = document.getElementById("thermal-exo");
    const slider = document.getElementById("thermal-slider");
    const resetButton = document.getElementById("thermal-reset");

    const heatValue = document.getElementById("thermal-heat-value");
    const systemValue = document.getElementById("thermal-system-value");
    const surroundingsValue = document.getElementById("thermal-surroundings-value");
    const calculation = document.getElementById("thermal-calculation");
    const explanation = document.getElementById("thermal-explanation");

    const surroundings = document.getElementById("thermal-surroundings");
    const svgValue = document.getElementById("thermal-svg-value");
    const arrows = document.getElementById("thermal-arrows");

    const leftLine = document.getElementById("thermal-left-line");
    const leftHead = document.getElementById("thermal-left-head");
    const rightLine = document.getElementById("thermal-right-line");
    const rightHead = document.getElementById("thermal-right-head");

    let mode = "endo";

    // Format positive and negative heat values

    function formatHeat(value) {

        if (value > 0) {
            return `+${value} kJ`;
        }

        if (value < 0) {
            return `−${Math.abs(value)} kJ`;
        }

        return "0 kJ";
    }

    // Update the entire lab

    function updateLab() {

        const heat = Number(slider.value);
        const isEndo = mode === "endo";

        const qSystem = isEndo ? heat : -heat;
        const qSurroundings = -qSystem;

        // Update heat values

        heatValue.textContent = `${heat} kJ`;

        systemValue.textContent = formatHeat(qSystem);

        surroundingsValue.textContent =
            formatHeat(qSurroundings);

        svgValue.textContent = formatHeat(qSystem);

        // Conservation of energy

        calculation.textContent =
            `(${formatHeat(qSystem)}) + ` +
            `(${formatHeat(qSurroundings)}) = 0 kJ`;

        // Update selected buttons

        endoButton.classList.toggle("active", isEndo);
        exoButton.classList.toggle("active", !isEndo);

        endoButton.setAttribute("aria-pressed", String(isEndo));
        exoButton.setAttribute("aria-pressed", String(!isEndo));

        // Change arrow thickness based on heat

        arrows.setAttribute(
            "stroke-width",
            2 + heat / 25
        );

        // Endothermic process

        if (isEndo) {

            surroundings.setAttribute("fill", "#DCE8FA");

            arrows.setAttribute("fill", "#6085B7");
            arrows.setAttribute("stroke", "#6085B7");

            // Arrows point toward the system

            leftLine.setAttribute("d", "M30 120 H95");

            leftHead.setAttribute(
                "d",
                "M84 113 L95 120 L84 127 Z"
            );

            rightLine.setAttribute("d", "M310 120 H245");

            rightHead.setAttribute(
                "d",
                "M256 113 L245 120 L256 127 Z"
            );

            systemValue.style.color = "#476A9B";
            surroundingsValue.style.color = "#476A9B";

            explanation.textContent =
                `The system absorbs ${heat} kJ of heat. ` +
                `The surroundings lose the same amount. ` +
                `Energy is conserved!`;

        } else {

            // Exothermic process

            surroundings.setAttribute("fill", "#FAD4E2");

            arrows.setAttribute("fill", "#C7758D");
            arrows.setAttribute("stroke", "#C7758D");

            // Arrows point away from the system

            leftLine.setAttribute("d", "M95 120 H30");

            leftHead.setAttribute(
                "d",
                "M41 113 L30 120 L41 127 Z"
            );

            rightLine.setAttribute("d", "M245 120 H310");

            rightHead.setAttribute(
                "d",
                "M299 113 L310 120 L299 127 Z"
            );

            systemValue.style.color = "#AD526D";
            surroundingsValue.style.color = "#AD526D";

            explanation.textContent =
                `The system releases ${heat} kJ of heat. ` +
                `The surroundings gain the same amount. ` +
                `Energy is conserved!`;
        }
    }

    // Button controls

    endoButton.addEventListener("click", () => {

        mode = "endo";
        updateLab();

    });

    exoButton.addEventListener("click", () => {

        mode = "exo";
        updateLab();

    });

    // Slider control

    slider.addEventListener("input", updateLab);

    // Reset the lab

    resetButton.addEventListener("click", () => {

        mode = "endo";
        slider.value = 50;

        updateLab();

    });

    // Initialize the lab

    updateLab();

})();
