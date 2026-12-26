
// Bond information

const energyBonds = {

    H2: {
        symbol: "H",
        name: "Hydrogen",
        length: 74,
        strength: 436
    },

    Cl2: {
        symbol: "Cl",
        name: "Chlorine",
        length: 199,
        strength: 243
    },

    N2: {
        symbol: "N",
        name: "Nitrogen",
        length: 110,
        strength: 945
    }

};

// Lab elements

const energyDistance = document.getElementById(
    "energy-distance"
);

const energyAtoms = document.getElementById(
    "energy-atoms"
);

const energyGraph = document.getElementById(
    "energy-graph"
);

const energyTabs = document.querySelectorAll(
    ".energy-bond-tab"
);

const energyStatus = document.getElementById(
    "energy-status"
);

let selectedEnergyBond = "H2";

// Calculate the potential energy
// A simplified curve with a minimum at ratio = 1

function calculatePotentialEnergy(ratio, strength) {

    return strength * (
        Math.pow(1 / ratio, 12) -
        2 * Math.pow(1 / ratio, 6)
    );

}

// Draw the atoms

function drawEnergyAtoms(bond, ratio) {

    const center = 170;

    const spacing = ratio * 40;

    const leftX = center - spacing;
    const rightX = center + spacing;

    const distance = Math.round(
        bond.length * ratio
    );

    energyAtoms.innerHTML = `

        <circle cx="${leftX}" cy="55"
            r="32"
            fill="#FFE8B5"
            stroke="#D9BA78"
            stroke-width="2"/>

        <circle cx="${rightX}" cy="55"
            r="32"
            fill="#FFE8B5"
            stroke="#D9BA78"
            stroke-width="2"/>

        <g text-anchor="middle"
            font-size="22"
            font-weight="bold"
            fill="#59466C">

            <text x="${leftX}" y="63">
                ${bond.symbol}
            </text>

            <text x="${rightX}" y="63">
                ${bond.symbol}
            </text>

        </g>

        <path d="M${leftX} 95
            V108 H${rightX} V95"
            stroke="#806A92"
            stroke-width="1.5"
            fill="none"/>

        <text x="170" y="132"
            text-anchor="middle"
            font-size="16"
            font-weight="bold"
            fill="#806A92">

            ${distance} pm

        </text>

    `;

    energyAtoms.setAttribute(
        "aria-label",
        `Two ${bond.name} atoms separated by ${distance} picometers`
    );

}

// Draw the potential energy graph

function drawEnergyGraph(bond, ratio) {

    const left = 58;
    const right = 340;
    const top = 20;
    const bottom = 215;

    const minRatio = 0.82;
    const maxRatio = 3;

    const minEnergy = -bond.strength * 1.2;
    const maxEnergy = bond.strength * 2.5;

    function graphX(value) {

        return left +
            (value - minRatio) /
            (maxRatio - minRatio) *
            (right - left);

    }

    function graphY(value) {

        return top +
            (maxEnergy - value) /
            (maxEnergy - minEnergy) *
            (bottom - top);

    }

    // Create the curve

    let curve = "";

    const points = 220;

    for (let i = 0; i <= points; i++) {

        const r = minRatio +
            (maxRatio - minRatio) *
            i / points;

        const energy = calculatePotentialEnergy(
            r,
            bond.strength
        );

        const x = graphX(r);
        const y = graphY(energy);

        curve +=
            `${i === 0 ? "M" : "L"}${x},${y} `;

    }

    const currentEnergy = calculatePotentialEnergy(
        ratio,
        bond.strength
    );

    const currentX = graphX(ratio);

    const currentY = graphY(currentEnergy);

    const equilibriumX = graphX(1);

    const equilibriumY = graphY(-bond.strength);

    const zeroY = graphY(0);

    const energyTicks = [
        -bond.strength,
        0,
        bond.strength,
        bond.strength * 2
    ];

    let gridLines = "";

    energyTicks.forEach(value => {

        const y = graphY(value);

        gridLines += `

            <line x1="${left}" y1="${y}"
                x2="${right}" y2="${y}"
                stroke="#DED2EB"
                stroke-dasharray="4 4"/>

            <text x="${left - 7}" y="${y + 4}"
                text-anchor="end"
                font-size="10"
                fill="#806A92">

                ${Math.round(value)}

            </text>

        `;

    });

    let distanceTicks = "";

    [1, 1.5, 2, 2.5, 3].forEach(value => {

        const x = graphX(value);

        distanceTicks += `

            <line x1="${x}" y1="${bottom}"
                x2="${x}" y2="${bottom + 5}"
                stroke="#806A92"/>

            <text x="${x}" y="${bottom + 18}"
                text-anchor="middle"
                font-size="10"
                fill="#806A92">

                ${Math.round(value * bond.length)}

            </text>

        `;

    });

    energyGraph.innerHTML = `

        <defs>

            <clipPath id="energy-plot-clip">

                <rect x="${left}"
                    y="${top}"
                    width="${right - left}"
                    height="${bottom - top}"/>

            </clipPath>

        </defs>

        ${gridLines}

        <path d="M${left} ${top}
            V${bottom} H${right}"
            fill="none"
            stroke="#806A92"
            stroke-width="1.5"/>

        <path d="M${left} ${zeroY}
            H${right}"
            fill="none"
            stroke="#B5A3C8"
            stroke-dasharray="5 4"/>

        <path d="M${equilibriumX} ${equilibriumY}
            V${bottom}"
            fill="none"
            stroke="#6D9B76"
            stroke-dasharray="4 4"/>

        <g clip-path="url(#energy-plot-clip)">

            <path d="${curve}"
                fill="none"
                stroke="#9C7AC8"
                stroke-width="3"
                stroke-linejoin="round"/>

            <circle cx="${equilibriumX}"
                cy="${equilibriumY}"
                r="5"
                fill="#6D9B76"/>

            <circle cx="${currentX}"
                cy="${currentY}"
                r="6"
                fill="#E8A1BD"
                stroke="white"
                stroke-width="2"/>

        </g>

        ${distanceTicks}

        <text x="${equilibriumX + 12}"
            y="${equilibriumY - 12}"
            font-size="10"
            fill="#4F7959">

            Minimum energy

        </text>

        <text x="200" y="258"
            text-anchor="middle"
            font-size="12"
            fill="#806A92">

            Internuclear distance (pm)

        </text>

        <text transform="translate(12 120) rotate(-90)"
            text-anchor="middle"
            font-size="11"
            fill="#806A92">

            Potential energy (kJ/mol)

        </text>

    `;

    energyGraph.setAttribute(
        "aria-label",
        `Potential energy curve for ${bond.name}.
        Minimum energy is negative ${bond.strength}
        kilojoules per mole at ${bond.length} picometers.`
    );

}

