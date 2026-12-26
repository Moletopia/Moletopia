
// MOLETOPIA ELEMENT DATABASE
// Ordered by atomic number

const elementRows = [
    ["H", "Hydrogen", "1.008"],
    ["He", "Helium", "4.0026"],
    ["Li", "Lithium", "6.94"],
    ["Be", "Beryllium", "9.0122"],
    ["B", "Boron", "10.81"],
    ["C", "Carbon", "12.011"],
    ["N", "Nitrogen", "14.007"],
    ["O", "Oxygen", "15.999"],
    ["F", "Fluorine", "18.998"],
    ["Ne", "Neon", "20.180"],
    ["Na", "Sodium", "22.990"],
    ["Mg", "Magnesium", "24.305"],
    ["Al", "Aluminum", "26.982"],
    ["Si", "Silicon", "28.085"],
    ["P", "Phosphorus", "30.974"],
    ["S", "Sulfur", "32.06"],
    ["Cl", "Chlorine", "35.45"],
    ["Ar", "Argon", "39.948"],
    ["K", "Potassium", "39.098"],
    ["Ca", "Calcium", "40.078"],
    ["Sc", "Scandium", "44.956"],
    ["Ti", "Titanium", "47.867"],
    ["V", "Vanadium", "50.942"],
    ["Cr", "Chromium", "51.996"],
    ["Mn", "Manganese", "54.938"],
    ["Fe", "Iron", "55.845"],
    ["Co", "Cobalt", "58.933"],
    ["Ni", "Nickel", "58.693"],
    ["Cu", "Copper", "63.546"],
    ["Zn", "Zinc", "65.38"],
    ["Ga", "Gallium", "69.723"],
    ["Ge", "Germanium", "72.630"],
    ["As", "Arsenic", "74.922"],
    ["Se", "Selenium", "78.971"],
    ["Br", "Bromine", "79.904"],
    ["Kr", "Krypton", "83.798"],
    ["Rb", "Rubidium", "85.468"],
    ["Sr", "Strontium", "87.62"],
    ["Y", "Yttrium", "88.906"],
    ["Zr", "Zirconium", "91.224"],
    ["Nb", "Niobium", "92.906"],
    ["Mo", "Molybdenum", "95.95"],
    ["Tc", "Technetium", "[97]"],
    ["Ru", "Ruthenium", "101.07"],
    ["Rh", "Rhodium", "102.91"],
    ["Pd", "Palladium", "106.42"],
    ["Ag", "Silver", "107.87"],
    ["Cd", "Cadmium", "112.41"],
    ["In", "Indium", "114.82"],
    ["Sn", "Tin", "118.71"],
    ["Sb", "Antimony", "121.76"],
    ["Te", "Tellurium", "127.60"],
    ["I", "Iodine", "126.90"],
    ["Xe", "Xenon", "131.29"],
    ["Cs", "Cesium", "132.91"],
    ["Ba", "Barium", "137.33"],
    ["La", "Lanthanum", "138.91"],
    ["Ce", "Cerium", "140.12"],
    ["Pr", "Praseodymium", "140.91"],
    ["Nd", "Neodymium", "144.24"],
    ["Pm", "Promethium", "[145]"],
    ["Sm", "Samarium", "150.36"],
    ["Eu", "Europium", "151.96"],
    ["Gd", "Gadolinium", "157.25"],
    ["Tb", "Terbium", "158.93"],
    ["Dy", "Dysprosium", "162.50"],
    ["Ho", "Holmium", "164.93"],
    ["Er", "Erbium", "167.26"],
    ["Tm", "Thulium", "168.93"],
    ["Yb", "Ytterbium", "173.05"],
    ["Lu", "Lutetium", "174.97"],
    ["Hf", "Hafnium", "178.49"],
    ["Ta", "Tantalum", "180.95"],
    ["W", "Tungsten", "183.84"],
    ["Re", "Rhenium", "186.21"],
    ["Os", "Osmium", "190.23"],
    ["Ir", "Iridium", "192.22"],
    ["Pt", "Platinum", "195.08"],
    ["Au", "Gold", "196.97"],
    ["Hg", "Mercury", "200.59"],
    ["Tl", "Thallium", "204.38"],
    ["Pb", "Lead", "207.2"],
    ["Bi", "Bismuth", "208.98"],
    ["Po", "Polonium", "[209]"],
    ["At", "Astatine", "[210]"],
    ["Rn", "Radon", "[222]"],
    ["Fr", "Francium", "[223]"],
    ["Ra", "Radium", "[226]"],
    ["Ac", "Actinium", "[227]"],
    ["Th", "Thorium", "232.04"],
    ["Pa", "Protactinium", "231.04"],
    ["U", "Uranium", "238.03"],
    ["Np", "Neptunium", "[237]"],
    ["Pu", "Plutonium", "[244]"],
    ["Am", "Americium", "[243]"],
    ["Cm", "Curium", "[247]"],
    ["Bk", "Berkelium", "[247]"],
    ["Cf", "Californium", "[251]"],
    ["Es", "Einsteinium", "[252]"],
    ["Fm", "Fermium", "[257]"],
    ["Md", "Mendelevium", "[258]"],
    ["No", "Nobelium", "[259]"],
    ["Lr", "Lawrencium", "[266]"],
    ["Rf", "Rutherfordium", "[267]"],
    ["Db", "Dubnium", "[268]"],
    ["Sg", "Seaborgium", "[269]"],
    ["Bh", "Bohrium", "[270]"],
    ["Hs", "Hassium", "[269]"],
    ["Mt", "Meitnerium", "[277]"],
    ["Ds", "Darmstadtium", "[281]"],
    ["Rg", "Roentgenium", "[282]"],
    ["Cn", "Copernicium", "[285]"],
    ["Nh", "Nihonium", "[286]"],
    ["Fl", "Flerovium", "[289]"],
    ["Mc", "Moscovium", "[290]"],
    ["Lv", "Livermorium", "[293]"],
    ["Ts", "Tennessine", "[294]"],
    ["Og", "Oganesson", "[294]"]
];


