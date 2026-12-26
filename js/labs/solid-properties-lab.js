const solidData = {

    ionic: {
        name: "Ionic Solid",
        example: "NaCl",
        attraction: "Ion–ion attractions",
        melting: "Generally high",
        conductivity: "When molten or dissolved",
        hardness: "Hard and brittle"
    },

    molecular: {
        name: "Molecular Solid",
        example: "Ice (H₂O)",
        attraction: "Intermolecular forces",
        melting: "Generally low",
        conductivity: "Usually poor",
        hardness: "Often soft or brittle"
    },

    metallic: {
        name: "Metallic Solid",
        example: "Copper (Cu)",
        attraction: "Metallic bonding",
        melting: "Variable",
        conductivity: "Conducts as a solid or liquid",
        hardness: "Malleable and ductile"
    },

    network: {
        name: "Covalent Network Solid",
        example: "Diamond-type network",
        attraction: "Covalent bonds throughout",
        melting: "Generally very high",
        conductivity: "Usually poor; exceptions exist",
        hardness: "Often very hard"
    }

};

function solidParticle(x, y, radius, color, label = "") {

    return `
        <circle cx="${x}" cy="${y}" r="${radius}"
            fill="${color}"/>

        <text x="${x}" y="${y + 5}"
            text-anchor="middle"
            font-size="14"
            fill="#59466C">${label}</text>
    `;

}

function solidBond(x1, y1, x2, y2) {

    return `
        <line x1="${x1}" y1="${y1}"
            x2="${x2}" y2="${y2}"
            stroke="#806A92"
            stroke-width="4"/>
    `;

}

function drawSolid(type) {

    let model = "";

    if (type === "ionic") {

        for (let row = 0; row < 4; row++) {

            for (let col = 0; col < 5; col++) {

                const positive = (row + col) % 2 === 0;

                model += solidParticle(
                    66 + col * 42,
                    25 + row * 39,
                    16,
                    positive ? "#BBA0DD" : "#A9C7ED",
                    positive ? "+" : "−"
                );

            }

        }

    } else if (type === "molecular") {

        for (let row = 0; row < 3; row++) {

            for (let col = 0; col < 3; col++) {

                const x = 75 + col * 75;
                const y = 25 + row * 52;

                model += solidBond(x, y, x - 16, y + 15);
                model += solidBond(x, y, x + 16, y + 15);

                model += solidParticle(x, y, 12, "#F4B9D0");

                model += solidParticle(
                    x - 16, y + 15, 8, "#E5D5FA"
                );

                model += solidParticle(
                    x + 16, y + 15, 8, "#E5D5FA"
                );

            }

        }

    } else if (type === "metallic") {

        for (let row = 0; row < 3; row++) {

            for (let col = 0; col < 4; col++) {

                model += solidParticle(
                    78 + col * 48,
                    35 + row * 48,
                    17,
                    "#A8CEB5",
                    "+"
                );

            }

        }

        for (let row = 0; row < 2; row++) {

            for (let col = 0; col < 3; col++) {

                model += `
                    <circle cx="${102 + col * 48}"
                        cy="${59 + row * 48}"
                        r="5" fill="#BBA0DD"/>
                `;

            }

        }

    } else if (type === "network") {

        for (let row = 0; row < 3; row++) {

            for (let col = 0; col < 4; col++) {

                const x = 78 + col * 48;
                const y = 33 + row * 50;

                if (col < 3) {

                    model += solidBond(x, y, x + 48, y);

                }

                if (row < 2) {

                    model += solidBond(x, y, x, y + 50);

                }

            }

        }

        for (let row = 0; row < 3; row++) {

            for (let col = 0; col < 4; col++) {

                model += solidParticle(
                    78 + col * 48,
                    33 + row * 50,
                    13,
                    "#BBA0DD"
                );

            }

        }

    }

    document.getElementById("solid-model").innerHTML = `
        <svg viewBox="0 0 300 170"
             role="img"
             aria-label="Simplified ${type} solid structure">
            ${model}
        </svg>
    `;

}

function updateSolid(type) {

    const solid = solidData[type];

    document.getElementById("solid-name").textContent =
        solid.name;

    document.getElementById("solid-example").textContent =
        solid.example;

    document.getElementById("solid-attraction").textContent =
        solid.attraction;

    document.getElementById("solid-melting").textContent =
        solid.melting;

    document.getElementById("solid-conductivity").textContent =
        solid.conductivity;

    document.getElementById("solid-hardness").textContent =
        solid.hardness;

    document.querySelectorAll(".solid-buttons button")
        .forEach(button => {

            const selected = button.dataset.solid === type;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

    drawSolid(type);

}

document.querySelectorAll(".solid-buttons button")
    .forEach(button => {

        button.addEventListener("click", () => {

            updateSolid(button.dataset.solid);

        });

    });

updateSolid("ionic");