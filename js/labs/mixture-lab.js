
const mixtureOptions = {
    saltwater: {
        a: "Salt",
        b: "Water"
    },

    sugarwater: {
        a: "Sugar",
        b: "Water"
    },

    sandsalt: {
        a: "Sand",
        b: "Salt"
    }
};

const mixtureSelect =
    document.getElementById("mixture-select");

const mixtureMassA =
    document.getElementById("mixture-mass-a");

const mixtureMassB =
    document.getElementById("mixture-mass-b");

function updateMixtureLab() {

    // Get the selected mixture

    const mixture = mixtureOptions[mixtureSelect.value];

    // Get the current component masses

    const massA = Number(mixtureMassA.value);
    const massB = Number(mixtureMassB.value);

    // Calculate total mass and percentages

    const totalMass = massA + massB;

    const percentA = (massA / totalMass) * 100;
    const percentB = (massB / totalMass) * 100;

    // Update component names

    document.getElementById("mixture-label-a")
        .textContent = mixture.a;

    document.getElementById("mixture-label-b")
        .textContent = mixture.b;

    document.getElementById("mixture-legend-a")
        .textContent = mixture.a;

    document.getElementById("mixture-legend-b")
        .textContent = mixture.b;

    document.getElementById("mixture-calc-name-a")
        .textContent = mixture.a;

    document.getElementById("mixture-calc-name-b")
        .textContent = mixture.b;

    // Update displayed masses

    document.getElementById("mixture-value-a")
        .textContent = `${massA} g`;

    document.getElementById("mixture-value-b")
        .textContent = `${massB} g`;

    document.getElementById("mixture-total")
        .textContent = `${totalMass} g`;

    // Update donut chart

    document.getElementById("mixture-chart-segment")
        .setAttribute(
            "stroke-dasharray",
            `${percentA} 100`
        );

    document.getElementById("mixture-chart-total")
        .textContent = `${totalMass} g`;

    document.getElementById("mixture-chart")
        .setAttribute(
            "aria-label",
            `${mixture.a}: ${percentA.toFixed(2)} percent.
             ${mixture.b}: ${percentB.toFixed(2)} percent.`
        );

    // Update chart legend

    document.getElementById("mixture-percent-a")
        .textContent = `${percentA.toFixed(2)}%`;

    document.getElementById("mixture-percent-b")
        .textContent = `${percentB.toFixed(2)}%`;

    // Update calculation fractions

    document.getElementById("mixture-numerator-a")
        .textContent = massA;

    document.getElementById("mixture-numerator-b")
        .textContent = massB;

    document.getElementById("mixture-denominator-a")
        .textContent = totalMass;

    document.getElementById("mixture-denominator-b")
        .textContent = totalMass;

    // Update final results

    document.getElementById("mixture-result-a")
        .textContent = `${percentA.toFixed(2)}%`;

    document.getElementById("mixture-result-b")
        .textContent = `${percentB.toFixed(2)}%`;

}

// Listen for changes

mixtureSelect.addEventListener(
    "change", updateMixtureLab
);

mixtureMassA.addEventListener(
    "input", updateMixtureLab
);

mixtureMassB.addEventListener(
    "input", updateMixtureLab
);

// Reset experiment

document.getElementById("reset-mixture")
    .addEventListener("click", function () {

        mixtureSelect.value = "saltwater";

        mixtureMassA.value = 20;
        mixtureMassB.value = 80;

        updateMixtureLab();

    });

// Display initial values

updateMixtureLab();
