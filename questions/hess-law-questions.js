
const questions = [

    {
        question: "Why can Hess's Law be used to calculate the enthalpy change of a reaction through multiple steps?",

        hint: "Think about whether enthalpy depends on the path taken.",

        answers: [

            "Every reaction has the same activation energy.",

            "Enthalpy is a state function.",

            "All chemical reactions release energy.",

            "Enthalpy changes are always positive."

        ],

        correct: 1,

        explanation: "Enthalpy is a state function. Its change depends only on the initial and final states, not the reaction pathway."
    },

    {
        question: "A reaction has an enthalpy change of +65 kJ. What is the enthalpy change of the reverse reaction?",

        hint: "Reversing a reaction changes the sign of its enthalpy change.",

        answers: [

            "+130 kJ",

            "+65 kJ",

            "0 kJ",

            "−65 kJ"

        ],

        correct: 3,

        explanation: "The reverse reaction has the same magnitude of enthalpy change but the opposite sign. Therefore, ΔH = −65 kJ."
    },

    {
        question: "For the reaction 2A → 4B, ΔH = −240 kJ. What is ΔH for A → 2B?",

        hint: "Compare the coefficients of the two equations.",

        answers: [

            "−120 kJ",

            "+120 kJ",

            "−480 kJ",

            "−240 kJ"

        ],

        correct: 0,

        explanation: "The entire equation is divided by two. The enthalpy change must also be divided by two: −240 ÷ 2 = −120 kJ."
    },

    {
        question: "Given A → B with ΔH = +75 kJ and B → C with ΔH = −120 kJ, what is ΔH for A → C?",

        hint: "B cancels when the two equations are added together.",

        answers: [

            "+195 kJ",

            "−195 kJ",

            "−45 kJ",

            "+45 kJ"

        ],

        correct: 2,

        explanation: "Adding the two reactions cancels B and gives A → C. Add the enthalpy changes: +75 + (−120) = −45 kJ."
    },

    {
        question: "Given A → B with ΔH = −80 kJ and A → C with ΔH = −130 kJ, calculate ΔH for 2B → 2C.",

        hint: "Reverse the first reaction, combine it with the second, and then multiply the result by two.",

        answers: [

            "−420 kJ",

            "−100 kJ",

            "+100 kJ",

            "−50 kJ"

        ],

        correct: 1,

        explanation: "Reverse the first reaction to obtain B → A with ΔH = +80 kJ. Add A → C with ΔH = −130 kJ. This gives B → C with ΔH = −50 kJ. Multiply by two to obtain 2B → 2C with ΔH = −100 kJ."
    }

];
