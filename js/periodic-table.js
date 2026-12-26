
// MOLETOPIA INTERACTIVE PERIODIC TABLE

const periodicGrid = document.getElementById("periodic-grid");
const periodicLegend = document.getElementById("periodic-legend");
const elementDetails = document.getElementById("element-details");


// TRADITIONAL PERIODIC TABLE LAYOUT

const periodicLayout = [
    "H - - - - - - - - - - - - - - - - He",
    "Li Be - - - - - - - - - - B C N O F Ne",
    "Na Mg - - - - - - - - - - Al Si P S Cl Ar",
    "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr",
    "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe",
    "Cs Ba * Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn",
    "Fr Ra ** Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og"
];


// ADD GROUP NUMBERS

for (let group = 1; group <= 18; group++) {

    const label = document.createElement("div");

    label.className = "group-number";
    label.textContent = group;

    label.style.gridColumn = group;
    label.style.gridRow = 1;

    periodicGrid.appendChild(label);

}


// CREATE AN ELEMENT TILE

function createElementTile(symbol, column, row) {

    const element = elements.find(e => e.symbol === symbol);

    if (!element) return;

    const tile = document.createElement("button");

    tile.type = "button";

    tile.className = `element-tile ${element.category}`;

    tile.style.gridColumn = column;
    tile.style.gridRow = row;

    tile.dataset.symbol = element.symbol;

    tile.setAttribute("aria-label", element.name);
    tile.setAttribute("aria-pressed", "false");

    tile.innerHTML = `
        <span class="element-number">
            ${element.atomicNumber}
        </span>

        <span class="element-symbol">
            ${element.symbol}
        </span>

        <span class="element-mass">
            ${element.atomicMass}
        </span>
    `;

    tile.addEventListener("click", () => {
        selectElement(element);
    });

    periodicGrid.appendChild(tile);

}


// GENERATE THE MAIN TABLE

periodicLayout.forEach((period, periodIndex) => {

    const symbols = period.split(" ");

    symbols.forEach((symbol, groupIndex) => {

        if (symbol === "-") return;

        if (symbol === "*" || symbol === "**") {

            const label = document.createElement("div");

            label.className = "series-label";

            label.textContent =
                symbol === "*" ? "57–71" : "89–103";

            label.style.gridColumn = groupIndex + 1;
            label.style.gridRow = periodIndex + 2;

            periodicGrid.appendChild(label);

            return;

        }

        createElementTile(
            symbol,
            groupIndex + 1,
            periodIndex + 2
        );

    });

});


// LANTHANIDES AND ACTINIDES

const lanthanides = elements.filter(
    e => e.category === "lanthanide"
);

const actinides = elements.filter(
    e => e.category === "actinide"
);

lanthanides.forEach((element, index) => {

    createElementTile(element.symbol, index + 3, 10);

});

actinides.forEach((element, index) => {

    createElementTile(element.symbol, index + 3, 11);

});


// CREATE THE COLOR LEGEND

Object.entries(elementFamilies).forEach(([key, family]) => {

    const item = document.createElement("div");

    item.className = "legend-item";

    item.innerHTML = `
        <span class="legend-color ${key}"></span>
        <span>${family.name}</span>
    `;

    periodicLegend.appendChild(item);

});


// FIND AN ELEMENT'S PERIOD

function getPeriod(atomicNumber) {

    if (atomicNumber <= 2) return 1;
    if (atomicNumber <= 10) return 2;
    if (atomicNumber <= 18) return 3;
    if (atomicNumber <= 36) return 4;
    if (atomicNumber <= 54) return 5;
    if (atomicNumber <= 86) return 6;

    return 7;

}


// FIND AN ELEMENT'S GROUP

function getGroup(symbol) {

    for (const period of periodicLayout) {

        const position = period.split(" ").indexOf(symbol);

        if (position !== -1) {
            return position + 1;
        }

    }

    return "f-block series";

}


// UPDATE THE SELECTED ELEMENT

function selectElement(element) {

    document.querySelectorAll(".element-tile").forEach(tile => {

        const isSelected =
            tile.dataset.symbol === element.symbol;

        tile.classList.toggle("selected", isSelected);

        tile.setAttribute("aria-pressed", String(isSelected));

    });

    const massLabel = element.atomicMass.startsWith("[")
        ? "Isotope mass number"
        : "Atomic mass";

    const massValue = element.atomicMass.startsWith("[")
        ? element.atomicMass
        : `${element.atomicMass} u`;

    elementDetails.innerHTML = `

        <div class="element-detail-header">

            <div class="large-element ${element.category}">

                <span>${element.atomicNumber}</span>

                <strong>${element.symbol}</strong>

                <span>${element.atomicMass}</span>

            </div>

            <div>

                <h2>${element.name}</h2>

                <p>${element.family}</p>

            </div>

        </div>

        <div class="property-row">
            <span>Atomic number</span>
            <strong>${element.atomicNumber}</strong>
        </div>

        <div class="property-row">
            <span>${massLabel}</span>
            <strong>${massValue}</strong>
        </div>

        <div class="property-row">
            <span>Protons</span>
            <strong>${element.protons}</strong>
        </div>

        <div class="property-row">
            <span>Electrons (neutral)</span>
            <strong>${element.electrons}</strong>
        </div>

        <div class="property-row">
            <span>Group</span>
            <strong>${getGroup(element.symbol)}</strong>
        </div>

        <div class="property-row">
            <span>Period</span>
            <strong>${getPeriod(element.atomicNumber)}</strong>
        </div>

<div class="configuration-panel">

    <h3>Electron Configuration</h3>

    <div class="configuration-section">

        <p>Full electron configuration</p>

        <strong>
            ${element.fullConfiguration}
        </strong>

    </div>

    <div class="configuration-section">

        <p>Noble gas shorthand</p>

        <strong>
            ${element.shorthandConfiguration}
        </strong>

    </div>

    ${element.predictedConfiguration ? `
        <p class="configuration-note">
            Predicted configuration.
            Experimental confirmation may be limited.
        </p>
    ` : ""}

</div>


    `;

}


// DEFAULT SELECTED ELEMENT: HYDROGEN

selectElement(elements[0]);