// Update the lab

function updateEnergyLab() {

    const bond = energyBonds[selectedEnergyBond];

    const ratio = Number(energyDistance.value);

    const distance = Math.round(
        ratio * bond.length
    );

    const potentialEnergy = Math.round(
        calculatePotentialEnergy(
            ratio,
            bond.strength
        )
    );

    document.getElementById("energy-distance-value")
        .textContent = `${distance} pm`;

    document.getElementById("energy-current-value")
        .textContent = potentialEnergy;

    document.getElementById("energy-bond-length")
        .textContent = bond.length;

    document.getElementById("energy-bond-strength")
        .textContent = bond.strength;

    energyTabs.forEach(tab => {

        const active =
            tab.dataset.energyBond === selectedEnergyBond;

        tab.classList.toggle("active", active);

        tab.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

    drawEnergyAtoms(bond, ratio);

    drawEnergyGraph(bond, ratio);

    energyStatus.classList.remove(
        "at-equilibrium",
        "too-close"
    );

    const title = document.getElementById(
        "energy-status-title"
    );

    const description = document.getElementById(
        "energy-status-description"
    );

    const discovery = document.getElementById(
        "energy-discovery"
    );

    if (Math.abs(ratio - 1) < 0.005) {

        energyStatus.classList.add("at-equilibrium");

        title.textContent = "Most Stable Distance!";

        description.textContent =
            "The potential energy is at its minimum. " +
            "The attractive and repulsive forces balance.";

        discovery.textContent =
            `You found the equilibrium bond length! ` +
            `For ${bond.name.toLowerCase()}, it is ` +
            `about ${bond.length} pm.`;

    } else if (ratio < 1) {

        energyStatus.classList.add("too-close");

        title.textContent = "Repulsion Dominates";

        description.textContent =
            "The atoms are closer than their equilibrium " +
            "distance. Repulsive forces push them apart.";

        discovery.textContent =
            "Notice how quickly the energy rises when " +
            "the atoms get too close!";

    } else {

        title.textContent = "Attraction Dominates";

        description.textContent =
            "The atoms are farther apart than their " +
            "equilibrium distance. The net force " +
            "pulls them closer.";

        discovery.textContent =
            "Move the atoms closer and watch the " +
            "potential energy decrease toward its minimum.";

    }

}

// Bond selection

energyTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        selectedEnergyBond = tab.dataset.energyBond;

        updateEnergyLab();

    });

});

// Distance slider

energyDistance.addEventListener(
    "input",
    updateEnergyLab
);

// Equilibrium button

document.getElementById("energy-equilibrium")
    .addEventListener("click", () => {

        energyDistance.value = "1";

        updateEnergyLab();

    });

// Reset button

document.getElementById("reset-energy-lab")
    .addEventListener("click", () => {

        selectedEnergyBond = "H2";

        energyDistance.value = "1.5";

        updateEnergyLab();

    });

// Load the lab

updateEnergyLab();
