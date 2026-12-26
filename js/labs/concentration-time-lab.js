(() => {

    let order = 1;
    let view = "raw";

    function concentration(t, reactionOrder) {

        if (reactionOrder === 0) {
            return 1 - 0.15 * t;
        }

        if (reactionOrder === 1) {
            return Math.exp(-0.5 * t);
        }

        return 1 / (1 + 0.5 * t);

    }

    function plotValue(t, reactionOrder, graphView) {

        const c = concentration(t, reactionOrder);

        if (graphView === "raw") {
            return c;
        }

        if (reactionOrder === 1) {
            return Math.log(c);
        }

        if (reactionOrder === 2) {
            return 1 / c;
        }

        return c;

    }

    function drawGraph(canvas, reactionOrder, graphView) {

        const ctx = canvas.getContext("2d");

        const width = canvas.width / 2;
        const height = canvas.height / 2;

        ctx.setTransform(2, 0, 0, 2, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const left = 50;
        const right = width - 15;
        const top = 15;
        const bottom = height - 40;

        let minY = 0;
        let maxY = 1;
        let label = "[A] (M)";

        if (graphView === "linear") {

            if (reactionOrder === 1) {

                minY = -3;
                maxY = 0;
                label = "ln[A]";

            } else if (reactionOrder === 2) {

                maxY = 4;
                label = "1/[A] (M⁻¹)";

            }

        }

        const x = t =>
            left + (t / 6) * (right - left);

        const y = value =>
            bottom -
            ((value - minY) / (maxY - minY)) *
            (bottom - top);

        ctx.font = "10px sans-serif";

        // Grid lines

        for (let i = 0; i <= 4; i++) {

            const value = minY +
                (maxY - minY) * i / 4;

            ctx.strokeStyle = "#EEE5F4";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(left, y(value));
            ctx.lineTo(right, y(value));
            ctx.stroke();

            ctx.fillStyle = "#806A92";
            ctx.textAlign = "right";

            ctx.fillText(
                value.toFixed(2),
                left - 7,
                y(value) + 3
            );

        }

        // Axes

        ctx.strokeStyle = "#59466C";
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        ctx.moveTo(left, top);
        ctx.lineTo(left, bottom);
        ctx.lineTo(right, bottom);
        ctx.stroke();

        ctx.fillStyle = "#59466C";
        ctx.textAlign = "center";

        for (let t = 0; t <= 6; t++) {
            ctx.fillText(t, x(t), bottom + 15);
        }

        ctx.fillText(
            "Time (s)",
            (left + right) / 2,
            height - 7
        );

        ctx.save();
        ctx.translate(12, (top + bottom) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText(label, 0, 0);
        ctx.restore();

        // Reaction curve

        ctx.strokeStyle = "#A58ACB";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();

        for (let i = 0; i <= 60; i++) {

            const t = i / 10;

            const value = plotValue(
                t,
                reactionOrder,
                graphView
            );

            if (i === 0) {
                ctx.moveTo(x(t), y(value));
            } else {
                ctx.lineTo(x(t), y(value));
            }

        }

        ctx.stroke();

    }

    // Lesson graphs

    drawGraph(
        document.getElementById("ct-zero-graph"),
        0,
        "linear"
    );

    drawGraph(
        document.getElementById("ct-first-graph"),
        1,
        "linear"
    );

    drawGraph(
        document.getElementById("ct-second-graph"),
        2,
        "linear"
    );

    const orderButtons =
        document.querySelectorAll("[data-ct-order]");

    const viewButtons =
        document.querySelectorAll("[data-ct-view]");

    function updateLab() {

        drawGraph(
            document.getElementById("ct-lab-graph"),
            order,
            view
        );

        const isLinear =
            order === 0 || view === "linear";

        document.getElementById("ct-graph-title")
            .textContent = isLinear
                ? "Linear Relationship"
                : "Nonlinear Relationship";

        const descriptions = [

            "Zero-order reactions produce a straight line when [A] is plotted against time.",

            "First-order reactions produce a straight line when ln[A] is plotted against time.",

            "Second-order reactions produce a straight line when 1/[A] is plotted against time."

        ];

        document.getElementById("ct-graph-description")
            .textContent = descriptions[order];

        orderButtons.forEach(button => {

            const selected =
                Number(button.dataset.ctOrder) === order;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

        viewButtons.forEach(button => {

            const selected =
                button.dataset.ctView === view;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

    }

    orderButtons.forEach(button => {

        button.addEventListener("click", () => {

            order = Number(button.dataset.ctOrder);

            updateLab();

        });

    });

    viewButtons.forEach(button => {

        button.addEventListener("click", () => {

            view = button.dataset.ctView;

            updateLab();

        });

    });

    document.getElementById("ct-reset")
        .addEventListener("click", () => {

            order = 1;

            view = "raw";

            updateLab();

        });

    updateLab();

})();