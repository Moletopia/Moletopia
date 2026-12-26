
// ==================================
// ELECTRON CONFIGURATION LAB
// ==================================

const configSlider =
    document.getElementById("config-slider");

const configMinus =
    document.getElementById("config-minus");

const configPlus =
    document.getElementById("config-plus");


// Orbitals displayed in the lab

const configLabOrbitals = [

    { name: "1s", boxes: 1, type: "s" },

    { name: "2s", boxes: 1, type: "s" },

    { name: "2p", boxes: 3, type: "p" },

    { name: "3s", boxes: 1, type: "s" },

    { name: "3p", boxes: 3, type: "p" },

    { name: "4s", boxes: 1, type: "s" },

    { name: "3d", boxes: 5, type: "d" }

];


// Update the entire lab

function updateConfigurationLab() {

    const atomicNumber = Number(configSlider.value);

    const element = elements.find(
        item => item.atomicNumber === atomicNumber
    );

    // Reuse the existing periodic table data

   const occupancy =
    getElectronOccupancy(element);

    // Update element tile

    document.getElementById(
        "config-atomic-number"
    ).textContent = atomicNumber;

    document.getElementById(
        "config-symbol"
    ).textContent = element.symbol;

    document.getElementById(
        "config-tile-name"
    ).textContent = element.name;

    document.getElementById(
        "config-element-name"
    ).textContent = element.name;

    document.getElementById(
        "config-electron-count"
    ).textContent =

        `${atomicNumber} electron` +
        `${atomicNumber === 1 ? "" : "s"}`;


    // Draw orbital boxes

    let diagram = "";

    let pairedElectrons = 0;

    let unpairedElectrons = 0;

    configLabOrbitals.forEach(orbital => {

        const count = occupancy[orbital.name] || 0;

        const capacity = orbital.boxes * 2;

        let boxes = "";


        // Hund's rule:
        // Fill individually before pairing

        for (let i = 0; i < orbital.boxes; i++) {

            let arrows = "";

            if (count > i) {

                arrows = "↑";

            }

            if (count > orbital.boxes + i) {

                arrows += "↓";

            }


            // Count paired and unpaired electrons

            if (arrows === "↑↓") {

                pairedElectrons += 2;

            } else if (arrows === "↑") {

                unpairedElectrons++;

            }

            boxes += `<span>${arrows}</span>`;

        }


        // Create orbital row

        diagram += `

            <div class="config-orbital-row
                subshell-${orbital.type}">

                <strong>${orbital.name}</strong>

                <div class="orbital-boxes">

                    ${boxes}

                </div>

                <span class="config-orbital-count">

                    ${count}/${capacity} e⁻

                </span>

            </div>

        `;

    });

    document.getElementById(
        "config-orbital-diagram"
    ).innerHTML = diagram;


    // Reuse existing electron configurations

    document.getElementById(
        "config-full"
    ).textContent = element.fullConfiguration;

    document.getElementById(
        "config-shorthand"
    ).textContent = element.shorthandConfiguration;


    // Update paired and unpaired electron counts

    document.getElementById(
        "config-paired"
    ).textContent = pairedElectrons;

    document.getElementById(
        "config-unpaired"
    ).textContent = unpairedElectrons;


    // Update Milli's discovery message

    const discovery = document.getElementById(
        "config-discovery-text"
    );

    if (atomicNumber === 24) {

        discovery.textContent =

            "Chromium is an exception to the usual " +
            "Aufbau sequence! Its ground-state " +
            "configuration contains one 4s electron " +
            "and five 3d electrons.";

    } else if (atomicNumber === 29) {

        discovery.textContent =

            "Copper is another configuration exception! " +
            "It has one 4s electron and a completely " +
            "filled 3d subshell.";

    } else if (atomicNumber >= 21) {

        discovery.textContent =

            "Notice how electrons occupy the 3d " +
            "subshell in these transition metals.";

    } else if (atomicNumber >= 19) {

        discovery.textContent =

            "The 4s orbital begins filling before " +
            "the 3d subshell in the usual Aufbau sequence.";

    } else if (atomicNumber >= 5 && atomicNumber <= 10) {

        discovery.textContent =

            "Watch how the 2p orbitals fill individually " +
            "before electrons begin pairing. " +
            "That's Hund's rule!";

    } else if (atomicNumber >= 13 && atomicNumber <= 18) {

        discovery.textContent =

            "The 3p orbitals follow Hund's rule, too! " +
            "Electrons occupy separate orbitals " +
            "before pairing.";

    } else {

        discovery.textContent =

            "Electrons occupy lower-energy orbitals " +
            "before higher-energy orbitals.";

    }


    // Disable buttons at slider limits

    configMinus.disabled = atomicNumber === 1;

    configPlus.disabled = atomicNumber === 30;

}


// Slider event

configSlider.addEventListener(
    "input",
    updateConfigurationLab
);


// Previous element

configMinus.addEventListener("click", () => {

    configSlider.value = Math.max(
        1,
        Number(configSlider.value) - 1
    );

    updateConfigurationLab();

});


// Next element

configPlus.addEventListener("click", () => {

    configSlider.value = Math.min(
        30,
        Number(configSlider.value) + 1
    );

    updateConfigurationLab();

});


// Reset lab

document.getElementById(
    "reset-configuration-lab"
).addEventListener("click", () => {

    configSlider.value = 8;

    updateConfigurationLab();

});


// Initialize lab

updateConfigurationLab();
