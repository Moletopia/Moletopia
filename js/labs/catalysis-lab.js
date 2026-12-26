(() => {

    function drawGraph(container, mode) {

        const uncatalyzed = mode !== "on";
        const catalyzed = mode !== "off";

        container.innerHTML = `

        <svg viewBox="0 0 650 350"
             xmlns="http://www.w3.org/2000/svg"
             role="img"
             aria-label="Reaction energy profile comparing catalyzed and uncatalyzed pathways">

            <g stroke="#ECE4F4" stroke-width="1">

                <line x1="65" y1="75" x2="615" y2="75"/>
                <line x1="65" y1="119" x2="615" y2="119"/>
                <line x1="65" y1="163" x2="615" y2="163"/>
                <line x1="65" y1="207" x2="615" y2="207"/>
                <line x1="65" y1="251" x2="615" y2="251"/>

            </g>

            <g stroke="#59466C" stroke-width="2">

                <line x1="65" y1="40" x2="65" y2="295"/>
                <line x1="65" y1="295" x2="615" y2="295"/>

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

                <text x="340" y="335">
                    Reaction Progress
                </text>

                <text transform="translate(19 170) rotate(-90)">
                    Energy (kJ/mol)
                </text>

                <text x="115" y="190">Reactants</text>

                <text x="560" y="236">Products</text>

            </g>

            ${uncatalyzed ? `

                <path
                    d="M80 207
                       L145 207
                       C225 207 250 75 335 75
                       C420 75 465 251 545 251
                       L610 251"

                    fill="none"
                    stroke="#A184CE"
                    stroke-width="5"
                    stroke-linecap="round"/>

                <circle cx="335" cy="75"
                        r="5" fill="#A184CE"/>

                <text x="335" y="43"
                      text-anchor="middle"
                      font-size="14"
                      fill="#806A92">
                    Uncatalyzed
                </text>

                <text x="335" y="62"
                      text-anchor="middle"
                      font-size="14"
                      fill="#806A92">
                    100 kJ/mol
                </text>

            ` : ""}

            ${catalyzed ? `

                <path
                    d="M80 207
                       L145 207
                       C220 207 255 141 335 141
                       C415 141 475 251 545 251
                       L610 251"

                    fill="none"
                    stroke="#78AB8B"
                    stroke-width="5"
                    stroke-linecap="round"/>

                <circle cx="335" cy="141"
                        r="5" fill="#78AB8B"/>

                <text x="335" y="118"
                      text-anchor="middle"
                      font-size="14"
                      fill="#42684C">
                    Catalyzed: 70 kJ/mol
                </text>

            ` : ""}

        </svg>

        `;

    }

    const learnGraph =
        document.getElementById("catalysis-learn-graph");

    const labGraph =
        document.getElementById("catalysis-lab-graph");

    drawGraph(learnGraph, "both");

    function updateLab(mode) {

        const hasCatalyst = mode === "on";

        drawGraph(labGraph, mode);

        document.getElementById("catalyst-ea")
            .textContent =
                hasCatalyst ? "30 kJ/mol" : "60 kJ/mol";

        document.getElementById("catalyst-rate")
            .textContent =
                hasCatalyst ? "Faster" : "Slower";

        document.getElementById("catalyst-explanation")
            .textContent = hasCatalyst

                ? "The catalyst provides an alternative pathway with a lower activation energy. Overall ΔH remains unchanged."

                : "The uncatalyzed pathway has a higher activation energy.";

        document.querySelectorAll("[data-catalyst]")
            .forEach(button => {

                const selected =
                    button.dataset.catalyst === mode;

                button.classList.toggle("active", selected);

                button.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });

    }

    document.querySelectorAll("[data-catalyst]")
        .forEach(button => {

            button.addEventListener("click", () => {

                updateLab(button.dataset.catalyst);

            });

        });

    updateLab("off");

})();