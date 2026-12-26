(() => {

    const canvas =
        document.getElementById("collision-canvas");

    const ctx = canvas.getContext("2d");

    const tempSlider =
        document.getElementById("collision-temp");

    const countSlider =
        document.getElementById("collision-count");

    const pauseButton =
        document.getElementById("collision-pause");

    let temperature = 300;
    let particleCount = 12;
    let running = true;

    const radius = 12;

    let particles = [];

    function createParticles() {

        particles = [];

        for (let i = 0; i < 24; i++) {

            const angle = Math.random() * Math.PI * 2;

            particles.push({

                x: 45 + (i % 6) * 100,

                y: 38 + Math.floor(i / 6) * 72,

                vx: Math.cos(angle),

                vy: Math.sin(angle),

                color: i % 2 === 0
                    ? "#BBA0DD"
                    : "#A4CCAE"

            });

        }

    }

    function updateValues() {

        temperature = Number(tempSlider.value);

        particleCount = Number(countSlider.value);

        document.getElementById("collision-temp-label")
            .textContent = `${temperature} K`;

        document.getElementById("collision-count-label")
            .textContent = particleCount;

        document.getElementById("collision-speed")
            .textContent =
                `${Math.sqrt(temperature / 300).toFixed(2)}×`;

        document.getElementById("collision-concentration")
            .textContent =
                `${(particleCount / 12).toFixed(2)}×`;

    }

    function moveParticles(step) {

        const speed =
            1.8 * Math.sqrt(temperature / 300) * step;

        for (let i = 0; i < particleCount; i++) {

            const p = particles[i];

            p.x += p.vx * speed;
            p.y += p.vy * speed;

            if (p.x < radius) {

                p.x = radius;
                p.vx = Math.abs(p.vx);

            }

            if (p.x > canvas.width - radius) {

                p.x = canvas.width - radius;
                p.vx = -Math.abs(p.vx);

            }

            if (p.y < radius) {

                p.y = radius;
                p.vy = Math.abs(p.vy);

            }

            if (p.y > canvas.height - radius) {

                p.y = canvas.height - radius;
                p.vy = -Math.abs(p.vy);

            }

        }

        // Simplified elastic collisions

        for (let i = 0; i < particleCount; i++) {

            for (let j = i + 1; j < particleCount; j++) {

                const a = particles[i];
                const b = particles[j];

                const dx = b.x - a.x;
                const dy = b.y - a.y;

                const distance = Math.hypot(dx, dy);

                if (distance < radius * 2 && distance > 0) {

                    const nx = dx / distance;
                    const ny = dy / distance;

                    const overlap =
                        (radius * 2 - distance) / 2;

                    a.x -= nx * overlap;
                    a.y -= ny * overlap;

                    b.x += nx * overlap;
                    b.y += ny * overlap;

                    const relativeVelocity =
                        (a.vx - b.vx) * nx +
                        (a.vy - b.vy) * ny;

                    if (relativeVelocity > 0) {

                        a.vx -= relativeVelocity * nx;
                        a.vy -= relativeVelocity * ny;

                        b.vx += relativeVelocity * nx;
                        b.vy += relativeVelocity * ny;

                    }

                }

            }

        }

    }

    function drawParticles() {

        ctx.clearRect(
            0, 0, canvas.width, canvas.height
        );

        for (let i = 0; i < particleCount; i++) {

            const p = particles[i];

            ctx.beginPath();

            ctx.arc(
                p.x, p.y, radius,
                0, Math.PI * 2
            );

            ctx.fillStyle = p.color;
            ctx.fill();

            ctx.strokeStyle = "#8B7B9C";
            ctx.lineWidth = 1.5;
            ctx.stroke();

        }

    }

    let lastTime = null;

    function animate(time) {

        const step = lastTime === null
            ? 1
            : Math.min((time - lastTime) / 16.67, 2);

        lastTime = time;

        if (running) {
            moveParticles(step);
        }

        drawParticles();

        requestAnimationFrame(animate);

    }

    tempSlider.addEventListener("input", updateValues);

    countSlider.addEventListener("input", updateValues);

    pauseButton.addEventListener("click", () => {

        running = !running;

        pauseButton.textContent =
            running ? "Pause" : "Resume";

    });

    document.getElementById("collision-reset")
        .addEventListener("click", () => {

            tempSlider.value = 300;

            countSlider.value = 12;

            running = true;

            pauseButton.textContent = "Pause";

            createParticles();

            updateValues();

        });

    createParticles();

    updateValues();

    requestAnimationFrame(animate);

})();