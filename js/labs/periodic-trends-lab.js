
// PERIODIC TRENDS DATA
// Covalent radius: pm
// First ionization energy: kJ/mol
// Electronegativity: Pauling scale

const periodicTrendData = {

    H:  [31,  1312.0, 2.20],
    He: [28,  2372.3, null],

    Li: [128, 520.2,  0.98],
    Be: [96,  899.5,  1.57],
    B:  [84,  800.6,  2.04],
    C:  [76,  1086.5, 2.55],
    N:  [71,  1402.3, 3.04],
    O:  [66,  1313.9, 3.44],
    F:  [57,  1681.0, 3.98],
    Ne: [58,  2080.7, null],

    Na: [166, 495.8,  0.93],
    Mg: [141, 737.7,  1.31],
    Al: [121, 577.5,  1.61],
    Si: [111, 786.5,  1.90],
    P:  [107, 1011.8, 2.19],
    S:  [105, 999.6,  2.58],
    Cl: [102, 1251.2, 3.16],
    Ar: [106, 1520.6, null],

    K:  [203, 418.8,  0.82],
    Ca: [176, 589.8,  1.00]

};


// PERIODIC TABLE POSITIONS
// Symbol, period, group

const trendsLayout = [

    ["H", 1, 1],
    ["He", 1, 18],

    ["Li", 2, 1],
    ["Be", 2, 2],
    ["B", 2, 13],
    ["C", 2, 14],
    ["N", 2, 15],
    ["O", 2, 16],
    ["F", 2, 17],
    ["Ne", 2, 18],

    ["Na", 3, 1],
    ["Mg", 3, 2],
    ["Al", 3, 13],
    ["Si", 3, 14],
    ["P", 3, 15],
    ["S", 3, 16],
    ["Cl", 3, 17],
    ["Ar", 3, 18],

    ["K", 4, 1],
    ["Ca", 4, 2]

];


const trendProperties = {

    radius: {
        index: 0,
        name: "Covalent Radius",
        unit: "pm"
    },

    ionization: {
        index: 1,
        name: "First Ionization Energy",
        unit: "kJ/mol"
    },

    electronegativity: {
        index: 2,
        name: "Electronegativity",
        unit: ""
    }

};


const trendPropertySelect =
    document.getElementById("trend-property");

const trendTargetSelect =
    document.getElementById("trend-target");

const trendsGrid =
    document.getElementById("trends-periodic-grid");


let trendElementA = "Na";

let trendElementB = "Cl";


// GET PROPERTY VALUE

function getTrendValue(symbol) {

    const property =
        trendProperties[trendPropertySelect.value];

    return periodicTrendData[symbol][property.index];

}


function formatTrendValue(value) {

    if (value === null) {

        return "N/A";

    }

    const property =
        trendProperties[trendPropertySelect.value];

    let formatted;

    if (trendPropertySelect.value === "ionization") {

        formatted = value.toFixed(1);

    } else if (
        trendPropertySelect.value === "electronegativity"
    ) {

        formatted = value.toFixed(2);

    } else {

        formatted = value.toString();

    }

    return `${formatted} ${property.unit}`.trim();

}


// COLOR SCALE

function getTrendColor(value, minimum, maximum) {

    if (value === null) {

        return "#E5E5E5";

    }

    const fraction =
        (value - minimum) / (maximum - minimum);

    const light = [245, 238, 252];

    const dark = [178, 154, 213];

    const color = light.map((start, index) =>

        Math.round(
            start + (dark[index] - start) * fraction
        )

    );

    return `rgb(${color.join(",")})`;

}


// DRAW PERIODIC TABLE

function drawTrendsTable() {

    trendsGrid.innerHTML = "";

    const values = Object.keys(periodicTrendData)

        .map(symbol => getTrendValue(symbol))

        .filter(value => value !== null);

    const minimum = Math.min(...values);

    const maximum = Math.max(...values);


    trendsLayout.forEach(([symbol, period, group]) => {

        const element = elements.find(
            item => item.symbol === symbol
        );

        const value = getTrendValue(symbol);

        const tile = document.createElement("button");

        tile.className = "trends-tile";

        tile.type = "button";

        tile.style.gridColumn = group;

        tile.style.gridRow = period;

        tile.style.background = getTrendColor(
            value,
            minimum,
            maximum
        );

        tile.innerHTML = `

            <span>${element.atomicNumber}</span>

            <strong>${symbol}</strong>

            <span>${value === null ? "—" : value}</span>

        `;

        tile.setAttribute(
            "aria-label",
            `${element.name}: ${formatTrendValue(value)}`
        );


        if (symbol === trendElementA) {

            tile.classList.add("selected-a");

        }

        if (symbol === trendElementB) {

            tile.classList.add("selected-b");

        }


        tile.addEventListener("click", () => {

            if (trendTargetSelect.value === "first") {

                trendElementA = symbol;

                trendTargetSelect.value = "second";

            } else {

                trendElementB = symbol;

                trendTargetSelect.value = "first";

            }

            updateTrendsLab();

        });

        trendsGrid.appendChild(tile);

    });

}