// ELEMENT FAMILIES

const elementFamilies = {
    "alkali-metal": {
        name: "Alkali metal",
        symbols: "Li Na K Rb Cs Fr"
    },

    "alkaline-earth-metal": {
        name: "Alkaline earth metal",
        symbols: "Be Mg Ca Sr Ba Ra"
    },

    "transition-metal": {
        name: "Transition metal",
        symbols: "Sc Ti V Cr Mn Fe Co Ni Cu Zn Y Zr Nb Mo Tc Ru Rh Pd Ag Cd Hf Ta W Re Os Ir Pt Au Hg Rf Db Sg Bh Hs"
    },

    "post-transition-metal": {
        name: "Post-transition metal",
        symbols: "Al Ga In Sn Tl Pb Bi Po"
    },

    "metalloid": {
        name: "Metalloid",
        symbols: "B Si Ge As Sb Te"
    },

    "nonmetal": {
        name: "Nonmetal",
        symbols: "H C N O P S Se"
    },

    "halogen": {
        name: "Halogen",
        symbols: "F Cl Br I At Ts"
    },

    "noble-gas": {
        name: "Noble gas",
        symbols: "He Ne Ar Kr Xe Rn Og"
    },

    "lanthanide": {
        name: "Lanthanide",
        symbols: "La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu"
    },

    "actinide": {
        name: "Actinide",
        symbols: "Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr"
    },

    "unknown": {
        name: "Uncertain chemical classification",
        symbols: "Mt Ds Rg Cn Nh Fl Mc Lv"
    }
};


// FIND AN ELEMENT'S FAMILY

function getElementFamily(symbol) {

    for (const [key, family] of Object.entries(elementFamilies)) {

        if (family.symbols.split(" ").includes(symbol)) {
            return key;
        }

    }

    return "unknown";
}


// BUILD THE ELEMENT DATABASE

const elements = elementRows.map((row, index) => {

    const atomicNumber = index + 1;
    const category = getElementFamily(row[0]);

    return {
        atomicNumber: atomicNumber,
        symbol: row[0],
        name: row[1],
        atomicMass: row[2],
        category: category,
        family: elementFamilies[category].name,
        protons: atomicNumber,
        electrons: atomicNumber
    };

});

// ELECTRON CONFIGURATIONS

