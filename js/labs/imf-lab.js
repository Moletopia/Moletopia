const imfData = {

    CH4: {
        name: "London Dispersion Forces",
        description: "Methane is nonpolar. Temporary dipoles cause attractions. This is a simplified 2D sketch.",
        temperature: "−162°C"
    },

    HCl: {
        name: "Dipole–Dipole Forces",
        description: "The positive end of one polar HCl molecule attracts the negative end of another.",
        temperature: "−85°C"
    },

    H2O: {
        name: "Hydrogen Bonding",
        description: "Water contains polar O–H bonds and can form hydrogen bonds.",
        temperature: "100°C"
    }

};

function drawAtom(x, y, radius, label, color) {

    return `
        <circle cx="${x}" cy="${y}" r="${radius}"
            fill="${color}"/>

        <text x="${x}" y="${y + 5}"
            text-anchor="middle"
            font-size="15"
            fill="#59466C">${label}</text>
    `;

}

function drawBond(x1, y1, x2, y2) {

    return `
        <line x1="${x1}" y1="${y1}"
            x2="${x2}" y2="${y2}"
            stroke="#806A92"
            stroke-width="5"/>
    `;

}

function drawAttraction(x1, y1, x2, y2) {

    return `
        <line x1="${x1}" y1="${y1}"
            x2="${x2}" y2="${y2}"
            stroke="#A484C6"
            stroke-width="3"
            stroke-dasharray="5 5"/>
    `;

}

function drawWater(x) {

    return `
        ${drawBond(x, 52, x - 36, 85)}
        ${drawBond(x, 52, x + 36, 85)}

        ${drawAtom(x, 52, 23, "O", "#F2B7CE")}
        ${drawAtom(x - 36, 85, 15, "H", "#E5D5FA")}
        ${drawAtom(x + 36, 85, 15, "H", "#E5D5FA")}

        <text x="${x}" y="20"
            text-anchor="middle"
            font-size="12"
            fill="#806A92">δ−</text>

        <text x="${x + 36}" y="115"
            text-anchor="middle"
            font-size="12"
            fill="#806A92">δ+</text>
    `;

}

function drawHCl(x) {

    return `
        ${drawBond(x, 72, x + 48, 72)}

        ${drawAtom(x, 72, 18, "H", "#E5D5FA")}
        ${drawAtom(x + 48, 72, 27, "Cl", "#B9DCC4")}

        <text x="${x}" y="34"
            text-anchor="middle"
            font-size="12"
            fill="#806A92">δ+</text>

        <text x="${x + 48}" y="34"
            text-anchor="middle"
            font-size="12"
            fill="#806A92">δ−</text>
    `;

}

function drawMethane(x) {

    const positions = [
        [x, 40],
        [x - 35, 75],
        [x + 35, 75],
        [x, 110]
    ];

    let drawing = "";

    positions.forEach(([hx, hy]) => {

        drawing += drawBond(x, 75, hx, hy);

        drawing += drawAtom(
            hx, hy, 13, "H", "#E5D5FA"
        );

    });

    drawing += drawAtom(x, 75, 19, "C", "#BBA0DD");

    return drawing;

}

function updateIMF(molecule) {

    const info = imfData[molecule];

    let drawing = "";

    if (molecule === "H2O") {

        drawing = `
            ${drawWater(72)}
            ${drawWater(248)}
            ${drawAttraction(123, 80, 226, 57)}

            <text x="172" y="42"
                text-anchor="middle"
                font-size="11"
                fill="#806A92">
                Hydrogen bond
            </text>
        `;

    } else if (molecule === "HCl") {

        drawing = `
            ${drawHCl(45)}
            ${drawHCl(210)}
            ${drawAttraction(122, 72, 190, 72)}
        `;

    } else {

        drawing = `
            ${drawMethane(70)}
            ${drawMethane(250)}
            ${drawAttraction(120, 75, 200, 75)}

            <text x="160" y="25"
                text-anchor="middle"
                font-size="11"
                fill="#806A92">
                Temporary attraction
            </text>
        `;

    }

    document.getElementById("imf-model").innerHTML = `
        <svg viewBox="0 0 320 150"
            role="img"
            aria-label="Molecular attraction diagram">

            ${drawing}

        </svg>
    `;

    document.getElementById("imf-name").textContent =
        info.name;

    document.getElementById("imf-description").textContent =
        info.description;

    document.getElementById("imf-temperature").textContent =
        info.temperature;

    document.querySelectorAll(".imf-buttons button")
        .forEach(button => {

            const selected =
                button.dataset.molecule === molecule;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

}

document.querySelectorAll(".imf-buttons button")
    .forEach(button => {

        button.addEventListener("click", () => {

            updateIMF(button.dataset.molecule);

        });

    });

updateIMF("H2O");

const imfChallenges = [

    {
        molecule: "H₂O",
        prompt: "Which forces occur between water molecules?",
        correct: ["dispersion", "dipole", "hydrogen"],
        explanation: "Water is polar and has O–H bonds, so all three molecular attractions apply."
    },

    {
        molecule: "CO₂",
        prompt: "Which forces occur between carbon dioxide molecules?",
        correct: ["dispersion"],
        explanation: "CO₂ is nonpolar because its bond dipoles cancel."
    },

    {
        molecule: "HCl",
        prompt: "Which forces occur between hydrogen chloride molecules?",
        correct: ["dispersion", "dipole"],
        explanation: "HCl is polar but does not meet the usual AP Chemistry hydrogen-bonding criteria."
    },

    {
        molecule: "NH₃",
        prompt: "Which forces occur between ammonia molecules?",
        correct: ["dispersion", "dipole", "hydrogen"],
        explanation: "Ammonia is polar and contains N–H bonds and a nitrogen lone pair."
    },

    {
        molecule: "Na⁺ + H₂O",
        prompt: "What attraction occurs directly between the sodium ion and water?",
        correct: ["ion"],
        explanation: "The positive sodium ion attracts the partially negative oxygen end of water."
    }

];

let imfChallengeIndex = 0;

const imfCheckboxes = document.querySelectorAll(
    ".imf-check-options input"
);

const imfFeedback = document.getElementById(
    "imf-challenge-feedback"
);

function loadIMFChallenge() {

    const challenge = imfChallenges[imfChallengeIndex];

    document.getElementById(
        "imf-challenge-molecule"
    ).textContent = challenge.molecule;

    document.getElementById(
        "imf-challenge-prompt"
    ).textContent = challenge.prompt;

    imfCheckboxes.forEach(box => {
        box.checked = false;
    });

    imfFeedback.textContent = "";

}

document.getElementById("imf-check")
    .addEventListener("click", () => {

        const challenge = imfChallenges[imfChallengeIndex];

        const selected = Array.from(imfCheckboxes)
            .filter(box => box.checked)
            .map(box => box.value);

        const correct =
            selected.length === challenge.correct.length &&
            challenge.correct.every(answer =>
                selected.includes(answer)
            );

        if (correct) {

            imfFeedback.textContent =
                "Amazing work! " + challenge.explanation;

            imfFeedback.style.color = "#42684C";

        } else {

            imfFeedback.textContent =
                "Not quite! Remember that more than one force can be present.";

            imfFeedback.style.color = "#A76C85";

        }

    });

document.getElementById("imf-next")
    .addEventListener("click", () => {

        imfChallengeIndex =
            (imfChallengeIndex + 1) % imfChallenges.length;

        loadIMFChallenge();

    });

loadIMFChallenge();