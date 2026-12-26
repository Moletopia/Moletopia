const matterData = {

    solid: {

        name: "Solid",
        shape: "Fixed",
        volume: "Nearly fixed",
        movement: "Vibrate around fixed positions",
        spacing: "Close together",
        color: "#BBA0DD"

    },

    liquid: {

        name: "Liquid",
        shape: "Takes the container's shape",
        volume: "Nearly fixed",
        movement: "Slide past one another",
        spacing: "Close together",
        color: "#94C2A5"

    },

    gas: {

        name: "Gas",
        shape: "Fills the container",
        volume: "Variable",
        movement: "Move freely in random directions",
        spacing: "Far apart",
        color: "#E4A7C1"

    }

};

const matterGroup = document.getElementById("matter-particles");

const svgNamespace = "http://www.w3.org/2000/svg";

let matterState = "solid";

let matterParticles = [];

let pausedMatter =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const particleRadius = 8;

function createMatterParticles(state) {

    matterGroup.innerHTML = "";

    matterParticles = [];

    for (let i = 0; i < 16; i++) {

        let x;
        let y;

        if (state === "solid") {

            x = 120 + (i % 4) * 20;

            y = 90 + Math.floor(i / 4) * 20;

        } else if (state === "liquid") {

            x = 80 + (i % 8) * 20;

            y = 130 + Math.floor(i / 8) * 20;

        } else {

            x = 90 + (i % 4) * 40;

            y = 25 + Math.floor(i / 4) * 40;

        }

        const circle = document.createElementNS(
            svgNamespace, "circle"
        );

        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);

        circle.setAttribute("r", particleRadius);

        circle.setAttribute(
            "fill", matterData[state].color
        );

        matterGroup.appendChild(circle);

        const speed = state === "gas" ? 1.3 : 0.45;

        const angle = Math.random() * Math.PI * 2;

        matterParticles.push({

            element: circle,

            x: x,
            y: y,

            originalX: x,
            originalY: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            phase: Math.random() * Math.PI * 2

        });

    }

}

function updateMatter(state) {

    matterState = state;

    const info = matterData[state];

    document.getElementById("matter-name").textContent =
        info.name;

    document.getElementById("matter-shape").textContent =
        info.shape;

    document.getElementById("matter-volume").textContent =
        info.volume;

    document.getElementById("matter-movement").textContent =
        info.movement;

    document.getElementById("matter-spacing").textContent =
        info.spacing;

    document.querySelectorAll(".states-buttons button")
        .forEach(button => {

            const selected = button.dataset.matter === state;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

    createMatterParticles(state);

}

function resolveMatterCollisions() {

    for (let i = 0; i < matterParticles.length; i++) {

        for (let j = i + 1; j < matterParticles.length; j++) {

            const a = matterParticles[i];
            const b = matterParticles[j];

            let dx = b.x - a.x;
            let dy = b.y - a.y;

            let distance = Math.hypot(dx, dy);

            const minimumDistance = particleRadius * 2;

            if (distance > 0 && distance < minimumDistance) {

                const nx = dx / distance;
                const ny = dy / distance;

                const overlap = (minimumDistance - distance) / 2;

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

let lastMatterFrame = 0;

function animateMatter(time) {

    const step = lastMatterFrame
        ? Math.min((time - lastMatterFrame) / 16.67, 2)
        : 1;

    lastMatterFrame = time;

    if (!pausedMatter) {

        matterParticles.forEach(particle => {

            if (matterState === "solid") {

                particle.x = particle.originalX +
                    Math.sin(time / 130 + particle.phase) * 1.3;

                particle.y = particle.originalY +
                    Math.cos(time / 130 + particle.phase) * 1.3;

            } else {

                particle.x += particle.vx * step;

                particle.y += particle.vy * step;

            }

        });

        if (matterState !== "solid") {

            resolveMatterCollisions();

            const minX = 75;
            const maxX = 225;

            const minY = matterState === "liquid" ? 117 : 17;

            const maxY = 163;

            matterParticles.forEach(particle => {

                if (particle.x < minX) {

                    particle.x = minX;

                    particle.vx = Math.abs(particle.vx);

                }

                if (particle.x > maxX) {

                    particle.x = maxX;

                    particle.vx = -Math.abs(particle.vx);

                }

                if (particle.y < minY) {

                    particle.y = minY;

                    particle.vy = Math.abs(particle.vy);

                }

                if (particle.y > maxY) {

                    particle.y = maxY;

                    particle.vy = -Math.abs(particle.vy);

                }

            });

        }

        matterParticles.forEach(particle => {

            particle.element.setAttribute("cx", particle.x);

            particle.element.setAttribute("cy", particle.y);

        });

    }

    requestAnimationFrame(animateMatter);

}

document.querySelectorAll(".states-buttons button")
    .forEach(button => {

        button.addEventListener("click", () => {

            updateMatter(button.dataset.matter);

        });

    });

const pauseMatterButton =
    document.getElementById("pause-matter");

function updatePauseLabel() {

    pauseMatterButton.textContent = pausedMatter
        ? "Resume movement"
        : "Pause movement";

}

pauseMatterButton.addEventListener("click", () => {

    pausedMatter = !pausedMatter;

    updatePauseLabel();

});

updateMatter("solid");

updatePauseLabel();

requestAnimationFrame(animateMatter);