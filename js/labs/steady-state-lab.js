(() => {

    const productionSlider =
        document.getElementById("ss-production");

    const removalSlider =
        document.getElementById("ss-removal");

    const particleContainer =
        document.getElementById("ss-particles");

    function updateLab() {

        const production =
            Number(productionSlider.value) / 100;

        const removal =
            Number(removalSlider.value);

        const concentration =
            production / removal;

        const consumption =
            removal * concentration;

        document.getElementById("ss-production-label")
            .textContent =
                `${production.toFixed(2)} M/s`;

        document.getElementById("ss-removal-label")
            .textContent =
                `${removal} s⁻¹`;

        document.getElementById("ss-production-result")
            .textContent =
                `${production.toFixed(2)} M/s`;

        document.getElementById("ss-consumption-result")
            .textContent =
                `${consumption.toFixed(2)} M/s`;

        document.getElementById("ss-concentration")
            .textContent =
                `${concentration.toFixed(4)} M`;

        document.getElementById("ss-calculation")
            .textContent =
                `[I] = ${production.toFixed(2)} / ${removal} = ${concentration.toFixed(4)} M`;

        // Update the particle model

        const particleCount = Math.max(
            1,
            Math.round(concentration * 1600)
        );

        particleContainer.innerHTML = "";

        for (let i = 0; i < particleCount; i++) {

            const particle =
                document.createElement("div");

            particle.className = "ss-particle";

            particleContainer.appendChild(particle);

        }

    }

    productionSlider.addEventListener("input", updateLab);

    removalSlider.addEventListener("input", updateLab);

    document.getElementById("ss-reset")
        .addEventListener("click", () => {

            productionSlider.value = 4;

            removalSlider.value = 8;

            updateLab();

        });

    updateLab();

})();