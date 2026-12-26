(() => {

    const hydrogenSlider =
        document.getElementById("hydrogen-slider");

    const waterSlider =
        document.getElementById("water-slider");

    function updateReaction() {

        const h = Number(hydrogenSlider.value);
        const w = Number(waterSlider.value);

        document.getElementById("hydrogen-value").textContent = h;
        document.getElementById("water-value").textContent = w;

        const leftH = h * 2;
        const rightH = w * 2;
        const leftO = 2;
        const rightO = w;

        const coefficient = n => n === 1 ? "" : n;

        document.getElementById("reaction-equation").textContent =
            `${coefficient(h)}H₂ + O₂ → ${coefficient(w)}H₂O`;

        document.getElementById("hydrogen-left").textContent = leftH;
        document.getElementById("hydrogen-right").textContent = rightH;
        document.getElementById("oxygen-right").textContent = rightO;

        const hydrogenBalanced = leftH === rightH;
        const oxygenBalanced = leftO === rightO;

        document.getElementById("hydrogen-row").className =
            hydrogenBalanced ? "atom-match" : "atom-mismatch";

        document.getElementById("oxygen-row").className =
            oxygenBalanced ? "atom-match" : "atom-mismatch";

        const status = document.getElementById("reaction-status");

        if (hydrogenBalanced && oxygenBalanced) {

            status.textContent = "✦ Perfect! Your equation is balanced.";
            status.classList.add("balanced");

        } else {

            status.textContent = "Not balanced yet! Keep adjusting.";
            status.classList.remove("balanced");

        }

    }

    hydrogenSlider.addEventListener("input", updateReaction);
    waterSlider.addEventListener("input", updateReaction);

    document.getElementById("reaction-reset")
        .addEventListener("click", () => {

            hydrogenSlider.value = 1;
            waterSlider.value = 1;

            updateReaction();

        });

    updateReaction();

})();