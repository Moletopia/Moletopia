(() => {

    const mgSlider = document.getElementById("mg-slider");

    const naohSlider = document.getElementById("naoh-slider");

    function updateStoichiometry() {

        const mg = Number(mgSlider.value);

        const naoh = Number(naohSlider.value);

        // MgCl₂ + 2NaOH → Mg(OH)₂ + 2NaCl

        const mgPossible = mg;

        const naohPossible = naoh / 2;

        const product = Math.min(mgPossible, naohPossible);

        const mgRemaining = Math.max(0, mg - product);

        const naohRemaining = Math.max(0, naoh - 2 * product);

        let limiting;

        if (mgPossible < naohPossible) {

            limiting = "MgCl₂";

        } else if (naohPossible < mgPossible) {

            limiting = "NaOH";

        } else {

            limiting = "Exact Ratio";

        }

        document.getElementById("mg-value").textContent =
            `${mg.toFixed(1)} mol`;

        document.getElementById("naoh-value").textContent =
            `${naoh.toFixed(1)} mol`;

        document.getElementById("mg-possible").textContent =
            `${mgPossible.toFixed(1)} mol`;

        document.getElementById("naoh-possible").textContent =
            `${naohPossible.toFixed(1)} mol`;

        document.getElementById("mg-product-bar").style.width =
            `${mgPossible / 8 * 100}%`;

        document.getElementById("naoh-product-bar").style.width =
            `${naohPossible / 8 * 100}%`;

        document.getElementById("limiting-result").textContent =
            limiting;

        document.getElementById("product-result").textContent =
            `${product.toFixed(1)} mol`;

        document.getElementById("mg-remaining").textContent =
            `${mgRemaining.toFixed(1)} mol`;

        document.getElementById("naoh-remaining").textContent =
            `${naohRemaining.toFixed(1)} mol`;

    }

    mgSlider.addEventListener("input", updateStoichiometry);

    naohSlider.addEventListener("input", updateStoichiometry);

    document.getElementById("stoich-reset")
        .addEventListener("click", () => {

            mgSlider.value = 3;

            naohSlider.value = 4;

            updateStoichiometry();

        });

    updateStoichiometry();

})();