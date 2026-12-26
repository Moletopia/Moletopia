
// ==================================
// ATOMIC STRUCTURE EXPLORER
// ==================================

const atomicIsotopes = {

    H: 1,
    Li: 7,
    C: 12,
    N: 14,
    O: 16,
    F: 19,
    Na: 23,
    Mg: 24,
    Cl: 35,
    Ar: 40

};


// Explorer elements

const atomicElementSelect =
    document.getElementById("atomic-element-select");

const atomicChargeSelect =
    document.getElementById("atomic-charge-select");

const interactiveAtom =
    document.getElementById("interactive-atom");


// Format ionic charges

function formatAtomicCharge(charge) {

    const chargeSymbols = {

        "-2": "²⁻",
        "-1": "⁻",
        "0": "",
        "1": "⁺",
        "2": "²⁺"

    };

    return chargeSymbols[charge];

}


// Determine electron distribution

function getAtomicShells(electronCount) {

    return [

        Math.min(2, electronCount),

        Math.min(
            8,
            Math.max(0, electronCount - 2)
        ),

        Math.max(0, electronCount - 10)

    ];

}


// Prevent unsupported electron counts

function updateAtomicChargeOptions() {

    const element = elements.find(
        item => item.symbol === atomicElementSelect.value
    );

    Array.from(atomicChargeSelect.options)
        .forEach(option => {

            const electrons =
                element.atomicNumber - Number(option.value);

            option.disabled =
                electrons < 0 || electrons > 18;

        });

    if (
        atomicChargeSelect.selectedOptions[0].disabled
    ) {

        atomicChargeSelect.value = "0";

    }

}


// Create a particle

function createAtomicParticle(x, y, type, radius) {

    const colors = {

        proton: "#E7AFC5",
        neutron: "#A5CDB0",
        electron: "#A9C7ED"

    };

    const symbols = {

        proton: "+",
        neutron: "0",
        electron: "−"

    };

    return `

        <circle
            cx="${x}"
            cy="${y}"
            r="${radius}"
            fill="${colors[type]}"
            stroke="white"
            stroke-width="1"
        />

        <text
            x="${x}"
            y="${y + 3.5}"
            text-anchor="middle"
            font-size="${radius + 2}"
            font-weight="bold"
            fill="#59466C"
        >
            ${symbols[type]}
        </text>

    `;

}


// Draw the atomic model

function drawInteractiveAtom(
    protons,
    neutrons,
    shells
) {

    const centerX = 170;
    const centerY = 170;

    const shellRadii = [65, 108, 151];

    let drawing = "";


    // Draw occupied electron shells

    shells.forEach((count, index) => {

        if (count === 0) return;

        drawing += `

            <circle
                cx="${centerX}"
                cy="${centerY}"
                r="${shellRadii[index]}"
                fill="none"
                stroke="#B5A3C8"
                stroke-width="1.7"
            />

        `;

    });


    // Create nucleus particles

    const particles = [];

    let remainingProtons = protons;
    let remainingNeutrons = neutrons;

    while (
        remainingProtons > 0 ||
        remainingNeutrons > 0
    ) {

        if (remainingProtons > 0) {

            particles.push("proton");

            remainingProtons--;

        }

        if (remainingNeutrons > 0) {

            particles.push("neutron");

            remainingNeutrons--;

        }

    }


    // Arrange particles in the nucleus

    particles.forEach((type, index) => {

        const angle = index * 2.399963;

        const distance = Math.sqrt(index) * 8;

        const x =
            centerX + Math.cos(angle) * distance;

        const y =
            centerY + Math.sin(angle) * distance;

        drawing += createAtomicParticle(
            x,
            y,
            type,
            7.5
        );

    });


    // Draw electrons around each shell

    shells.forEach((count, shellIndex) => {

        for (let i = 0; i < count; i++) {

            const angle =
                (i / count) * Math.PI * 2
                - shellIndex * 0.6;

            const radius = shellRadii[shellIndex];

            const x =
                centerX + Math.cos(angle) * radius;

            const y =
                centerY + Math.sin(angle) * radius;

            drawing += createAtomicParticle(
                x,
                y,
                "electron",
                9
            );

        }

    });

    interactiveAtom.innerHTML = drawing;

}