// UPDATE ELEMENT CARDS

function updateTrendCard(symbol, suffix) {

    const element = elements.find(
        item => item.symbol === symbol
    );

    document.getElementById(
        `trend-number-${suffix}`
    ).textContent = element.atomicNumber;

    document.getElementById(
        `trend-symbol-${suffix}`
    ).textContent = element.symbol;

    document.getElementById(
        `trend-name-${suffix}`
    ).textContent = element.name;

    document.getElementById(
        `trend-value-${suffix}`
    ).textContent = formatTrendValue(
        getTrendValue(symbol)
    );

    document.getElementById(
        `trend-label-${suffix}`
    ).textContent = symbol;

}


// EXPLAIN PERIODIC TRENDS

function getTrendExplanation() {

    const property = trendPropertySelect.value;

    const a = trendsLayout.find(
        item => item[0] === trendElementA
    );

    const b = trendsLayout.find(
        item => item[0] === trendElementB
    );

    const pair = [trendElementA, trendElementB]
        .sort()
        .join("-");


    if (trendElementA === trendElementB) {

        return "You selected the same element twice.";

    }


    if (property === "ionization") {

        if (pair === "B-Be" || pair === "Al-Mg") {

            return "This is a periodic trend exception. Removing an electron from a higher-energy p subshell requires less energy than removing one from the preceding filled s subshell.";

        }

        if (pair === "N-O" || pair === "P-S") {

            return "This is a periodic trend exception. Repulsion between paired p electrons makes one easier to remove.";

        }

    }


    if (a[1] === b[1]) {

        if (property === "radius") {

            return "Across a period, increasing effective nuclear charge generally pulls electrons closer to the nucleus, decreasing atomic radius. Individual radius values can vary.";

        }

        return "Across a period, increasing effective nuclear charge generally strengthens attraction to electrons, although exceptions exist.";

    }


    if (a[2] === b[2]) {

        if (property === "radius") {

            return "Down a group, additional occupied energy levels and shielding generally increase atomic radius.";

        }

        return "Down a group, increased distance and shielding generally weaken the attraction experienced by valence electrons.";

    }


    return "These elements occupy different periods and groups. Consider both effective nuclear charge and the number of occupied energy levels rather than relying on a single trend arrow.";

}


// UPDATE EXPLORER

function updateTrendsLab() {

    drawTrendsTable();

    updateTrendCard(trendElementA, "a");

    updateTrendCard(trendElementB, "b");


    const property =
        trendProperties[trendPropertySelect.value];

    const valueA = getTrendValue(trendElementA);

    const valueB = getTrendValue(trendElementB);


    document.getElementById(
        "trend-chart-title"
    ).textContent = property.name;


    const maximum = Math.max(
        ...Object.keys(periodicTrendData)

            .map(symbol => getTrendValue(symbol))

            .filter(value => value !== null)
    );


    document.getElementById(
        "trend-bar-a"
    ).style.width = valueA === null

        ? "0%"

        : `${valueA / maximum * 100}%`;


    document.getElementById(
        "trend-bar-b"
    ).style.width = valueB === null

        ? "0%"

        : `${valueB / maximum * 100}%`;


    const result = document.getElementById(
        "trend-comparison-result"
    );

    const explanation = document.getElementById(
        "trend-comparison-explanation"
    );


    if (valueA === null || valueB === null) {

        result.textContent = "Comparison unavailable";

        explanation.textContent =
            "One or both elements lack a value on this scale.";

    } else {

        const comparison = valueA > valueB

            ? ">"

            : valueA < valueB

                ? "<"

                : "=";


        result.textContent =
            `${trendElementA} ${comparison} ${trendElementB}`;

        explanation.textContent = getTrendExplanation();

    }


    const discoveries = {

        radius:
            "Atomic radius generally increases down and to the left. Try comparing lithium with potassium!",

        ionization:
            "Not every trend is perfect! Compare beryllium with boron, or nitrogen with oxygen, to discover exceptions.",

        electronegativity:
            "Fluorine has the highest electronegativity on the Pauling scale. Try comparing it with sodium!"

    };


    document.getElementById(
        "trend-discovery-text"
    ).textContent =
        discoveries[trendPropertySelect.value];

}


// EVENT LISTENERS

trendPropertySelect.addEventListener(
    "change",
    updateTrendsLab
);


document.getElementById(
    "reset-trends-lab"
).addEventListener("click", () => {

    trendElementA = "Na";

    trendElementB = "Cl";

    trendPropertySelect.value = "radius";

    trendTargetSelect.value = "first";

    updateTrendsLab();

});


updateTrendsLab();
