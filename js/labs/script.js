function countSigFigs(value) {
    let digits = value.replace(".", "");
    digits = digits.replace(/^0+/, "");

    if (!value.includes(".")) {
        digits = digits.replace(/0+$/, "");
    }

    return digits.length;
}

function calculateMoles() {
    const mass = document.getElementById("mass").value;
    const molarMass = Number(
        document.getElementById("substance").value
    );

    if (!/^\d*\.?\d+$/.test(mass) || Number(mass) <= 0) {
    document.getElementById("mole-result").textContent = "—";

    document.getElementById("calculation").textContent =
        "Enter a positive mass.";

    return;
}

const moles = Number(mass) / molarMass;

const sigFigs = Math.min(countSigFigs(mass), 4);

const result = moles.toPrecision(sigFigs);

    document.getElementById("mole-result").textContent =
        result;

    document.getElementById("molar-mass-display").textContent =
        "Molar mass: " + molarMass.toFixed(2) + " g/mol";

    document.getElementById("calculation").textContent =
        mass + " ÷ " + molarMass.toFixed(2) +
        " = " + result + " mol";
}

if (document.getElementById("mass")) {
    document.getElementById("mass")
        .addEventListener("input", calculateMoles);

    document.getElementById("substance")
        .addEventListener("change", calculateMoles);

    calculateMoles();
}