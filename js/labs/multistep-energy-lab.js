(() => {

    const stepData = {

        1: {
            startLabel: "Reactants",
            endLabel: "Transition State 1",
            start: 40,
            end: 100,
            label: "Activation Energy",
            explanation:
                "Step 1 requires 60 kJ/mol to reach its transition state."
        },

        2: {
            startLabel: "Intermediate",
            endLabel: "Transition State 2",
            start: 10,
            end: 85,
            label: "Activation Energy",
            explanation:
                "Step 2 has a larger activation energy of 75 kJ/mol."
        },

        overall: {
            startLabel: "Reactants",
            endLabel: "Products",
            start: 40,
            end: 20,
            label: "Overall Enthalpy Change",
            explanation:
                "The products have less energy than the reactants, making the reaction exothermic."
        }

    };

    function drawGraph(container, activeStep) {

        const firstColor =
            activeStep === "1" ? "#A184CE" : "#C5B5D9";

        const secondColor =
            activeStep === "2" ? "#A184CE" : "#C5B5D9";

        container.innerHTML = `

        <svg viewBox="0 0 650 350"
             role="img"
             aria-label="Two-step energy profile with reactants at 40, first peak at 100, intermediate at 10, second peak at 85 and products at 20 kilojoules per mole."

             xmlns="http://www.w3.org/2000/svg">

            <g stroke="#ECE4F4" stroke-width="1">

                <line x1="65" y1="75" x2="625" y2="75"/>
                <line x1="65" y1="119" x2="625" y2="119"/>
                <line x1="65" y1="163" x2="625" y2="163"/>
                <line x1="65" y1="207" x2="625" y2="207"/>
                <line x1="65" y1="251" x2="625" y2="251"/>

            </g>

            <g stroke="#59466C" stroke-width="2">

                <line x1="65" y1="40" x2="65" y2="295"/>
                <line x1="65" y1="295" x2="625" y2="295"/>

            </g>

            <g fill="#806A92"
               font-size="14"
               text-anchor="end">

                <text x="55" y="80">100</text>
                <text x="55" y="124">80</text>
                <text x="55" y="168">60</text>
                <text x="55" y="212">40</text>
                <text x="55" y="256">20</text>
                <text x="55" y="300">0</text>

            </g>

            <g fill="#59466C"
               font-size="15"
               text-anchor="middle">

                <text x="345" y="337">Reaction progress</text>

                <text transform="translate(19 170) rotate(-90)">
                    Energy (kJ/mol)
                </text>

            </g>

            <path
                d="M80 207
                   L120 207
                   C165 207 175 75 220 75
                   C275 75 280 273 340 273"

                fill="none"
                stroke="${firstColor}"
                stroke-width="5"
                stroke-linecap="round"/>

            <path
                d="M340 273
                   C395 273 410 108 465 108
                   C515 108 535 251 575 251
                   L615 251"

                fill="none"
                stroke="${secondColor}"
                stroke-width="5"
                stroke-linecap="round"/>

            <g fill="#59466C"
               font-size="13"
               text-anchor="middle">

                <text x="110" y="190">Reactants</text>
                <text x="110" y="226">40</text>

                <text x="220" y="40">Transition State 1</text>
                <text x="220" y="60">100</text>

                <text x="340" y="252">10</text>
                <text x="340" y="289">Intermediate</text>

                <text x="465" y="73">Transition State 2</text>
                <text x="465" y="94">85</text>

                <text x="580" y="232">Products</text>
                <text x="580" y="270">20</text>

            </g>

            <g fill="#A184CE">

                <circle cx="220" cy="75" r="5"/>
                <circle cx="465" cy="108" r="5"/>
                <circle cx="340" cy="273" r="5"/>

            </g>

            ${activeStep === "overall" ? `

                <circle cx="100" cy="207"
                    r="7" fill="#649B7C"/>

                <circle cx="600" cy="251"
                    r="7" fill="#649B7C"/>

            ` : ""}

        </svg>

        `;

    }

    function updateLab(step) {

        const data = stepData[step];
        const result = data.end - data.start;

        document.getElementById("energy-start-label")
            .textContent = data.startLabel;

        document.getElementById("energy-end-label")
            .textContent = data.endLabel;

        document.getElementById("energy-start")
            .textContent = `${data.start} kJ/mol`;

        document.getElementById("energy-end")
            .textContent = `${data.end} kJ/mol`;

        document.getElementById("energy-result-label")
            .textContent = data.label;

        document.getElementById("energy-result")
            .textContent = `${result} kJ/mol`;

        document.getElementById("energy-calculation")
            .textContent =
                `${data.end} − ${data.start} = ${result}`;

        document.getElementById("energy-explanation")
            .textContent = data.explanation;

        document.querySelectorAll("[data-energy-step]")
            .forEach(button => {

                const selected =
                    button.dataset.energyStep === step;

                button.classList.toggle("active", selected);

                button.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });

        drawGraph(
            document.getElementById("lab-graph"),
            step
        );

    }

    document.querySelectorAll("[data-energy-step]")
        .forEach(button => {

            button.addEventListener("click", () => {

                updateLab(button.dataset.energyStep);

            });

        });

    drawGraph(
        document.getElementById("learn-graph"),
        "both"
    );

    updateLab("1");

})();