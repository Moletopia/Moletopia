(() => {

    const molecules = {

        CO2: {
            central: "C",
            outer: "O",
            domains: 2,
            lonePairs: 0,
            shape: "Linear",
            electronGeometry: "Linear",
            angle: "180°",
            hybridization: "sp",
            positions: [
                [50, 90],
                [250, 90]
            ],
            description:
                "Two electron domains spread out in opposite directions."
        },

        BF3: {
            central: "B",
            outer: "F",
            domains: 3,
            lonePairs: 0,
            shape: "Trigonal Planar",
            electronGeometry: "Trigonal Planar",
            angle: "120°",
            hybridization: "sp²",
            positions: [
                [150, 20],
                [89, 125],
                [211, 125]
            ],
            description:
                "Three electron domains spread out evenly in one plane."
        },

        SO2: {
            central: "S",
            outer: "O",
            domains: 3,
            lonePairs: 1,
            shape: "Bent",
            electronGeometry: "Trigonal Planar",
            angle: "≈119°",
            hybridization: "sp²",
            positions: [
                [89, 125],
                [211, 125]
            ],
            description:
                "Two bonding domains and one lone pair create a bent molecule."
        },

        CH4: {
            central: "C",
            outer: "H",
            domains: 4,
            lonePairs: 0,
            shape: "Tetrahedral",
            electronGeometry: "Tetrahedral",
            angle: "109.5°",
            hybridization: "sp³",
            positions: [
                [150, 20],
                [70, 111],
                [230, 111],
                [150, 158]
            ],
            description:
                "Four bonding domains spread out in three dimensions."
        },

        NH3: {
            central: "N",
            outer: "H",
            domains: 4,
            lonePairs: 1,
            shape: "Trigonal Pyramidal",
            electronGeometry: "Tetrahedral",
            angle: "≈107°",
            hybridization: "sp³",
            positions: [
                [70, 111],
                [230, 111],
                [150, 158]
            ],
            description:
                "Three bonds and one lone pair create a trigonal pyramidal shape."
        },

        H2O: {
            central: "O",
            outer: "H",
            domains: 4,
            lonePairs: 2,
            shape: "Bent",
            electronGeometry: "Tetrahedral",
            angle: "≈104.5°",
            hybridization: "sp³",
            positions: [
                [88, 138],
                [212, 138]
            ],
            description:
                "Two bonds and two lone pairs give water its bent shape."
        }

    };

    const select = document.getElementById("molecule-select");

    const model = document.getElementById("molecule-model");

    function drawMolecule() {

        const selected = select.value;

        const molecule = molecules[selected];

        let drawing = "";

        /* Draw bonds */

        molecule.positions.forEach(([x, y], index) => {

            const dashed =
                (selected === "CH4" && index === 2) ||
                (selected === "NH3" && index === 1);

            const wedge =
                (selected === "CH4" && index === 3) ||
                (selected === "NH3" && index === 2);

            if (dashed) {

                drawing += `
                    <path d="M150 90 L${x} ${y}"
                        stroke="#9C7AC8"
                        stroke-width="7"
                        stroke-dasharray="2 5"/>
                `;

            } else if (wedge) {

                drawing += `
                    <path d="M150 90
                        L${x - 8} ${y}
                        L${x + 8} ${y} Z"
                        fill="#9C7AC8"/>
                `;

            } else if (selected === "CO2") {

                drawing += `
                    <path d="M150 85 H${x}
                             M150 95 H${x}"
                        stroke="#9C7AC8"
                        stroke-width="3.5"/>
                `;

            } else {

                drawing += `
                    <path d="M150 90 L${x} ${y}"
                        stroke="#9C7AC8"
                        stroke-width="4"
                        stroke-linecap="round"/>
                `;

            }

        });

        /* Central atom */

        drawing += `

            <circle cx="150" cy="90" r="23"
                fill="#E5D5FA"
                stroke="#BBA0DD"
                stroke-width="1.5"/>

            <text x="150" y="96"
                text-anchor="middle"
                font-size="19"
                font-weight="bold"
                fill="#59466C">
                ${molecule.central}
            </text>

        `;

        /* Outer atoms */

        molecule.positions.forEach(([x, y]) => {

            drawing += `

                <circle cx="${x}" cy="${y}" r="17"
                    fill="#FAD4E2"
                    stroke="#D8A4B9"
                    stroke-width="1.5"/>

                <text x="${x}" y="${y + 5}"
                    text-anchor="middle"
                    font-size="14"
                    font-weight="bold"
                    fill="#59466C">
                    ${molecule.outer}
                </text>

            `;

        });

        /* Lone pairs */

        let lonePositions = [];

        if (molecule.lonePairs === 1) {

            lonePositions = [
                [144, 48],
                [156, 48]
            ];

        }

        if (molecule.lonePairs === 2) {

            lonePositions = [
                [126, 48],
                [138, 48],
                [162, 48],
                [174, 48]
            ];

        }

        lonePositions.forEach(([x, y]) => {

            drawing += `
                <circle cx="${x}" cy="${y}" r="4"
                    fill="#806A92"/>
            `;

        });

        model.innerHTML = drawing;

        model.setAttribute(
            "aria-label",
            molecule.shape + " molecule. " + molecule.description
        );

        document.getElementById("molecule-shape").textContent =
            molecule.shape;

        document.getElementById("molecule-angle").textContent =
            "Bond angle: " + molecule.angle;

        document.getElementById("molecule-domains").textContent =
            molecule.domains;

        document.getElementById("molecule-lone-pairs").textContent =
            molecule.lonePairs;

        document.getElementById("molecule-electron-geometry").textContent =
            molecule.electronGeometry;

        document.getElementById("molecule-hybridization").textContent =
            molecule.hybridization;

        document.getElementById("molecule-description").textContent =
            molecule.description;

    }

    select.addEventListener("change", drawMolecule);

    drawMolecule();

})();