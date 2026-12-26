(() => {

    const model = document.getElementById("resonance-model");

    const buttons = document.querySelectorAll(
        ".resonance-tabs button"
    );

    function dot(x, y) {

        return `
            <circle cx="${x}" cy="${y}"
                r="3.5" fill="#806A92"/>
        `;

    }

    function showStructure(structure) {

        const first = structure === "1";

        let drawing = `

            <g stroke="#806A92" stroke-width="3.5"
                stroke-linecap="round">

                <path d="M145 68 L91 108"/>
                <path d="M175 68 L229 108"/>

            </g>

            <g fill="#59466C" font-size="30"
                font-weight="bold" text-anchor="middle">

                <text x="160" y="65">O</text>
                <text x="73" y="130">O</text>
                <text x="247" y="130">O</text>

            </g>

            <text x="183" y="43"
                font-size="18" fill="#A76C85">+</text>

        `;

        /* Double bond */

        if (first) {

            drawing += `
                <path d="M139 60 L85 100"
                    stroke="#806A92" stroke-width="3.5"
                    stroke-linecap="round"/>
            `;

        } else {

            drawing += `
                <path d="M181 60 L235 100"
                    stroke="#806A92" stroke-width="3.5"
                    stroke-linecap="round"/>
            `;

        }

        /* Central oxygen lone pair */

        drawing += dot(154, 28);
        drawing += dot(166, 28);

        /* Left oxygen lone pairs */

        drawing += dot(47, 111);
        drawing += dot(47, 123);

        drawing += dot(67, 145);
        drawing += dot(79, 145);

        /* Right oxygen lone pairs */

        drawing += dot(273, 111);
        drawing += dot(273, 123);

        drawing += dot(241, 145);
        drawing += dot(253, 145);

        /* Extra lone pair and negative charge */

        if (first) {

            drawing += dot(241, 89);
            drawing += dot(253, 89);

            drawing += `
                <text x="274" y="85"
                    font-size="19" fill="#A76C85">−</text>
            `;

        } else {

            drawing += dot(67, 89);
            drawing += dot(79, 89);

            drawing += `
                <text x="40" y="85"
                    font-size="19" fill="#A76C85">−</text>
            `;

        }

        model.innerHTML = drawing;

        document.getElementById("left-charge").textContent =
            first ? "0" : "−1";

        document.getElementById("right-charge").textContent =
            first ? "−1" : "0";

        document.getElementById("left-charge-card").className =
            first ? "charge-zero" : "charge-nonzero";

        document.getElementById("right-charge-card").className =
            first ? "charge-nonzero" : "charge-zero";

        const description = first
            ? "The left oxygen has a double bond. The right oxygen has a single bond and a −1 formal charge."
            : "The right oxygen has a double bond. The left oxygen has a single bond and a −1 formal charge.";

        document.getElementById("resonance-description")
            .textContent = description;

        model.setAttribute(
            "aria-label",
            description + " The central oxygen has a +1 formal charge."
        );

        buttons.forEach(button => {

            const active =
                button.dataset.resonance === structure;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            showStructure(button.dataset.resonance);

        });

    });

    showStructure("1");

})();