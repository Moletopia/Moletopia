
const pesEnergyData = {

    Li: [6.26, 0.52],
    Be: [11.5, 0.90],
    B:  [19.3, 1.36, 0.80],
    C:  [28.4, 1.72, 1.09],
    N:  [39.6, 2.45, 1.40],
    O:  [52.6, 3.12, 1.31],
    F:  [67.2, 3.88, 1.68],
    Ne: [84.0, 4.68, 2.08],

    Na: [104, 6.84, 3.67, 0.50],
    Mg: [126, 9.07, 5.31, 0.74],
    Al: [151, 12.1, 7.79, 1.09, 0.58],
    Si: [178, 15.1, 10.3, 1.46, 0.79],
    P:  [208, 18.7, 13.5, 1.95, 1.01],
    S:  [239, 22.7, 16.5, 2.05, 1.00],
    Cl: [273, 27.0, 20.2, 2.44, 1.25],
    Ar: [309, 31.5, 24.1, 2.82, 1.52]

};


const pesSubshells = [

    { name: "1s", capacity: 2, color: "#BBA0DD" },
    { name: "2s", capacity: 2, color: "#A9C7ED" },
    { name: "2p", capacity: 6, color: "#E7AFC5" },
    { name: "3s", capacity: 2, color: "#A5CDB0" },
    { name: "3p", capacity: 6, color: "#E7C77F" }

];


const pesElementSelect =
    document.getElementById("pes-element-select");

const pesDisplayMode =
    document.getElementById("pes-display-mode");

const pesGraph =
    document.getElementById("interactive-pes-graph");

const pesRevealButton =
    document.getElementById("pes-reveal-answer");


let pesAnswerRevealed = false;


function getPESPeaks(element) {

    let remaining = element.atomicNumber;

    const peaks = [];

    pesSubshells.forEach((subshell, index) => {

        if (remaining <= 0) return;

        const count = Math.min(
            remaining,
            subshell.capacity
        );

        peaks.push({

            name: subshell.name,

            electrons: count,

            energy: pesEnergyData[element.symbol][index],

            color: subshell.color

        });

        remaining -= count;

    });

    return peaks;

}


function pesLabelsVisible() {

    return pesDisplayMode.value === "learn"
        || pesAnswerRevealed;

}


function drawPESGraph(peaks) {

    const left = 65;
    const right = 470;
    const bottom = 240;

    const maxEnergy = 400;
    const minEnergy = 0.3;

    function energyPosition(energy) {

        const fraction = (

            Math.log(maxEnergy) - Math.log(energy)

        ) / (

            Math.log(maxEnergy) - Math.log(minEnergy)

        );

        return left + 12
            + fraction * (right - left - 24);

    }


    let graphHTML = "";


    // Horizontal grid lines

    [0, 2, 4, 6].forEach(value => {

        const y = bottom - value * 28;

        graphHTML += `

            <line x1="${left}" y1="${y}"
                x2="${right}" y2="${y}"
                stroke="#E8DFEE"
                stroke-dasharray="5 5"/>

            <text x="53" y="${y + 5}"
                text-anchor="end"
                font-size="12"
                fill="#806A92">
                ${value}
            </text>

        `;

    });


    // Graph axes

    graphHTML += `

        <path d="M65 35 V240 H470"
            stroke="#806A92"
            stroke-width="2"
            fill="none"/>

        <text x="265" y="295"
            text-anchor="middle"
            font-size="14"
            fill="#59466C">
            Binding Energy (MJ/mol)
        </text>

        <text transform="translate(20 140) rotate(-90)"
            text-anchor="middle"
            font-size="14"
            fill="#59466C">
            Relative Intensity
        </text>

    `;


    // Logarithmic binding-energy axis

    [100, 10, 1].forEach(energy => {

        const x = energyPosition(energy);

        graphHTML += `

            <line x1="${x}" y1="240"
                x2="${x}" y2="247"
                stroke="#806A92"/>

            <text x="${x}" y="263"
                text-anchor="middle"
                font-size="12"
                fill="#806A92">
                ${energy}
            </text>

        `;

    });


    // Draw electron peaks

    peaks.forEach((peak, index) => {

        const x = energyPosition(peak.energy);

        const y = bottom - peak.electrons * 28;

        const label = pesLabelsVisible()
            ? peak.name
            : String.fromCharCode(65 + index);

        const color = pesLabelsVisible()
            ? peak.color
            : "#BBA0DD";


        graphHTML += `

            <g class="pes-peak"
                data-peak="${index}"
                tabindex="0"
                role="button"
                aria-label="Explore peak ${label}">

                <rect x="${x - 12}"
                    y="${y - 22}"
                    width="24"
                    height="${bottom - y + 22}"
                    fill="transparent"/>

                <path d="M${x - 10} ${bottom}
                    Q${x - 5} ${bottom} ${x} ${y}
                    Q${x + 5} ${bottom} ${x + 10} ${bottom}
                    Z"
                    fill="${color}"
                    stroke="#9E83C0"
                    stroke-width="1.5"/>

                <text x="${x}"
                    y="${y - 10}"
                    text-anchor="middle"
                    font-size="13"
                    font-weight="700"
                    fill="#59466C">

                    ${label}

                </text>

            </g>

        `;

    });


    graphHTML += `

        <text x="65" y="314"
            font-size="11"
            fill="#806A92">
            Higher energy
        </text>

        <text x="470" y="314"
            text-anchor="end"
            font-size="11"
            fill="#806A92">
            Lower energy
        </text>

    `;


    pesGraph.innerHTML = graphHTML;


    // Enable mouse and keyboard selection

    pesGraph.querySelectorAll(".pes-peak")
        .forEach(group => {

            function selectPeak() {

                const index = Number(
                    group.dataset.peak
                );

                pesGraph.querySelectorAll(".pes-peak")
                    .forEach(item => {

                        item.classList.remove("selected");

                    });

                group.classList.add("selected");

                showPESPeak(peaks[index], index);

            }

            group.addEventListener("click", selectPeak);

            group.addEventListener("keydown", event => {

                if (
                    event.key === "Enter"
                    || event.key === " "
                ) {

                    event.preventDefault();

                    selectPeak();

                }

            });

        });

}


