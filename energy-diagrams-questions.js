
const questions = [

    {
        question: "An energy diagram shows the products at a higher enthalpy than the reactants. Which statement is correct?",

        hint: "Compare the final energy level to the starting energy level.",

        answers: [
            "The reaction is exothermic and ΔH is negative.",
            "The activation energy must be zero.",
            "The reaction is endothermic and ΔH is positive.",
            "The reaction releases heat into the surroundings."
        ],

        correct: 2,

        explanation: "When products have higher enthalpy than reactants, ΔH is positive. The reaction is endothermic and absorbs heat."
    },

    {
        question: "The reactants have an enthalpy of 220 kJ, and the products have an enthalpy of 90 kJ. What is the enthalpy change?",

        hint: "Remember: ΔH = H(products) − H(reactants).",

        answers: [
            "−130 kJ",
            "+130 kJ",
            "−310 kJ",
            "+310 kJ"
        ],

        correct: 0,

        explanation: "ΔH = 90 − 220 = −130 kJ. The negative value indicates that the reaction is exothermic."
    },

    {
        question: "An energy diagram shows reactants at 80 kJ, a transition state at 200 kJ, and products at 140 kJ. What are the forward activation energy and enthalpy change?",

        hint: "Activation energy is measured from the reactants to the peak. ΔH is measured from the reactants to the products.",

        answers: [
            "Ea = 60 kJ; ΔH = +120 kJ",
            "Ea = 200 kJ; ΔH = +60 kJ",
            "Ea = 120 kJ; ΔH = −60 kJ",
            "Ea = 120 kJ; ΔH = +60 kJ"
        ],

        correct: 3,

        explanation: "Ea = 200 − 80 = 120 kJ. ΔH = 140 − 80 = +60 kJ. The reaction is endothermic."
    },

    {
        question: "A catalyst is added to a reaction. How does the energy diagram change?",

        hint: "Think about which part of the diagram represents the energy barrier.",

        answers: [
            "The products move to a lower enthalpy level.",
            "The reaction pathway has a lower activation energy, but ΔH remains unchanged.",
            "Both activation energy and ΔH decrease.",
            "The reactants move to a higher enthalpy level."
        ],

        correct: 1,

        explanation: "A catalyst provides an alternative pathway with a lower activation energy. It does not change the enthalpy of the reactants or products, so ΔH remains unchanged."
    },

    {
        question: "A forward reaction has an activation energy of 75 kJ and an enthalpy change of −40 kJ. What is the activation energy of the reverse reaction along the same pathway?",

        hint: "The products are 40 kJ below the reactants. How far must they climb to reach the same peak?",

        answers: [
            "35 kJ",
            "40 kJ",
            "115 kJ",
            "−75 kJ"
        ],

        correct: 2,

        explanation: "The reverse reaction starts 40 kJ below the original reactants. It must overcome an energy barrier of 75 + 40 = 115 kJ."
    }

];
