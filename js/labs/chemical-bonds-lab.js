
const bondAtoms = [
    { symbol: "H", name: "Hydrogen", en: 2.20 },
    { symbol: "C", name: "Carbon", en: 2.55 },
    { symbol: "N", name: "Nitrogen", en: 3.04 },
    { symbol: "O", name: "Oxygen", en: 3.44 },
    { symbol: "F", name: "Fluorine", en: 3.98 },
    { symbol: "Cl", name: "Chlorine", en: 3.16 },
    { symbol: "Br", name: "Bromine", en: 2.96 }
];

const bondAtomA = document.getElementById("bond-atom-a");
const bondAtomB = document.getElementById("bond-atom-b");
const bondDiagram = document.getElementById("bond-diagram");
const bondControls = document.getElementById("bond-controls");

const bondCalculation = document.getElementById(
    "bond-calculation-result"
);

const bondResultTitle = document.getElementById(
    "bond-result-title"
);

const bondResultDescription = document.getElementById(
    "bond-result-description"
);

const bondDiscovery = document.getElementById(
    "bond-discovery"
);

const bondTabs = document.querySelectorAll(".bond-lab-tab");

let bondMode = "covalent";

// Fill both dropdown menus

bondAtoms.forEach(atom => {

    const option = document.createElement("option");

    option.value = atom.symbol;
    option.textContent = `${atom.name} (${atom.symbol})`;

    bondAtomA.appendChild(option);
    bondAtomB.appendChild(option.cloneNode(true));

});

bondAtomA.value = "H";
bondAtomB.value = "Cl";

// Draw a covalent bond

function drawCovalentBond(first, second) {

    const difference = Math.abs(first.en - second.en);

    const shift = (second.en - first.en) * 17;

    const electronX = 160 + shift;

    let charges = "";

    if (difference > 0.4) {

        const firstCharge =
            first.en > second.en ? "δ−" : "δ+";

        const secondCharge =
            second.en > first.en ? "δ−" : "δ+";

        charges = `
            <text x="82" y="20"
                font-size="18" fill="#806A92">
                ${firstCharge}
            </text>

            <text x="235" y="20"
                font-size="18" fill="#806A92">
                ${secondCharge}
            </text>
        `;
    }

    bondDiagram.innerHTML = `

        <circle cx="120" cy="80" r="57"
            fill="#FFE8B5"
            fill-opacity="0.8"
            stroke="#D9BA78"
            stroke-width="2"/>

        <circle cx="200" cy="80" r="57"
            fill="#FAD4E2"
            fill-opacity="0.7"
            stroke="#D8A4B9"
            stroke-width="2"/>

        <ellipse cx="${electronX}" cy="80"
            rx="23" ry="32"
            fill="#BBA0DD"
            opacity="0.25"/>

        <circle cx="${electronX}" cy="72"
            r="4" fill="#806A92"/>

        <circle cx="${electronX}" cy="88"
            r="4" fill="#806A92"/>

        <g fill="#59466C"
            text-anchor="middle"
            font-size="26"
            font-weight="bold">

            <text x="102" y="89">${first.symbol}</text>

            <text x="218" y="89">${second.symbol}</text>

        </g>

        ${charges}

        <g fill="#806A92"
            text-anchor="middle"
            font-size="14">

            <text x="102" y="158">
                EN: ${first.en.toFixed(2)}
            </text>

            <text x="218" y="158">
                EN: ${second.en.toFixed(2)}
            </text>

        </g>
    `;

    document.getElementById("bond-difference")
        .textContent = difference.toFixed(2);

    document.getElementById("bond-equation")
        .textContent =
        `|${first.en.toFixed(2)} − ${second.en.toFixed(2)}| = ${difference.toFixed(2)}`;

    if (difference === 0) {

        bondResultTitle.textContent = "Nonpolar Covalent";

        bondResultDescription.textContent =
            "Both atoms attract the shared electrons equally.";

        bondDiscovery.textContent =
            "Try choosing two different atoms. What happens to the shared electrons?";

    } else {

        const stronger =
            first.en > second.en ? first : second;

        bondResultTitle.textContent =
            difference <= 0.4
                ? "Nonpolar or Weakly Polar"
                : "Polar Covalent";

        bondResultDescription.textContent =
            `${stronger.name} attracts the shared electrons more strongly.`;

        bondDiscovery.textContent =
            "Notice how the electrons move closer to the more electronegative atom!";
    }
}

