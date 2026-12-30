
const questions = [

    {
        question: "Which statement correctly describes the energy changes associated with breaking and forming chemical bonds?",

        hint: "Think about the energy required to separate two bonded atoms.",

        answers: [
            "Breaking bonds releases energy, and forming bonds absorbs energy.",
            "Breaking bonds absorbs energy, and forming bonds releases energy.",
            "Both breaking and forming bonds release energy.",
            "Both breaking and forming bonds absorb energy."
        ],

        correct: 1,

        explanation: "Energy must be supplied to overcome the attractions between bonded atoms. Forming a stable bond releases energy as the system moves to a lower-energy state."
    },

    {
        question: "Which of the following bonds generally has the shortest bond length and greatest bond enthalpy?",

        hint: "Compare the bond orders of bonds between the same types of atoms.",

        answers: [
            "C–C",
            "C=C",
            "All three bonds have the same strength.",
            "C≡C"
        ],

        correct: 3,

        explanation: "The carbon-carbon triple bond has the highest bond order. It is generally shorter and stronger than the corresponding double and single bonds."
    },

    {
        question: "The H–H bond enthalpy is 436 kJ/mol. How much energy is required to break 0.500 mol of H–H bonds?",

        hint: "Multiply the amount of bonds by the bond enthalpy.",

        answers: [
            "+218 kJ",
            "−218 kJ",
            "+872 kJ",
            "−872 kJ"
        ],

        correct: 0,

        explanation: "Energy = (0.500 mol)(436 kJ/mol) = 218 kJ. The sign is positive because breaking bonds requires energy."
    },

    {
        question: "For the reaction N₂(g) + 3H₂(g) → 2NH₃(g), how many moles of N–H bonds are present in the products for the reaction as written?",

        hint: "Each ammonia molecule contains three N–H bonds. Remember the coefficient.",

        answers: [
            "2 mol",
            "3 mol",
            "6 mol",
            "9 mol"
        ],

        correct: 2,

        explanation: "Each NH₃ molecule contains three N–H bonds. Two moles of NH₃ therefore contain six moles of N–H bonds."
    },

    {
        question: "A reaction requires 850 kJ to break its reactant bonds and releases 1100 kJ when its product bonds form. What is the reaction enthalpy?",

        hint: "Use bonds broken minus bonds formed.",

        answers: [
            "+250 kJ",
            "−250 kJ",
            "+1950 kJ",
            "−1950 kJ"
        ],

        correct: 1,

        explanation: "ΔH = 850 − 1100 = −250 kJ. More energy is released than absorbed, so the reaction is exothermic."
    },

    {
        question: "Use the following bond enthalpies to estimate ΔH for N₂(g) + 3H₂(g) → 2NH₃(g). N≡N = 945 kJ/mol, H–H = 436 kJ/mol, and N–H = 391 kJ/mol.",

        hint: "Count one N≡N bond and three H–H bonds in the reactants, and six N–H bonds in the products.",

        answers: [
            "+93 kJ",
            "+1080 kJ",
            "−1401 kJ",
            "−93 kJ"
        ],

        correct: 3,

        explanation: "Bonds broken = 945 + 3(436) = 2253 kJ. Bonds formed = 6(391) = 2346 kJ. Therefore, ΔH ≈ 2253 − 2346 = −93 kJ."
    },

    {
        question: "Why might a reaction enthalpy calculated using average bond enthalpies differ from an experimentally measured value?",

        hint: "Consider how the environment of a bond can affect its strength.",

        answers: [
            "The exact enthalpy of a bond can depend on the molecule it belongs to.",
            "Bond enthalpies are always negative.",
            "Bond enthalpies do not depend on bond strength.",
            "Forming bonds never changes the energy of a system."
        ],

        correct: 0,

        explanation: "Most tabulated bond enthalpies are averages. The exact bond enthalpy can vary between molecules. Physical states can also affect the measured reaction enthalpy."
    },

    {
        question: "A hypothetical reaction has ΔH = +150 kJ. Breaking its reactant bonds requires 950 kJ, and two moles of identical product bonds are formed. What is the estimated bond enthalpy of each product bond?",

        hint: "Set up the equation 150 = 950 − 2D, where D is the unknown bond enthalpy.",

        answers: [
            "550 kJ/mol",
            "800 kJ/mol",
            "400 kJ/mol",
            "1100 kJ/mol"
        ],

        correct: 2,

        explanation: "Using ΔH = bonds broken − bonds formed, 150 = 950 − 2D. Therefore, 2D = 800 and D = 400 kJ/mol."
    }

];
