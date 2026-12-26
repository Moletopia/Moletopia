
// Lab controls

const ionicLabPositive = document.getElementById(
    "ionic-lab-positive"
);

const ionicLabNegative = document.getElementById(
    "ionic-lab-negative"
);

const ionicLabDistance = document.getElementById(
    "ionic-lab-distance"
);

const ionicLabDiagram = document.getElementById(
    "ionic-lab-diagram"
);

const ionicReferenceDistance = 280;

// Calculate relative attractive force

function calculateIonicForce(positive, negative, distance) {

    return positive * negative *
        Math.pow(ionicReferenceDistance / distance, 2);

}

// Draw the ions

function drawIonicLab(positive, negative, distance, force) {

    const center = 170;

    const spacing = distance * 0.23;

    const leftX = center - spacing;
    const rightX = center + spacing;

    const arrowWidth = Math.min(
        6,
        1.5 + force * 0.3
    );

    ionicLabDiagram.innerHTML = `

        <circle cx="${leftX}" cy="60"
            r="33"
            fill="#FFE8B5"
            stroke="#D9BA78"
            stroke-width="2"/>

        <circle cx="${rightX}" cy="60"
            r="33"
            fill="#FAD4E2"
            stroke="#D8A4B9"
            stroke-width="2"/>

        <g text-anchor="middle"
            font-size="25"
            font-weight="bold"
            fill="#59466C">

            <text x="${leftX}" y="68">
                +${positive}
            </text>

            <text x="${rightX}" y="68">
                −${negative}
            </text>

        </g>

        <g stroke="#9C7AC8"
            stroke-width="${arrowWidth}"
            stroke-linecap="round"
            stroke-linejoin="round"
            fill="none">

            <path d="M${leftX + 35} 60
                H158 l-8 -6 M158 60 l-8 6"/>

            <path d="M${rightX - 35} 60
                H182 l8 -6 M182 60 l8 6"/>

        </g>

        <path d="M${leftX} 104
            V118 H${rightX} V104"
            fill="none"
            stroke="#806A92"
            stroke-width="1.5"/>

        <text x="170" y="143"
            text-anchor="middle"
            font-size="16"
            font-weight="bold"
            fill="#806A92">

            ${distance} pm

        </text>

    `;

    ionicLabDiagram.setAttribute(
        "aria-label",
        `A positive ${positive} ion and a negative ` +
        `${negative} ion separated by ${distance} picometers.`
    );

}

// Update the lab

function updateIonicLab() {

    const positive = Number(ionicLabPositive.value);

    const negative = Number(ionicLabNegative.value);

    const distance = Number(ionicLabDistance.value);

    const force = calculateIonicForce(
        positive,
        negative,
        distance
    );

    document.getElementById("ionic-distance-value")
        .textContent = `${distance} pm`;

    document.getElementById("ionic-force-value")
        .textContent = `${force.toFixed(2)}×`;

    document.getElementById("ionic-force-calculation")
        .textContent =
        `(${positive} × ${negative}) × ` +
        `(280 / ${distance})² = ${force.toFixed(2)}`;

    const maximumForce = calculateIonicForce(
        3,
        3,
        Number(ionicLabDistance.min)
    );

    const barWidth = Math.min(
        100,
        force / maximumForce * 100
    );

    document.getElementById("ionic-lab-force-bar")
        .style.width = `${barWidth}%`;

    drawIonicLab(
        positive,
        negative,
        distance,
        force
    );

    const title = document.getElementById(
        "ionic-force-title"
    );

    const description = document.getElementById(
        "ionic-force-description"
    );

    const discovery = document.getElementById(
        "ionic-lab-discovery"
    );

    if (Math.abs(force - 1) < 0.005) {

        title.textContent = "Reference Attraction";

        description.textContent =
            "The attractive force is equal to the " +
            "reference force between two singly " +
            "charged ions separated by 280 pm.";

    } else if (force > 1) {

        title.textContent = "Stronger Attraction";

        description.textContent =
            `The attractive force is ${force.toFixed(2)} ` +
            `times the reference force.`;

    } else {

        title.textContent = "Weaker Attraction";

        description.textContent =
            `The attractive force is ` +
            `${(force * 100).toFixed(1)}% ` +
            `of the reference force.`;

    }

    if (positive === 1 && negative === 1) {

        if (distance < ionicReferenceDistance) {

            discovery.textContent =
                "The charges stayed the same, but " +
                "moving the ions closer increased " +
                "their attraction!";

        } else if (distance > ionicReferenceDistance) {

            discovery.textContent =
                "Moving the ions farther apart " +
                "makes their attraction weaker.";

        } else {

            discovery.textContent =
                "Try changing both charges to 2. " +
                "Can you predict what will happen " +
                "to the attractive force?";

        }

    } else if (distance === ionicReferenceDistance) {

        discovery.textContent =
            "The distance stayed the same. " +
            "Increasing the charge magnitudes " +
            "increased the attractive force!";

    } else {

        discovery.textContent =
            "Both charge and distance affect attraction. " +
            "Try changing only one factor at a time.";

    }

}

// Listen for changes

ionicLabPositive.addEventListener(
    "change",
    updateIonicLab
);

ionicLabNegative.addEventListener(
    "change",
    updateIonicLab
);

ionicLabDistance.addEventListener(
    "input",
    updateIonicLab
);

// Reset button

document.getElementById("reset-ionic-lab")
    .addEventListener("click", () => {

        ionicLabPositive.value = "1";

        ionicLabNegative.value = "1";

        ionicLabDistance.value = "280";

        updateIonicLab();

    });

// Load the lab

updateIonicLab();