// Draw an ionic lattice

function drawIonicBond() {

    let ions = "";

    for (let row = 0; row < 2; row++) {

        for (let col = 0; col < 4; col++) {

            const x = 70 + col * 60;
            const y = 45 + row * 60;

            const positive = (row + col) % 2 === 0;

            const color =
                positive ? "#FFE8B5" : "#FAD4E2";

            const symbol = positive ? "Na⁺" : "Cl⁻";

            ions += `

                <circle cx="${x}" cy="${y}"
                    r="27"
                    fill="${color}"
                    stroke="#D9BA78"
                    stroke-width="1.5"/>

                <text x="${x}" y="${y + 5}"
                    text-anchor="middle"
                    font-size="16"
                    fill="#59466C">
                    ${symbol}
                </text>

            `;
        }
    }

    bondDiagram.innerHTML = `

        ${ions}

        <text x="160" y="160"
            text-anchor="middle"
            font-size="14"
            fill="#806A92">

            Sodium chloride lattice

        </text>
    `;

    bondResultTitle.textContent = "Ionic Bonding — NaCl";

    bondResultDescription.textContent =
        "Positive sodium ions and negative chloride ions attract each other in a repeating structure.";

    bondDiscovery.textContent =
        "Ionic compounds form large structures, not separate pairs of ions!";
}

// Draw metallic bonding

function drawMetallicBond() {

    let metalCores = "";

    for (let row = 0; row < 2; row++) {

        for (let col = 0; col < 3; col++) {

            const x = 65 + col * 95;
            const y = 40 + row * 65;

            metalCores += `

                <circle cx="${x}" cy="${y}"
                    r="24"
                    fill="#FFE8B5"
                    stroke="#D9BA78"
                    stroke-width="2"/>

                <text x="${x}" y="${y + 7}"
                    text-anchor="middle"
                    font-size="23"
                    fill="#59466C">+</text>
            `;
        }
    }

    const electronPositions = [
        [110, 25], [210, 25],
        [30, 72], [110, 72],
        [210, 72], [290, 72],
        [110, 120], [210, 120]
    ];

    let electrons = "";

    electronPositions.forEach(position => {

        electrons += `

            <circle cx="${position[0]}"
                cy="${position[1]}"
                r="5"
                fill="#BBA0DD">

                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="-8 0; 8 0; -8 0"
                    dur="3s"
                    repeatCount="indefinite"/>

            </circle>
        `;
    });

    bondDiagram.innerHTML = `

        ${metalCores}
        ${electrons}

        <text x="160" y="160"
            text-anchor="middle"
            font-size="14"
            fill="#806A92">

            Mobile electrons

        </text>
    `;

    bondResultTitle.textContent = "Metallic Bonding — Cu";

    bondResultDescription.textContent =
        "Positive metal ion cores are attracted to electrons that can move throughout the metal.";

    bondDiscovery.textContent =
        "These mobile electrons help explain why metals conduct electricity!";
}

// Update the explorer

function updateBondLab() {

    bondControls.hidden = bondMode !== "covalent";

    bondCalculation.hidden = bondMode !== "covalent";

    bondTabs.forEach(tab => {

        tab.classList.toggle(
            "active",
            tab.dataset.bond === bondMode
        );

        tab.setAttribute(
            "aria-pressed",
            String(tab.dataset.bond === bondMode)
        );

    });

    if (bondMode === "covalent") {

        const first = bondAtoms.find(
            atom => atom.symbol === bondAtomA.value
        );

        const second = bondAtoms.find(
            atom => atom.symbol === bondAtomB.value
        );

        drawCovalentBond(first, second);

    } else if (bondMode === "ionic") {

        drawIonicBond();

    } else {

        drawMetallicBond();

    }
}

// Controls

bondTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        bondMode = tab.dataset.bond;

        updateBondLab();

    });
});

bondAtomA.addEventListener("change", updateBondLab);

bondAtomB.addEventListener("change", updateBondLab);

document.getElementById("reset-bond-lab")
    .addEventListener("click", () => {

        bondMode = "covalent";

        bondAtomA.value = "H";

        bondAtomB.value = "Cl";

        updateBondLab();

    });

updateBondLab();
