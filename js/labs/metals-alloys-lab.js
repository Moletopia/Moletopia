(() => {
    const model = document.getElementById("alloy-model");
    const buttons = document.querySelectorAll(".metals-tabs button");
    const legend = document.getElementById("alloy-added-legend");
    const dot = document.getElementById("alloy-added-dot");

    const structures = {
        pure: {
            title: "Pure metal",
            description: "All metal atoms are the same type.",
            example: "Example: pure copper."
        },
        substitutional: {
            title: "Substitutional alloy",
            description: "Atoms of a similar size replace some of the metal atoms.",
            example: "Example: brass (copper and zinc)."
        },
        interstitial: {
            title: "Interstitial alloy",
            description: "Smaller atoms fit into the spaces between metal atoms.",
            example: "Example: carbon steel (iron and carbon)."
        }
    };

    function showStructure(type) {

        const structure = structures[type];
        let circles = "";

        [39, 113, 187, 261].forEach((x, i) => {
            [37, 111, 185].forEach((y, j) => {

                const replaced =
                    type === "substitutional" &&
                    ((i === 1 && j === 0) ||
                     (i === 2 && j === 1) ||
                     (i === 0 && j === 2));

                circles += `
                    <circle
                        cx="${x}"
                        cy="${y}"
                        r="29"
                        fill="${replaced ? "#FAD4E2" : "#E5D5FA"}"
                        stroke="${replaced ? "#D8A4B9" : "#BBA0DD"}"
                        stroke-width="1.5"
                    />
                `;

            });
        });

        if (type === "interstitial") {

            [[76, 74], [224, 74], [150, 148], [76, 148]]
                .forEach(([x, y]) => {

                    circles += `
                        <circle
                            cx="${x}"
                            cy="${y}"
                            r="12"
                            fill="#FFE8B5"
                            stroke="#D9BA78"
                            stroke-width="1.5"
                        />
                    `;

                });

        }

        model.innerHTML = circles;

        model.setAttribute(
            "aria-label",
            structure.title + ": " + structure.description
        );

        document.getElementById("alloy-title").textContent =
            structure.title;

        document.getElementById("alloy-description").textContent =
            structure.description;

        document.getElementById("alloy-example").textContent =
            structure.example;

        legend.hidden = type === "pure";

        dot.style.background =
            type === "interstitial" ? "#FFE8B5" : "#FAD4E2";

        dot.style.borderColor =
            type === "interstitial" ? "#D9BA78" : "#D8A4B9";

        buttons.forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.metal === type)
            );
        });

    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            showStructure(button.dataset.metal);
        });
    });

    document.getElementById("reset-alloy-lab")
        .addEventListener("click", () => {
            showStructure("pure");
        });

    showStructure("pure");

})();