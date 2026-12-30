
const questions = [

    {
        question: "Which equation represents the standard formation reaction for one mole of carbon dioxide?",

        hint: "The reaction must begin with elements in their standard reference states and produce exactly one mole of CO₂.",

        answers: [

            "2CO(g) + O₂(g) → 2CO₂(g)",

            "C(s, graphite) + O₂(g) → CO₂(g)",

            "CO(g) + ½O₂(g) → CO₂(g)",

            "2C(s, graphite) + 2O₂(g) → 2CO₂(g)"

        ],

        correct: 1,

        explanation: "Carbon dioxide must form from carbon in its graphite reference state and gaseous oxygen. The coefficient of CO₂ must be exactly one."
    },

    {
        question: "Which substance has a standard enthalpy of formation of zero at 298.15 K?",

        hint: "Identify an element in its standard reference state.",

        answers: [

            "O₃(g)",

            "H(g)",

            "C(s, diamond)",

            "N₂(g)"

        ],

        correct: 3,

        explanation: "Nitrogen gas is nitrogen's standard reference state, so its standard formation enthalpy is zero by definition."
    },

    {
        question: "Why do H₂O(l) and H₂O(g) have different standard enthalpies of formation?",

        hint: "Think about the energy change associated with a phase change.",

        answers: [

            "The two physical states have different enthalpies.",

            "Gaseous water contains more hydrogen atoms.",

            "Liquid water has a different chemical formula.",

            "Formation enthalpy does not depend on physical state."

        ],

        correct: 0,

        explanation: "Liquid and gaseous water have the same chemical formula but different enthalpies. Vaporizing liquid water requires energy, so gaseous water has a higher enthalpy."
    },

    {
        question: "Calculate ΔH° for 2NO(g) + O₂(g) → 2NO₂(g). The formation enthalpies of NO(g), O₂(g), and NO₂(g) are +90.3, 0, and +33.2 kJ/mol, respectively.",

        hint: "Multiply each formation enthalpy by its coefficient, then subtract reactants from products.",

        answers: [

            "+114.2 kJ",

            "−57.1 kJ",

            "−114.2 kJ",

            "+247.0 kJ"

        ],

        correct: 2,

        explanation: "Products = 2(33.2) = 66.4 kJ. Reactants = 2(90.3) + 0 = 180.6 kJ. Therefore, ΔH° = 66.4 − 180.6 = −114.2 kJ."
    },

    {
        question: "For the reaction N₂(g) + 3H₂(g) → 2NH₃(g), ΔH° = −92.2 kJ. What is the standard enthalpy of formation of NH₃(g)?",

        hint: "The elements have formation enthalpies of zero. Remember that the reaction produces two moles of ammonia.",

        answers: [

            "−92.2 kJ/mol",

            "−46.1 kJ/mol",

            "+46.1 kJ/mol",

            "+92.2 kJ/mol"

        ],

        correct: 1,

        explanation: "Since nitrogen and hydrogen are in their standard reference states, their formation enthalpies are zero. The equation becomes −92.2 = 2ΔH°f(NH₃). Dividing by two gives −46.1 kJ/mol."
    }

];
