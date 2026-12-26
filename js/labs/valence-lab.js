
const valenceCations = {
    Na: 1,
    K: 1,
    Mg: 2,
    Ca: 2,
    Al: 3
};

const valenceAnions = {
    Cl: -1,
    F: -1,
    O: -2,
    S: -2,
    N: -3
};

const valenceCationSelect =
    document.getElementById("valence-cation");

const valenceAnionSelect =
    document.getElementById("valence-anion");

let cationCount = 1;
let anionCount = 1;


function valenceGCD(a, b) {
    return b === 0 ? a : valenceGCD(b, a % b);
}


function valenceSubscript(number) {

    if (number === 1) return "";

    const digits = "₀₁₂₃₄₅₆₇₈₉";

    return String(number)
        .split("")
        .map(digit => digits[Number(digit)])
        .join("");

}


function valenceChargeSymbol(charge) {

    const magnitude = Math.abs(charge);

    const superscripts = ["", "", "²", "³"];

    return superscripts[magnitude]
        + (charge > 0 ? "⁺" : "⁻");

}


function valenceSignedNumber(number) {

    return number > 0 ? `+${number}` : String(number);

}


function getBalancedValenceRatio() {

    const positive =
        valenceCations[valenceCationSelect.value];

    const negative =
        Math.abs(valenceAnions[valenceAnionSelect.value]);

    const divisor = valenceGCD(positive, negative);

    return {
        cations: negative / divisor,
        anions: positive / divisor
    };

}


function updateValenceLab() {

    const cation = valenceCationSelect.value;
    const anion = valenceAnionSelect.value;

    const positiveCharge = valenceCations[cation];
    const negativeCharge = valenceAnions[anion];

    const totalPositive = cationCount * positiveCharge;
    const totalNegative = anionCount * negativeCharge;

    const netCharge = totalPositive + totalNegative;

    document.getElementById("cation-count")
        .textContent = cationCount;

    document.getElementById("anion-count")
        .textContent = anionCount;

    document.getElementById("cation-total")
        .textContent = `Total charge: +${totalPositive}`;

    document.getElementById("anion-total")
        .textContent = `Total charge: ${totalNegative}`;

    document.getElementById("valence-net-charge")
        .textContent = valenceSignedNumber(netCharge);


    const display =
        document.getElementById("valence-ion-display");

    display.innerHTML = "";

    for (let i = 0; i < cationCount; i++) {

        const ion = document.createElement("div");

        ion.className = "valence-ion positive-ion";

        ion.textContent =
            cation + valenceChargeSymbol(positiveCharge);

        display.appendChild(ion);

    }

    for (let i = 0; i < anionCount; i++) {

        const ion = document.createElement("div");

        ion.className = "valence-ion negative-ion";

        ion.textContent =
            anion + valenceChargeSymbol(negativeCharge);

        display.appendChild(ion);

    }


    const formula =
        cation + valenceSubscript(cationCount)
        + anion + valenceSubscript(anionCount);

    document.getElementById("valence-formula")
        .textContent = formula;


    const status =
        document.getElementById("valence-status");

    const discovery =
        document.getElementById("valence-discovery");

    const divisor = valenceGCD(cationCount, anionCount);


    if (netCharge === 0 && divisor === 1) {

        status.className = "valence-status balanced";

        status.textContent =
            "Perfect! Your formula is neutral and simplified.";

        discovery.textContent =
            `${formula} has a balanced charge and the simplest whole-number ion ratio.`;

    } else if (netCharge === 0) {

        status.className = "valence-status unbalanced";

        status.textContent =
            "Charges are balanced, but simplify the ratio!";

        discovery.textContent =
            `Divide both subscripts by ${divisor} to obtain the simplest formula.`;

    } else {

        status.className = "valence-status unbalanced";

        status.textContent =
            "Not balanced yet. Adjust the number of ions.";

        discovery.textContent = netCharge > 0

            ? "There is too much positive charge. Try adding anions or removing cations."

            : "There is too much negative charge. Try adding cations or removing anions.";

    }


    document.getElementById("cation-minus")
        .disabled = cationCount <= 1;

    document.getElementById("cation-plus")
        .disabled = cationCount >= 6;

    document.getElementById("anion-minus")
        .disabled = anionCount <= 1;

    document.getElementById("anion-plus")
        .disabled = anionCount >= 6;

}


document.getElementById("cation-minus")
    .addEventListener("click", () => {
        if (cationCount > 1) cationCount--;
        updateValenceLab();
    });

document.getElementById("cation-plus")
    .addEventListener("click", () => {
        if (cationCount < 6) cationCount++;
        updateValenceLab();
    });

document.getElementById("anion-minus")
    .addEventListener("click", () => {
        if (anionCount > 1) anionCount--;
        updateValenceLab();
    });

document.getElementById("anion-plus")
    .addEventListener("click", () => {
        if (anionCount < 6) anionCount++;
        updateValenceLab();
    });


function resetValenceCounts() {

    cationCount = 1;
    anionCount = 1;

    updateValenceLab();

}


valenceCationSelect.addEventListener(
    "change", resetValenceCounts
);

valenceAnionSelect.addEventListener(
    "change", resetValenceCounts
);


document.getElementById("valence-auto-balance")
    .addEventListener("click", () => {

        const ratio = getBalancedValenceRatio();

        cationCount = ratio.cations;
        anionCount = ratio.anions;

        updateValenceLab();

    });


document.getElementById("reset-valence-lab")
    .addEventListener("click", () => {

        valenceCationSelect.value = "Na";
        valenceAnionSelect.value = "Cl";

        resetValenceCounts();

    });


updateValenceLab();