const orbitalOrder = [
    ["1s", 2],
    ["2s", 2],
    ["2p", 6],
    ["3s", 2],
    ["3p", 6],
    ["4s", 2],
    ["3d", 10],
    ["4p", 6],
    ["5s", 2],
    ["4d", 10],
    ["5p", 6],
    ["6s", 2],
    ["4f", 14],
    ["5d", 10],
    ["6p", 6],
    ["7s", 2],
    ["5f", 14],
    ["6d", 10],
    ["7p", 6]
];


// CONFIGURATION EXCEPTIONS

const configurationExceptions = {
    Cr: { "4s": 1, "3d": 5 },
    Cu: { "4s": 1, "3d": 10 },
    Nb: { "5s": 1, "4d": 4 },
    Mo: { "5s": 1, "4d": 5 },
    Ru: { "5s": 1, "4d": 7 },
    Rh: { "5s": 1, "4d": 8 },
    Pd: { "5s": 0, "4d": 10 },
    Ag: { "5s": 1, "4d": 10 },
    La: { "4f": 0, "5d": 1 },
    Ce: { "4f": 1, "5d": 1 },
    Gd: { "4f": 7, "5d": 1 },
    Pt: { "6s": 1, "5d": 9 },
    Au: { "6s": 1, "5d": 10 },
    Ac: { "5f": 0, "6d": 1 },
    Th: { "5f": 0, "6d": 2 },
    Pa: { "5f": 2, "6d": 1 },
    U:  { "5f": 3, "6d": 1 },
    Np: { "5f": 4, "6d": 1 },
    Cm: { "5f": 7, "6d": 1 },
    Lr: { "6d": 0, "7p": 1 },
    Ds: { "7s": 1, "6d": 9 },
    Rg: { "7s": 1, "6d": 10 }
};


// GENERATE ELECTRON OCCUPANCIES

function getElectronOccupancy(element) {

    let remaining = element.atomicNumber;
    const occupancy = {};

    orbitalOrder.forEach(([orbital, capacity]) => {

        const count = Math.min(remaining, capacity);

        occupancy[orbital] = count;

        remaining -= count;

    });

    Object.assign(
        occupancy,
        configurationExceptions[element.symbol] || {}
    );

    return occupancy;

}


// CONVERT NUMBERS TO SUPERSCRIPTS

function toSuperscript(number) {

    const digits = "⁰¹²³⁴⁵⁶⁷⁸⁹";

    return String(number)
        .split("")
        .map(digit => digits[Number(digit)])
        .join("");

}


// FORMAT THE CONFIGURATION

function formatConfiguration(occupancy) {

    return Object.entries(occupancy)

        .filter(([orbital, count]) => count > 0)

        .sort(([a], [b]) => {

            const shellDifference =
                Number(a[0]) - Number(b[0]);

            if (shellDifference !== 0) {
                return shellDifference;
            }

            return "spdf".indexOf(a[1])
                - "spdf".indexOf(b[1]);

        })

        .map(([orbital, count]) =>
            orbital + toSuperscript(count)
        )

        .join(" ");

}


// FULL ELECTRON CONFIGURATION

function getFullConfiguration(element) {

    return formatConfiguration(
        getElectronOccupancy(element)
    );

}


// NOBLE GAS SHORTHAND

function getShorthandConfiguration(element) {

    const nobleGases = [2, 10, 18, 36, 54, 86];

    const coreNumber = nobleGases
        .filter(number => number < element.atomicNumber)
        .pop();

    if (!coreNumber) {
        return getFullConfiguration(element);
    }

    const core = elements[coreNumber - 1];

    const occupancy = getElectronOccupancy(element);

    const coreOccupancy = getElectronOccupancy(core);

    Object.keys(occupancy).forEach(orbital => {

        occupancy[orbital] -= coreOccupancy[orbital] || 0;

    });

    return `[${core.symbol}] ${formatConfiguration(occupancy)}`;

}
// ADD CONFIGURATIONS TO THE DATABASE

elements.forEach(element => {

    element.fullConfiguration =
        getFullConfiguration(element);

    element.shorthandConfiguration =
        getShorthandConfiguration(element);

    element.predictedConfiguration =
        element.atomicNumber >= 104;

});

