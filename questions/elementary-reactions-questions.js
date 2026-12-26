const questions = [

    {
        question: "Which statement best describes an elementary reaction?",

        hint: "Consider the number of steps involved.",

        answers: [
            "A reaction that always occurs slowly",
            "A reaction that occurs in a single molecular step",
            "A reaction involving multiple intermediates",
            "A reaction that has no activation energy"
        ],

        correct: 1,

        explanation:
            "An elementary reaction occurs in a single step at the molecular level."
    },

    {
        question: "What is the molecularity of the elementary reaction A + B → C?",

        hint: "Count the reacting particles.",

        answers: [
            "Unimolecular",
            "Termolecular",
            "Bimolecular",
            "Zero order"
        ],

        correct: 2,

        explanation:
            "Two reactant particles are involved, making this a bimolecular reaction."
    },

    {
        question: "Which rate law corresponds to the elementary reaction 2A + B → Products?",

        hint: "For an elementary step, reactant coefficients become the exponents.",

        answers: [
            "Rate = k[A]²[B]",
            "Rate = k[A][B]",
            "Rate = k[A][B]²",
            "Rate = k[A]²[B]²"
        ],

        correct: 0,

        explanation:
            "The coefficient of A is two and the coefficient of B is one, giving Rate = k[A]²[B]."
    },

    {
        question: "Why are termolecular elementary reactions uncommon?",

        hint: "Think about the likelihood of three particles interacting at once.",

        answers: [
            "They always have zero activation energy.",
            "They cannot form products.",
            "They violate conservation of mass.",
            "Three particles are unlikely to interact simultaneously in the required arrangement."
        ],

        correct: 3,

        explanation:
            "Simultaneous interactions between three particles in the required arrangement are relatively unlikely."
    },

    {
        question: "The overall balanced equation for a reaction is 2A + B → Products. The reaction is not known to be elementary. What can be concluded about its rate law?",

        hint: "The balanced overall equation does not necessarily describe the reaction mechanism.",

        answers: [
            "It must be third order.",
            "The reaction orders must be determined experimentally.",
            "It must be second order.",
            "The rate constant must be zero."
        ],

        correct: 1,

        explanation:
            "The coefficients of an overall reaction cannot generally be used to determine its rate law."
    }

];