function showPESPeak(peak, index) {

    const label = pesLabelsVisible()

        ? peak.name + " Subshell"

        : "Peak " + String.fromCharCode(65 + index);


    const capacity = pesSubshells.find(

        item => item.name === peak.name

    ).capacity;


    document.getElementById("pes-peak-details")
        .innerHTML = `

        <h3>${label}</h3>

        <div class="pes-peak-statistics">

            <div>

                <strong>${peak.electrons}</strong>

                <p>Electrons</p>

            </div>

            <div>

                <strong>${peak.energy}</strong>

                <p>Binding energy (MJ/mol)</p>

            </div>

            <div>

                <strong>

                    ${pesLabelsVisible()
                        ? capacity
                        : "?"}

                </strong>

                <p>Subshell capacity</p>

            </div>

        </div>

    `;

}


function updatePESLab() {

    const element = elements.find(

        item => item.symbol === pesElementSelect.value

    );

    const peaks = getPESPeaks(element);

    const visible = pesLabelsVisible();


    document.getElementById("pes-atomic-number")
        .textContent = element.atomicNumber;

    document.getElementById("pes-symbol")
        .textContent = element.symbol;

    document.getElementById("pes-tile-name")
        .textContent = element.name;

    document.getElementById("pes-element-name")
        .textContent = element.name;

    document.getElementById("pes-element-electrons")
        .textContent = element.atomicNumber + " electrons";


    drawPESGraph(peaks);


    document.getElementById("pes-configuration")
        .textContent = element.fullConfiguration;

    document.getElementById("pes-configuration-result")
        .hidden = !visible;


    const subshellCards = document.getElementById(
        "pes-subshell-cards"
    );

    subshellCards.hidden = !visible;

    subshellCards.innerHTML = peaks.map(peak => `

        <div class="example-data-card"
            style="background: ${peak.color}">

            <h3>${peak.name}</h3>

            <strong>${peak.electrons}</strong>

            <p>Electrons</p>

        </div>

    `).join("");


    pesRevealButton.hidden = visible;


    document.getElementById("pes-peak-details")
        .innerHTML = `

        <h3>Explore a Peak</h3>

        <p>
            Select a peak to discover its
            electron population and binding energy.
        </p>

    `;


    
    const outerPeak = peaks[peaks.length - 1];

    document.getElementById("pes-discovery-text")
        .textContent = visible

        ? `${element.name} has ${peaks.length} occupied
           subshells. Its ${outerPeak.name} electrons
           have the lowest binding energy in this
           simplified spectrum.`

        : `Can you determine the electron configuration
           from the number, positions, and relative
           heights of the peaks?`;

}



pesElementSelect.addEventListener("change", () => {

    pesAnswerRevealed = false;

    updatePESLab();

});


pesDisplayMode.addEventListener("change", () => {

    pesAnswerRevealed = false;

    updatePESLab();

});


pesRevealButton.addEventListener("click", () => {

    pesAnswerRevealed = true;

    updatePESLab();

});


document.getElementById("reset-pes-lab")
    .addEventListener("click", () => {

        pesElementSelect.value = "O";

        pesDisplayMode.value = "learn";

        pesAnswerRevealed = false;

        updatePESLab();

    });


updatePESLab();
