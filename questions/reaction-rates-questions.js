const questions = [

    {
        question: "Which quantity describes the rate of a chemical reaction?",

        hint: "Think about concentration and time.",

        answers: [
            "Total mass of the reactants",
            "Change in concentration per unit time",
            "Total number of products",
            "Temperature of the reaction"
        ],

        correct: 1,

        explanation:
            "Reaction rate measures the change in concentration per unit time."
    },

    {
        question: "The concentration of A decreases from 0.90 M to 0.30 M in 20.0 s. What is its average rate of disappearance?",

        hint: "Divide the decrease in concentration by time.",

        answers: [
            "0.030 M/s",
            "0.060 M/s",
            "0.045 M/s",
            "0.600 M/s"
        ],

        correct: 0,

        explanation:
            "Rate = −(0.30 − 0.90) ÷ 20.0 = 0.030 M/s."
    },

    {
        question: "How is the instantaneous rate determined from a concentration versus time graph?",

        hint: "Think about the slope at one specific point.",

        answers: [
            "By measuring the area under the curve",
            "By finding the highest concentration",
            "By calculating the slope of a tangent line and accounting for its sign",
            "By dividing the total time by concentration"
        ],

        correct: 2,

        explanation:
            "The slope of a tangent line gives the instantaneous concentration change. Use a negative sign for reactant disappearance."
    },

    {
        question: "For 3A → 2B, A disappears at 0.90 M/s. At what rate does B form?",

        hint: "Use the ratio of the coefficients.",

        answers: [
            "0.30 M/s",
            "0.90 M/s",
            "1.35 M/s",
            "0.60 M/s"
        ],

        correct: 3,

        explanation:
            "The formation rate of B is 0.90 × (2/3) = 0.60 M/s."
    },

    {
        question: "A reactant's concentration curve becomes less steep over time. What does this indicate?",

        hint: "A smaller slope magnitude means a smaller concentration change per second.",

        answers: [
            "The rate of disappearance decreases.",
            "The rate of disappearance increases.",
            "The concentration becomes constant immediately.",
            "The reaction reverses direction."
        ],

        correct: 0,

        explanation:
            "A smaller slope magnitude indicates a slower rate of disappearance."
    }

];