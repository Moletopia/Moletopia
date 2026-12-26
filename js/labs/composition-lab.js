
/* COMPOUND DATABASE */

const compositionCompounds = {

    water: {
        name: "Water",
        formula: "H<sub>2</sub>O",

        elements: [
            {
                symbol: "H",
                count: 2,
                mass: 1.008,
                color: "#AFC8EB"
            },
            {
                symbol: "O",
                count: 1,
                mass: 16.00,
                color: "#E7AFC5"
            }
        ]
    },

    carbonDioxide: {
        name: "Carbon Dioxide",
        formula: "CO<sub>2</sub>",

        elements: [
            {
                symbol: "C",
                count: 1,
                mass: 12.01,
                color: "#BBA0DD"
            },
            {
                symbol: "O",
                count: 2,
                mass: 16.00,
                color: "#E7AFC5"
            }
        ]
    },

    glucose: {
        name: "Glucose",
        formula: "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>",

        elements: [
            {
                symbol: "C",
                count: 6,
                mass: 12.01,
                color: "#BBA0DD"
            },
            {
                symbol: "H",
                count: 12,
                mass: 1.008,
                color: "#AFC8EB"
            },
            {
                symbol: "O",
                count: 6,
                mass: 16.00,
                color: "#E7AFC5"
            }
        ]
    },

    sodiumChloride: {
        name: "Sodium Chloride",
        formula: "NaCl",

        elements: [
            {
                symbol: "Na",
                count: 1,
                mass: 22.99,
                color: "#BBA0DD"
            },
            {
                symbol: "Cl",
                count: 1,
                mass: 35.45,
                color: "#A8D4B1"
            }
        ]
    }

};


/* COMPOSITION CALCULATIONS */

const compoundSelect =
    document.getElementById("compound-select");

function updateCompositionLab() {

    const compound =
        compositionCompounds[compoundSelect.value];

    let totalMass = 0;

    compound.elements.forEach(element => {

        totalMass += element.count * element.mass;

    });

    document.getElementById("compound-name")
        .textContent = compound.name;

    document.getElementById("compound-formula")
        .innerHTML = compound.formula;

    document.getElementById("compound-total-mass")
        .textContent = totalMass.toFixed(3) + " g/mol";

    const massCalculation = compound.elements.map(
        element => (element.count * element.mass).toFixed(3)
    );

    document.getElementById("compound-mass-calculation")
        .textContent =
            massCalculation.join(" + ") +
            " = " + totalMass.toFixed(3);

    const contributions =
        document.getElementById("element-contributions");

    contributions.innerHTML = "";

    compound.elements.forEach(element => {

        const contribution =
            element.count * element.mass;

        const percentage =
            (contribution / totalMass) * 100;

        const particleLabel =
            compoundSelect.value === "sodiumChloride"
                ? (element.count === 1 ? "ion" : "ions")
                : (element.count === 1 ? "atom" : "atoms");

        contributions.innerHTML += `

            <div class="contribution-card">

                <div class="contribution-header">

                    <div class="contribution-symbol"
                        style="background: ${element.color}">

                        ${element.symbol}

                    </div>

                    <div class="contribution-details">

                        <h3>
                            ${element.count} ${particleLabel}
                        </h3>

                        <p>
                            ${element.count} × ${element.mass} g/mol
                        </p>

                    </div>

                    <div class="contribution-mass">

                        ${contribution.toFixed(3)} g/mol

                    </div>

                </div>

                <div class="contribution-equation">

                    <div class="composition-equation">

                        <span class="composition-fraction">

                            <span>
                                ${contribution.toFixed(3)}
                            </span>

                            <span>
                                ${totalMass.toFixed(3)}
                            </span>

                        </span>

                        <span>
                            × 100 = ${percentage.toFixed(2)}%
                        </span>

                    </div>

                </div>

            </div>

        `;

    });

    drawCompositionGraph(compound, totalMass);

}


/* INTERACTIVE BAR GRAPH */

