
const questions = [

    {
        question: "The products of a reaction have lower enthalpy than the reactants. Which statement is correct for the reaction at constant pressure with only pressure-volume work?",

        hint: "Remember that ΔH equals the enthalpy of the products minus the enthalpy of the reactants.",

        answers: [
            "The reaction is endothermic and ΔH is positive.",
            "The reaction is exothermic and ΔH is negative.",
            "The reaction is exothermic and ΔH is positive.",
            "The reaction has no enthalpy change."
        ],

        correct: 1,

        explanation: "Because the products have lower enthalpy than the reactants, ΔH is negative. The reaction releases heat and is exothermic."
    },

    {
        question: "A thermochemical equation has ΔH = −125 kJ. What is the enthalpy change when every coefficient in the equation is multiplied by four?",

        hint: "Enthalpy is an extensive property, so it depends on the amount of substance reacting.",

        answers: [
            "−31.25 kJ",
            "+500 kJ",
            "−125 kJ",
            "−500 kJ"
        ],

        correct: 3,

        explanation: "Multiplying the balanced equation by four also multiplies its enthalpy change by four. Therefore, ΔH = 4(−125) = −500 kJ."
    },

    {
        question: "A reaction has ΔH = +240 kJ. What is the enthalpy change when the reaction is reversed and all coefficients are divided by two?",

        hint: "Apply both the reversal rule and the multiplication rule.",

        answers: [
            "−120 kJ",
            "+120 kJ",
            "−480 kJ",
            "+480 kJ"
        ],

        correct: 0,

        explanation: "Reversing the reaction changes ΔH to −240 kJ. Dividing all coefficients by two also divides ΔH by two, giving −120 kJ."
    },

    {
        question: "For the reaction N₂(g) + 3H₂(g) → 2NH₃(g), ΔH = −92.4 kJ. How much heat is transferred when 6.00 mol of H₂ reacts completely?",

        hint: "The given enthalpy change corresponds to 3 mol of hydrogen, not 1 mol.",

        answers: [
            "−554 kJ",
            "+184.8 kJ",
            "−184.8 kJ",
            "−46.2 kJ"
        ],

        correct: 2,

        explanation: "Use the enthalpy ratio of −92.4 kJ per 3 mol H₂. The heat transferred is (6.00/3)(−92.4) = −184.8 kJ, or approximately −185 kJ to three significant figures."
    },

    {
        question: "At the same temperature, forming liquid water releases more heat than forming the same amount of water vapor. Which explanation is correct?",

        hint: "Think about the energy needed to convert liquid water into water vapor.",

        answers: [
            "Water vapor has stronger covalent bonds than liquid water.",
            "Liquid water has lower enthalpy than water vapor.",
            "Liquid water contains fewer atoms than water vapor.",
            "The physical state does not affect reaction enthalpy."
        ],

        correct: 1,

        explanation: "Water vapor has higher enthalpy than liquid water at the same temperature. Forming liquid water therefore results in a more negative enthalpy change."
    },

    {
        question: "For the reaction 2Mg(s) + O₂(g) → 2MgO(s), ΔH = −1203.2 kJ. Calculate the heat transferred when 12.15 g of magnesium reacts completely. The molar mass of magnesium is 24.30 g/mol.",

        hint: "Convert grams to moles, then use the enthalpy ratio for 2 mol of magnesium.",

        answers: [
            "+300.8 kJ",
            "−601.6 kJ",
            "−1203.2 kJ",
            "−300.8 kJ"
        ],

        correct: 3,

        explanation: "The amount of magnesium is 12.15/24.30 = 0.5000 mol. Using the enthalpy ratio, q = (0.5000/2)(−1203.2) = −300.8 kJ. Heat is released."
    }

];
