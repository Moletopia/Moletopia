(() => {

    const ions = document.querySelectorAll(".net-ion");

    const feedback = document.getElementById("net-feedback");
    const result = document.getElementById("net-result");

    const removed = new Set();

    function updateLab() {

        ions.forEach(ion => {

            const cancelled = removed.has(ion.dataset.ion);

            ion.classList.toggle("cancelled", cancelled);

            ion.setAttribute("aria-pressed", String(cancelled));

        });

        feedback.textContent =
            `${removed.size} of 2 spectator ions removed`;

        result.hidden = removed.size !== 2;

        if (removed.size === 2) {

            feedback.textContent =
                "✦ Perfect! You removed both spectator ions.";

        }

    }

    ions.forEach(ion => {

        ion.addEventListener("click", () => {

            const name = ion.dataset.ion;

            if (name === "sodium" || name === "nitrate") {

                if (removed.has(name)) {
                    removed.delete(name);
                } else {
                    removed.add(name);
                }

                updateLab();

            } else {

                feedback.textContent =
                    "Not quite! This particle participates in the reaction.";

            }

        });

    });

    document.getElementById("net-reset")
        .addEventListener("click", () => {

            removed.clear();
            updateLab();

        });

    updateLab();

})();