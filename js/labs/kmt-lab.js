const kmtSlider = document.getElementById("kmt-temperature");

const kmtR = 8.314;

const kmtNamespace = "http://www.w3.org/2000/svg";

let kmtPaused = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const kmtParticles = [];

function createKMTParticles(gas, mobileMass, color) {

    const container = document.getElementById(
        `${gas}-particles`
    );

    for (let i = 0; i < 5; i++) {

        const group = document.createElementNS(
            kmtNamespace, "g"
        );

        const numberOfAtoms = gas === "helium" ? 1 : 2;

        for (let atom = 0; atom < numberOfAtoms; atom++) {

            const circle = document.createElementNS(
                kmtNamespace, "circle"
            );

            const offset = numberOfAtoms === 1
                ? 0
                : atom === 0 ? -5 : 5;

            circle.setAttribute("cx", offset);

            circle.setAttribute("cy", 0);

            circle.setAttribute("r", 6);

            circle.setAttribute("fill", color);

            group.appendChild(circle);

        }

        container.appendChild(group);

        const angle = Math.random() * Math.PI * 2;

        kmtParticles.push({

            element: group,

            mass: mobileMass,

            x: 25 + (i % 3) * 50,

            y: 30 + Math.floor(i / 3) * 55,

            vx: Math.cos(angle),

            vy: Math.sin(angle)

        });

    }

}

function calculateKMTSpeed(mass, temperature) {

    return Math.sqrt(3 * kmtR * temperature / mass);

}

function updateKMT() {

    const temperature = Number(kmtSlider.value);

    const heliumSpeed = calculateKMTSpeed(
        0.00400, temperature
    );

    const nitrogenSpeed = calculateKMTSpeed(
        0.02802, temperature
    );

    const energy = 1.5 * kmtR * temperature / 1000;

    document.getElementById(
        "kmt-temperature-value"
    ).textContent = `${temperature} K`;

    document.getElementById(
        "helium-speed"
    ).textContent =
        `${Math.round(heliumSpeed)} m/s`;

    document.getElementById(
        "nitrogen-speed"
    ).textContent =
        `${Math.round(nitrogenSpeed)} m/s`;

    document.getElementById(
        "kmt-energy-value"
    ).textContent =
        `${energy.toFixed(2)} kJ/mol`;

    document.getElementById("helium-bar").style.width =
        `${heliumSpeed / 2000 * 100}%`;

    document.getElementById("nitrogen-bar").style.width =
        `${nitrogenSpeed / 2000 * 100}%`;

    const fill = (temperature - 200) / 400 * 100;

    kmtSlider.style.setProperty("--fill", `${fill}%`);

}

let lastKMTFrame = 0;

function animateKMT(time) {

    const step = lastKMTFrame
        ? Math.min((time - lastKMTFrame) / 16.67, 2)
        : 1;

    lastKMTFrame = time;

    if (!kmtPaused) {

        const temperature = Number(kmtSlider.value);

        kmtParticles.forEach(particle => {

            const speed =
                calculateKMTSpeed(
                    particle.mass,
                    temperature
                ) / 550;

            particle.x += particle.vx * speed * step;

            particle.y += particle.vy * speed * step;

            if (particle.x < 15 || particle.x > 145) {

                particle.x = Math.max(
                    15, Math.min(145, particle.x)
                );

                particle.vx *= -1;

            }

            if (particle.y < 12 || particle.y > 108) {

                particle.y = Math.max(
                    12, Math.min(108, particle.y)
                );

                particle.vy *= -1;

            }

            particle.element.setAttribute(
                "transform",
                `translate(${particle.x} ${particle.y})`
            );

        });

    }

    requestAnimationFrame(animateKMT);

}

function drawKMTDistribution() {

    const mass = 0.02802;

    function distribution(speed, temperature) {

        const coefficient =
            mass / (2 * Math.PI * kmtR * temperature);

        return 4 * Math.PI *
            Math.pow(coefficient, 1.5) *
            speed * speed *
            Math.exp(
                -mass * speed * speed /
                (2 * kmtR * temperature)
            );

    }

    let maximum = 0;

    for (let speed = 0; speed <= 1600; speed += 10) {

        maximum = Math.max(

            maximum,

            distribution(speed, 250),

            distribution(speed, 500)

        );

    }

    function curve(temperature) {

        let points = "";

        for (let speed = 0; speed <= 1600; speed += 10) {

            const x = 40 + speed / 1600 * 275;

            const y = 145 -
                distribution(speed, temperature) /
                maximum * 115;

            points += `${x},${y} `;

        }

        return points;

    }

    document.getElementById(
        "kmt-distribution-graph"
    ).innerHTML = `

        <line x1="40" y1="145"
            x2="320" y2="145"
            stroke="#59466C"
            stroke-width="2"/>

        <line x1="40" y1="145"
            x2="40" y2="15"
            stroke="#59466C"
            stroke-width="2"/>

        <polyline points="${curve(250)}"
            fill="none"
            stroke="#A9C7ED"
            stroke-width="4"
            stroke-linejoin="round"/>

        <polyline points="${curve(500)}"
            fill="none"
            stroke="#BBA0DD"
            stroke-width="4"
            stroke-linejoin="round"/>

        <text x="180" y="174"
            text-anchor="middle"
            font-size="12"
            fill="#59466C">
            Particle speed
        </text>

        <text x="14" y="80"
            transform="rotate(-90 14 80)"
            text-anchor="middle"
            font-size="11"
            fill="#59466C">
            Relative speed density
        </text>

    `;

}

const pauseKMTButton = document.getElementById("pause-kmt");

function updateKMTPause() {

    pauseKMTButton.textContent = kmtPaused
        ? "Resume movement"
        : "Pause movement";

}

kmtSlider.addEventListener("input", updateKMT);

pauseKMTButton.addEventListener("click", () => {

    kmtPaused = !kmtPaused;

    updateKMTPause();

});

document.getElementById("reset-kmt")
    .addEventListener("click", () => {

        kmtSlider.value = 300;

        updateKMT();

    });

createKMTParticles("helium", 0.00400, "#BBA0DD");

createKMTParticles("nitrogen", 0.02802, "#A9C7ED");

kmtParticles.forEach(particle => {

    particle.element.setAttribute(
        "transform",
        `translate(${particle.x} ${particle.y})`
    );

});

drawKMTDistribution();

updateKMT();

updateKMTPause();

requestAnimationFrame(animateKMT);