function drawCompositionGraph(compound, totalMass) {

    const graph =
        document.getElementById("composition-graph");

    const left = 55;
    const right = 380;
    const top = 25;
    const bottom = 235;

    const graphHeight = bottom - top;
    const graphWidth = right - left;

    let graphContent = "";

    /* Draw percentage gridlines */

    [0, 25, 50, 75, 100].forEach(percent => {

        const y =
            bottom - (percent / 100) * graphHeight;

        graphContent += `

            <line
                x1="${left}"
                y1="${y}"
                x2="${right}"
                y2="${y}"
                stroke="#E9E3EF"
                stroke-dasharray="4 4"
            />

            <text
                x="${left - 10}"
                y="${y + 4}"
                text-anchor="end"
                font-size="12"
                fill="#806A92">

                ${percent}%

            </text>

        `;

    });

    /* Draw the axes */

    graphContent += `

        <path
            d="M ${left} ${top}
               V ${bottom}
               H ${right}"
            stroke="#B5A3C8"
            stroke-width="1.5"
            fill="none"
        />

    `;

    /* Calculate spacing between bars */

    const spacing =
        graphWidth / compound.elements.length;

    const barWidth =
        Math.min(70, spacing * 0.6);

    /* Draw each element's bar */

    compound.elements.forEach((element, index) => {

        const contribution =
            element.count * element.mass;

        const percentage =
            (contribution / totalMass) * 100;

        const barHeight =
            (percentage / 100) * graphHeight;

        const centerX =
            left + spacing * (index + 0.5);

        const x = centerX - barWidth / 2;

        const y = bottom - barHeight;

        graphContent += `

            <rect
                x="${x}"
                y="${y}"
                width="${barWidth}"
                height="${barHeight}"
                rx="5"
                fill="${element.color}"
            />

            <text
                x="${centerX}"
                y="${y - 10}"
                text-anchor="middle"
                font-size="14"
                font-weight="bold"
                fill="#59466C">

                ${percentage.toFixed(2)}%

            </text>

            <text
                x="${centerX}"
                y="${bottom + 22}"
                text-anchor="middle"
                font-size="15"
                font-weight="bold"
                fill="#59466C">

                ${element.symbol}

            </text>

        `;

    });

    /* Horizontal axis label */

    graphContent += `

        <text
            x="${left + graphWidth / 2}"
            y="277"
            text-anchor="middle"
            font-size="12"
            fill="#806A92">

            Element

        </text>

    `;

    graph.innerHTML = graphContent;

    graph.setAttribute(
        "aria-label",
        compound.name + ": " +
        compound.elements.map(element =>
            element.symbol + " " +
            (element.count * element.mass /
                totalMass * 100).toFixed(2) + "%"
        ).join(", ")
    );

}


/* UPDATE WHEN A COMPOUND IS SELECTED */

if (compoundSelect) {

    compoundSelect.addEventListener(
        "change",
        updateCompositionLab
    );

    updateCompositionLab();

}
/* SAMPLE MASS EXPLORER */

const sampleMassSlider =
    document.getElementById("sample-mass-slider");

function updateSampleMass() {

    const sampleMass = Number(sampleMassSlider.value);

    const compound =
        compositionCompounds[compoundSelect.value];

    let totalMass = 0;

    compound.elements.forEach(element => {

        totalMass += element.count * element.mass;

    });

    document.getElementById("sample-mass-value")
        .textContent = sampleMass + " g";

    const sampleCards =
        document.getElementById("sample-element-masses");

    sampleCards.innerHTML = "";

    compound.elements.forEach(element => {

        const fraction =
            (element.count * element.mass) / totalMass;

        const elementMass = sampleMass * fraction;

        const percentage = fraction * 100;

        sampleCards.innerHTML += `

            <div class="sample-element-card"
                style="background: ${element.color}">

                <h3>${element.symbol}</h3>

                <h2>${elementMass.toFixed(2)} g</h2>

                <p>${percentage.toFixed(2)}% by mass</p>

            </div>

        `;

    });

}

if (sampleMassSlider && compoundSelect) {

    sampleMassSlider.addEventListener(
        "input",
        updateSampleMass
    );

    compoundSelect.addEventListener(
        "change",
        updateSampleMass
    );

    updateSampleMass();

}
