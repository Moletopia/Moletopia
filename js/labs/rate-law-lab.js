(() => {

    let order = 2;

    const slider = document.getElementById("law-slider");

    const buttons = document.querySelectorAll(".law-tabs button");

    function updateLab() {

        const concentration = Number(slider.value);

        const rate = Math.pow(concentration, order);

        const displayedRate = Number(rate.toFixed(2));

        document.getElementById("law-concentration").textContent =
            concentration.toFixed(1) + "×";

        document.getElementById("law-rate-label").textContent =
            displayedRate + "×";

        document.getElementById("law-rate-bar").style.height =
            `${rate * 20}px`;

        document.getElementById("law-calculation").innerHTML =
            `${concentration}<sup>${order}</sup> = ${displayedRate}`;

        const explanation =
            document.getElementById("law-explanation");

        if (order === 0) {

            explanation.textContent =
                "The reaction rate remains constant even when concentration increases.";

        } else {

            explanation.textContent =
                `The reaction rate becomes ${displayedRate} times the original rate.`;

        }

        buttons.forEach(button => {

            const selected =
                Number(button.dataset.order) === order;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            order = Number(button.dataset.order);

            updateLab();

        });

    });

    slider.addEventListener("input", updateLab);

    document.getElementById("law-reset")
        .addEventListener("click", () => {

            order = 2;

            slider.value = 2;

            updateLab();

        });

    updateLab();

})();