// Update electron distribution bars

function updateAtomicShellBars(shells) {

    const shellCapacities = [2, 8, 18];

    const distribution =
        document.getElementById(
            "atomic-shell-distribution"
        );

    distribution.innerHTML = shells.map(
        (count, index) => {

            const percentage =
                count / shellCapacities[index] * 100;

            return `

                <div class="atomic-shell-row">

                    <strong>
                        Shell ${index + 1}
                    </strong>

                    <div class="atomic-shell-track">

                        <div
                            class="atomic-shell-fill"
                            style="width: ${percentage}%"
                        ></div>

                    </div>

                    <span class="atomic-shell-count">

                        ${count} e⁻

                    </span>

                </div>

            `;

        }
    ).join("");

}


// Update the complete explorer

function updateAtomicExplorer() {

    updateAtomicChargeOptions();

    const symbol = atomicElementSelect.value;

    const charge = Number(atomicChargeSelect.value);

    const element = elements.find(
        item => item.symbol === symbol
    );

    const massNumber = atomicIsotopes[symbol];

    const protons = element.atomicNumber;

    const neutrons = massNumber - protons;

    const electrons = protons - charge;

    const shells = getAtomicShells(electrons);


    // Update element information

    document.getElementById(
        "atomic-explorer-name"
    ).textContent =

        `${element.name}-${massNumber} · ` +
        `${symbol}${formatAtomicCharge(charge)}`;


    document.getElementById(
        "atomic-explorer-type"
    ).textContent =

        charge === 0
            ? "Neutral atom"
            : charge > 0
                ? "Cation"
                : "Anion";


    // Update particle counts

    document.getElementById(
        "explorer-protons"
    ).textContent = protons;

    document.getElementById(
        "explorer-neutrons"
    ).textContent = neutrons;

    document.getElementById(
        "explorer-electrons"
    ).textContent = electrons;


    // Update atomic diagram

    drawInteractiveAtom(
        protons,
        neutrons,
        shells
    );

    interactiveAtom.setAttribute(
        "aria-label",
        `${element.name} with ${protons} protons, ` +
        `${neutrons} neutrons and ${electrons} electrons`
    );


    // Update shell distribution

    updateAtomicShellBars(shells);


    // Update Milli's explanation

    const discovery =
        document.getElementById("atomic-discovery-text");

    if (charge === 0) {

        discovery.textContent =

            `${element.name} is neutral because ` +
            `it has ${protons} protons and ` +
            `${electrons} electrons.`;

    } else if (charge > 0) {

        discovery.textContent =

            `${element.name} has lost ${charge} ` +
            `electron${charge === 1 ? "" : "s"}. ` +
            `Its proton count remains unchanged, ` +
            `giving it a positive charge.`;

    } else {

        const gained = Math.abs(charge);

        discovery.textContent =

            `${element.name} has gained ${gained} ` +
            `electron${gained === 1 ? "" : "s"}. ` +
            `Its proton count remains unchanged, ` +
            `giving it a negative charge.`;

    }

}


// Event listeners

atomicElementSelect.addEventListener(
    "change",
    () => {

        atomicChargeSelect.value = "0";

        updateAtomicExplorer();

    }
);

atomicChargeSelect.addEventListener(
    "change",
    updateAtomicExplorer
);


// Reset explorer

document.getElementById(
    "reset-atomic-explorer"
).addEventListener("click", () => {

    atomicElementSelect.value = "C";

    atomicChargeSelect.value = "0";

    updateAtomicExplorer();

});


// Initialize explorer

updateAtomicExplorer();
