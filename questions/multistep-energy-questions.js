const questions = [

    {
        question:
            "A reaction energy profile contains three peaks. How many elementary steps are represented?",

        hint:
            "Each peak represents one transition state.",

        answers: [
            "One",
            "Two",
            "Three",
            "Four"
        ],

        correct: 2,

        explanation:
            "Each elementary step has a transition state, so three peaks represent three elementary steps."
    },

    {
        question:
            "What does a valley between two peaks represent?",

        hint:
            "Think about a substance produced and later consumed.",

        answers: [
            "A transition state",
            "A reaction intermediate",
            "The activation energy",
            "The final product"
        ],

        correct: 1,

        explanation:
            "An intermediate is produced in one elementary step and consumed in a later step."
    },

    {
        question:
            "An intermediate has an energy of 25 kJ/mol. The next transition state has an energy of 90 kJ/mol. What is the activation energy?",

        hint:
            "Subtract the starting energy of the step from the peak energy.",

        answers: [
            "25 kJ/mol",
            "90 kJ/mol",
            "115 kJ/mol",
            "65 kJ/mol"
        ],

        correct: 3,

        explanation:
            "The activation energy is 90 − 25 = 65 kJ/mol."
    },

    {
        question:
            "Step 1 has an activation energy of 50 kJ/mol. Step 2 has an activation energy of 80 kJ/mol. Assuming other kinetic factors are comparable, which step is expected to be slower?",

        hint:
            "Compare the energy barriers.",

        answers: [
            "Step 2",
            "Step 1",
            "Both have equal rates",
            "Neither step"
        ],

        correct: 0,

        explanation:
            "Step 2 has the larger activation energy and is expected to have a smaller rate constant under comparable conditions."
    },

    {
        question:
            "The reactants have an energy of 70 kJ/mol, and the products have an energy of 30 kJ/mol. What is the overall enthalpy change?",

        hint:
            "Overall ΔH equals products minus reactants.",

        answers: [
            "+40 kJ/mol",
            "−40 kJ/mol",
            "+100 kJ/mol",
            "−100 kJ/mol"
        ],

        correct: 1,

        explanation:
            "ΔH = 30 − 70 = −40 kJ/mol. The reaction is exothermic."
    }

];