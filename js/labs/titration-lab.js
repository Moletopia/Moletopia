(() => {

    const slider =
        document.getElementById("titration-slider");

    const flask =
        document.getElementById("flask-liquid");

    const burette =
        document.getElementById("burette-liquid");

    const flaskLabel =
        document.getElementById("flask-label");

    const status =
        document.getElementById("titration-status");

    function updateTitration() {

        const volume = Number(slider.value);

        const acidInitial = 2.50;

        const baseAdded = volume * 0.100;

        const acidRemaining =
            Math.max(acidInitial - baseAdded, 0);

        const baseRemaining =
            Math.max(baseAdded - acidInitial, 0);

        document.getElementById("titration-volume").textContent =
            `${volume.toFixed(1)} mL`;

        document.getElementById("acid-remaining").textContent =
            `${acidRemaining.toFixed(2)} mmol`;

        document.getElementById("base-remaining").textContent =
            `${baseRemaining.toFixed(2)} mmol`;

        // Change the liquid level in the burette.

        burette.setAttribute("y", 10 + volume * 2);

        burette.setAttribute("height", 94 - volume * 2);

        // Change the liquid level in the flask.

        flask.setAttribute("y", 211 - volume * 0.7);

        const stage =
            document.getElementById("titration-stage");

        const description =
            document.getElementById("titration-description");

        status.classList.remove("equivalence");

        if (volume < 25) {

            flask.setAttribute("fill", "#DCE8FA");

            flaskLabel.textContent = "Excess acid";

            stage.textContent =
                "Before the Equivalence Point";

            description.textContent =
                "Unreacted acid remains in the solution.";

        } else if (volume === 25) {

            flask.setAttribute("fill", "#D8EEDB");

            flaskLabel.textContent =
                "Equivalence point";

            stage.textContent =
                "✦ Equivalence Point Reached!";

            description.textContent =
                "Acid and base have reacted in the exact 1:1 mole ratio.";

            status.classList.add("equivalence");

        } else {

            flask.setAttribute("fill", "#F5C7DA");

            flaskLabel.textContent = "Excess base";

            stage.textContent =
                "After the Equivalence Point";

            description.textContent =
                "Excess base remains in the solution.";

        }

    }

    slider.addEventListener("input", updateTitration);

    document.getElementById("titration-reset")
        .addEventListener("click", () => {

            slider.value = 0;

            updateTitration();

        });

    updateTitration();

})();