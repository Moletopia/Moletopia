const isotopeSlider = document.getElementById("isotope-slider");

function updateIsotopes() {

    const abundance35 = Number(isotopeSlider.value);
    const abundance37 = 100 - abundance35;

    const fraction35 = abundance35 / 100;
    const fraction37 = abundance37 / 100;

    const averageMass =
        (34.969 * fraction35) +
        (36.966 * fraction37);

    document.getElementById("bar35").style.height =
        abundance35 + "%";

    document.getElementById("bar37").style.height =
        abundance37 + "%";

    document.getElementById("peak35").textContent =
        abundance35.toFixed(1) + "%";

    document.getElementById("peak37").textContent =
        abundance37.toFixed(1) + "%";

    document.getElementById("abundance35").textContent =
        abundance35.toFixed(1) + "%";

    document.getElementById("abundance37").textContent =
        abundance37.toFixed(1) + "%";

    document.getElementById("atomic-mass").textContent =
        averageMass.toFixed(3) + " amu";

    document.getElementById("isotope-calculation").textContent =
        `(34.969 × ${fraction35.toFixed(3)}) + ` +
        `(36.966 × ${fraction37.toFixed(3)})`;

}

isotopeSlider.addEventListener("input", updateIsotopes);

document.getElementById("reset-isotopes")
    .addEventListener("click", () => {

        isotopeSlider.value = 75.8;
        updateIsotopes();

    });

updateIsotopes();