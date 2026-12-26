(() => {

    let intermediateCanceled = false;

    let catalystCanceled = false;

    const intermediateButton =
        document.getElementById("cancel-intermediate");

    const catalystButton =
        document.getElementById("cancel-catalyst");

    function updateLab() {

        document.querySelectorAll(
            '[data-species="intermediate"]'
        ).forEach(species => {

            species.classList.toggle(
                "species-canceled",
                intermediateCanceled
            );

        });

        document.querySelectorAll(
            '[data-species="catalyst"]'
        ).forEach(species => {

            species.classList.toggle(
                "species-canceled",
                catalystCanceled
            );

        });

        intermediateButton.classList.toggle(
            "active",
            intermediateCanceled
        );

        catalystButton.classList.toggle(
            "active",
            catalystCanceled
        );

        intermediateButton.setAttribute(
            "aria-pressed",
            intermediateCanceled
        );

        catalystButton.setAttribute(
            "aria-pressed",
            catalystCanceled
        );

        intermediateButton.textContent =
            intermediateCanceled
                ? "✓ Intermediate I Canceled"
                : "Cancel Intermediate I";

        catalystButton.textContent =
            catalystCanceled
                ? "✓ Catalyst X Canceled"
                : "Cancel Catalyst X";

        const reactants = ["A", "B"];

        const products = ["C"];

        if (!catalystCanceled) {

            reactants.push("X");
            products.push("X");

        }

        if (!intermediateCanceled) {

            reactants.push("I");
            products.push("I");

        }

        document.getElementById("mechanism-result")
            .textContent =
                reactants.join(" + ") +
                " → " +
                products.join(" + ");

        const resultBox =
            document.getElementById("mechanism-result-box");

        const feedback =
            document.getElementById("mechanism-feedback");

        if (intermediateCanceled && catalystCanceled) {

            resultBox.style.background = "#D8EEDB";

            feedback.textContent =
                "Correct! Both the intermediate and catalyst cancel from the overall reaction.";

        } else {

            resultBox.style.background = "#F1E8FA";

            feedback.textContent =
                "Cancel species that appear on both sides.";

        }

    }

    intermediateButton.addEventListener("click", () => {

        intermediateCanceled = !intermediateCanceled;

        updateLab();

    });

    catalystButton.addEventListener("click", () => {

        catalystCanceled = !catalystCanceled;

        updateLab();

    });

    document.getElementById("mechanism-reset")
        .addEventListener("click", () => {

            intermediateCanceled = false;

            catalystCanceled = false;

            updateLab();

        });

    updateLab();

})();