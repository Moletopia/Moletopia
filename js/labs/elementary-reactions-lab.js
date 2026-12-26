(() => {

    const particle = (letter, color) =>
        `<div class="el-particle el-${color}">
            ${letter}
        </div>`;

    const A = particle("A", "purple");
    const B = particle("B", "pink");
    const C = particle("C", "mint");

    const arrow =
        '<span class="el-arrow">→</span>';

    const types = {

        uni: {

            equation: "A → B + C",

            model: `${A} ${arrow} ${B} + ${C}`,

            molecularity: 1,

            order: 1,

            rate: "Rate = k[A]",

            description:
                "One reactant particle is involved in the elementary step."

        },

        bi: {

            equation: "A + B → AB",

            model: `
                ${A} + ${B}
                ${arrow}
                <div class="el-bonded">
                    ${A}${B}
                </div>
            `,

            molecularity: 2,

            order: 2,

            rate: "Rate = k[A][B]",

            description:
                "Two reactant particles interact in a single elementary step."

        },

        tri: {

            equation: "2A + B → A<sub>2</sub>B",

            model: `
                ${A} + ${A} + ${B}
                ${arrow}
                <div class="el-bonded">
                    ${A}${A}${B}
                </div>
            `,

            molecularity: 3,

            order: 3,

            rate: "Rate = k[A]<sup>2</sup>[B]",

            description:
                "Three reactant particles interact in one step. These elementary reactions are rare."

        }

    };

    const buttons =
        document.querySelectorAll("[data-el-type]");

    function updateLab(type) {

        const reaction = types[type];

        document.getElementById("el-lab-model")
            .innerHTML = reaction.model;

        document.getElementById("el-equation")
            .innerHTML = reaction.equation;

        document.getElementById("el-molecularity")
            .textContent = reaction.molecularity;

        document.getElementById("el-overall-order")
            .textContent = reaction.order;

        document.getElementById("el-rate-law")
            .innerHTML = reaction.rate;

        document.getElementById("el-description")
            .textContent = reaction.description;

        buttons.forEach(button => {

            const selected =
                button.dataset.elType === type;

            button.classList.toggle("active", selected);

            button.setAttribute("aria-pressed", selected);

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            updateLab(button.dataset.elType);

        });

    });

    document.getElementById("el-reset")
        .addEventListener("click", () => {

            updateLab("uni");

        });

    updateLab("uni");

})();