const molecularSlider =
    document.getElementById("molecular-slider");

function updateMolecularFormula() {

    const multiplier = Number(molecularSlider.value);

    const carbon = 1 * multiplier;
    const hydrogen = 2 * multiplier;
    const oxygen = 1 * multiplier;

    const empiricalMass = 30.03;

    const molecularMass =
        empiricalMass * multiplier;

    document.getElementById("molecular-multiplier")
        .textContent = "×" + multiplier;

    document.getElementById("molecular-carbon-count")
        .textContent = carbon;

    document.getElementById("molecular-hydrogen-count")
        .textContent = hydrogen;

    document.getElementById("molecular-oxygen-count")
        .textContent = oxygen;

    const carbonSubscript =
        carbon === 1 ? "" : `<sub>${carbon}</sub>`;

    const hydrogenSubscript =
        hydrogen === 1 ? "" : `<sub>${hydrogen}</sub>`;

    const oxygenSubscript =
        oxygen === 1 ? "" : `<sub>${oxygen}</sub>`;

    document.getElementById("molecular-formula")
        .innerHTML =
            `C${carbonSubscript}H${hydrogenSubscript}O${oxygenSubscript}`;

    document.getElementById("molecular-mass")
        .textContent =
            molecularMass.toFixed(2) + " g/mol";

    document.getElementById("molecular-calculation")
        .textContent =
            `${empiricalMass} × ${multiplier} = ${molecularMass.toFixed(2)}`;
}

if (molecularSlider) {

    molecularSlider.addEventListener(
        "input",
        updateMolecularFormula
    );

    updateMolecularFormula();

}