(() => {

    const slider =
        document.getElementById("nitrogen-slider");

    const status =
        document.getElementById("redox-status");

    function signedNumber(number) {

        if (number > 0) return "+" + number;

        if (number < 0) return "−" + Math.abs(number);

        return "0";

    }

    function updateOxidationNumber() {

        const nitrogen = Number(slider.value);

        const oxygen = -6;

        const total = nitrogen + oxygen;

        document.getElementById("nitrogen-value").textContent =
            signedNumber(nitrogen);

        document.getElementById("redox-calculation").textContent =
            `${signedNumber(nitrogen)} + 3(−2) = ${signedNumber(total)}`;

        if (total === -1) {

            status.textContent =
                "✦ Correct! Nitrogen has an oxidation number of +5.";

            status.classList.add("redox-correct");

        } else {

            status.textContent =
                "Keep adjusting until the total equals −1.";

            status.classList.remove("redox-correct");

        }

    }

    slider.addEventListener("input", updateOxidationNumber);

    document.getElementById("redox-reset")
        .addEventListener("click", () => {

            slider.value = 0;

            updateOxidationNumber();

        });

    updateOxidationNumber();

})();