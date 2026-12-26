(() => {

    const slider = document.getElementById("rates-slider");
    const canvas = document.getElementById("rates-graph");
    const ctx = canvas.getContext("2d");

    const concentrations = [
        1.00, 0.72, 0.52, 0.38, 0.28, 0.20
    ];

    function drawGraph(index) {

        ctx.setTransform(2, 0, 0, 2, 0, 0);
        ctx.clearRect(0, 0, 330, 220);

        const x = i => 45 + i * 52;
        const y = c => 180 - c * 150;

        ctx.font = "11px sans-serif";
        ctx.textAlign = "right";

        for (let c = 0; c <= 1.001; c += 0.25) {

            ctx.strokeStyle = "#EEE5F4";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(45, y(c));
            ctx.lineTo(305, y(c));
            ctx.stroke();

            ctx.fillStyle = "#806A92";
            ctx.fillText(c.toFixed(2), 37, y(c) + 4);

        }

        ctx.strokeStyle = "#59466C";
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        ctx.moveTo(45, 20);
        ctx.lineTo(45, 180);
        ctx.lineTo(305, 180);
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillStyle = "#59466C";

        for (let i = 0; i <= 5; i++) {
            ctx.fillText(i * 10, x(i), 195);
        }

        ctx.fillText("Time (s)", 175, 215);

        ctx.save();
        ctx.translate(10, 100);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText("[A] (M)", 0, 0);
        ctx.restore();

        ctx.strokeStyle = "#A58ACB";
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";

        ctx.beginPath();

        concentrations.forEach((c, i) => {

            if (i === 0) {
                ctx.moveTo(x(i), y(c));
            } else {
                ctx.lineTo(x(i), y(c));
            }

        });

        ctx.stroke();

        ctx.strokeStyle = "#659E82";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);

        ctx.beginPath();
        ctx.moveTo(x(0), y(1));
        ctx.lineTo(x(index), y(concentrations[index]));
        ctx.stroke();

        ctx.setLineDash([]);

        concentrations.forEach((c, i) => {

            ctx.fillStyle =
                i === index ? "#659E82" : "#A58ACB";

            ctx.beginPath();
            ctx.arc(x(i), y(c),
                i === index ? 6 : 3.5,
                0, Math.PI * 2);

            ctx.fill();

        });

    }

    function updateLab() {

        const index = Number(slider.value);
        const time = index * 10;
        const concentration = concentrations[index];

        const rate = (1 - concentration) / time;

        document.getElementById("rates-time").textContent =
            `${time} s`;

        document.getElementById("rates-concentration").textContent =
            `${concentration.toFixed(2)} M`;

        document.getElementById("rates-result").textContent =
            `${rate.toFixed(3)} M/s`;

        document.getElementById("rates-calculation").textContent =
            `−(${concentration.toFixed(2)} − 1.00) / ${time} = ${rate.toFixed(3)} M/s`;

        drawGraph(index);

    }

    slider.addEventListener("input", updateLab);

    document.getElementById("rates-reset")
        .addEventListener("click", () => {

            slider.value = 2;
            updateLab();

        });

    updateLab();

})();