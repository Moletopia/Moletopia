(() => {

    let reactionType = "exo";

    const slider =
        document.getElementById("energy-slider");

    const buttons =
        document.querySelectorAll("[data-energy-type]");

function drawGraph(canvas, type, activation, detailed = true) {

    const ctx = canvas.getContext("2d");

    ctx.setTransform(2, 0, 0, 2, 0, 0);

    ctx.clearRect(0, 0, canvas.width / 2, canvas.height / 2);

    const reactant = 40;
    const product = type === "exo" ? 15 : 65;
    const peak = reactant + activation;

    const y = energy => 195 - energy * 1.4;

    // Grid lines

    if (detailed) {

        for (let energy = 0; energy <= 120; energy += 30) {

            ctx.strokeStyle = "#EEE5F4";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(48, y(energy));
            ctx.lineTo(345, y(energy));
            ctx.stroke();

            ctx.fillStyle = "#806A92";
            ctx.font = "10px sans-serif";
            ctx.textAlign = "right";

            ctx.fillText(energy, 39, y(energy) + 3);

        }

    }

    // Axes

    ctx.strokeStyle = "#59466C";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(48, 18);
    ctx.lineTo(48, 195);
    ctx.lineTo(345, 195);
    ctx.stroke();

    ctx.fillStyle = "#59466C";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";

    ctx.fillText("Reaction progress", 195, 228);

    ctx.save();

    ctx.translate(12, 110);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Energy (kJ/mol)", 0, 0);

    ctx.restore();

    // Dashed energy reference lines

    if (detailed) {

        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "#BBA0DD";
        ctx.lineWidth = 1;

        ctx.beginPath();

        ctx.moveTo(104, y(peak));
        ctx.lineTo(187, y(peak));

        ctx.moveTo(104, y(reactant));
        ctx.lineTo(320, y(reactant));

        ctx.moveTo(285, y(product));
        ctx.lineTo(320, y(product));

        ctx.stroke();

        ctx.setLineDash([]);

    }

    // Purple reaction curve

    ctx.strokeStyle = "#A58ACB";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(55, y(reactant));
    ctx.lineTo(120, y(reactant));

    ctx.bezierCurveTo(
        145, y(reactant),
        145, y(peak),
        187, y(peak)
    );

    ctx.bezierCurveTo(
        228, y(peak),
        230, y(product),
        262, y(product)
    );

    ctx.lineTo(288, y(product));

    ctx.stroke();

    // Activation energy arrow

    if (detailed) {

        drawArrow(
            ctx,
            104,
            y(peak),
            y(reactant),
            "#806A92",
            true
        );

        ctx.fillStyle = "#59466C";
        ctx.font = "12px sans-serif";
        ctx.textAlign = "right";

        ctx.fillText(
            "Eₐ",
            97,
            (y(peak) + y(reactant)) / 2
        );

        // Enthalpy change arrow

        drawArrow(
            ctx,
            320,
            y(reactant),
            y(product),
            "#659E82",
            false
        );

        ctx.fillStyle = "#42684C";
        ctx.textAlign = "left";

        ctx.fillText(
            "ΔH",
            327,
            (y(reactant) + y(product)) / 2
        );

    }

    // Labels

    ctx.font = "10px sans-serif";
    ctx.fillStyle = "#59466C";
    ctx.textAlign = "center";

    ctx.fillText(
        "Reactants",
        85,
        y(reactant) + 15
    );

    ctx.fillText(
        "Products",
        273,
        y(product) + 15
    );

    ctx.fillText(
        "Transition state",
        187,
        y(peak) - 12
    );

}

    function drawArrow(ctx, x, startY, endY, color, bothEnds) {

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;

        const direction = Math.sign(endY - startY);

        ctx.beginPath();

        ctx.moveTo(x, startY);
        ctx.lineTo(x, endY);

        ctx.moveTo(x - 4, endY - 6 * direction);
        ctx.lineTo(x, endY);
        ctx.lineTo(x + 4, endY - 6 * direction);

        if (bothEnds) {

            ctx.moveTo(x - 4, startY + 6 * direction);
            ctx.lineTo(x, startY);
            ctx.lineTo(x + 4, startY + 6 * direction);

        }

        ctx.stroke();

    }

    // Static lesson graphs

    drawGraph(
        document.getElementById("energy-intro-graph"),
        "exo",
        60
    );

    drawGraph(
        document.getElementById("energy-exo-graph"),
        "exo",
        60,
        false
    );

    drawGraph(
        document.getElementById("energy-endo-graph"),
        "endo",
        60,
        false
    );

    // Interactive graph

    function updateLab() {

        const activation = Number(slider.value);

        const reactant = 40;

        const product =
            reactionType === "exo" ? 15 : 65;

        const peak = reactant + activation;

        const enthalpy = product - reactant;

        const reverse = peak - product;

        drawGraph(
            document.getElementById("energy-lab-graph"),
            reactionType,
            activation
        );

        document.getElementById("energy-slider-value")
            .textContent = `${activation} kJ/mol`;

        document.getElementById("energy-forward")
            .textContent = `${activation} kJ/mol`;

        document.getElementById("energy-reverse")
            .textContent = `${reverse} kJ/mol`;

        document.getElementById("energy-enthalpy")
            .textContent =
                `${enthalpy > 0 ? "+" : ""}${enthalpy} kJ/mol`;

        const enthalpyBox =
            document.getElementById("energy-enthalpy-box");

        enthalpyBox.style.background =
            reactionType === "exo"
                ? "#D8EEDB"
                : "#FAD4E2";

        document.getElementById("energy-explanation")
            .textContent =
                reactionType === "exo"
                    ? "Products have lower energy than reactants, so the reaction is exothermic."
                    : "Products have higher energy than reactants, so the reaction is endothermic.";

        buttons.forEach(button => {

            const selected =
                button.dataset.energyType === reactionType;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            reactionType = button.dataset.energyType;

            updateLab();

        });

    });

    slider.addEventListener("input", updateLab);

    document.getElementById("energy-reset")
        .addEventListener("click", () => {

            reactionType = "exo";

            slider.value = 60;

            updateLab();

        });

    updateLab();

})();