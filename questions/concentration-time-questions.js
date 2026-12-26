const questions = [

    {
        question: "A plot of ln[A] versus time produces a straight line. What is the reaction order?",

        hint: "Remember which graph corresponds to each reaction order.",

        answers: [
            "Zero order",
            "First order",
            "Second order",
            "Third order"
        ],

        correct: 1,

        explanation:
            "A first-order reaction produces a linear graph when ln[A] is plotted against time."
    },

    {
        question: "Which graph produces a straight line for a second-order reaction involving one reactant?",

        hint: "Think about the reciprocal of concentration.",

        answers: [
            "[A] versus time",
            "ln[A] versus time",
            "Rate versus time",
            "1/[A] versus time"
        ],

        correct: 3,

        explanation:
            "A second-order reaction produces a linear graph of 1/[A] versus time with a slope of +k."
    },

    {
        question: "A graph of ln[A] versus time has a slope of −0.040 s⁻¹. What is the rate constant?",

        hint: "The slope of a first-order linear graph equals −k.",

        answers: [
            "0.040 s⁻¹",
            "−0.040 s⁻¹",
            "25 s⁻¹",
            "0.693 s⁻¹"
        ],

        correct: 0,

        explanation:
            "For a first-order reaction, slope = −k. Therefore, k = 0.040 s⁻¹."
    },

    {
        question: "A first-order reaction has a rate constant of 0.0693 s⁻¹. What is its half-life?",

        hint: "Use t½ = 0.693/k.",

        answers: [
            "0.100 s",
            "5.00 s",
            "10.0 s",
            "20.0 s"
        ],

        correct: 2,

        explanation:
            "Half-life = 0.693 ÷ 0.0693 = 10.0 s."
    },

    {
        question: "The initial concentration of a reactant in a first-order reaction is 0.80 M. What concentration remains after three half-lives?",

        hint: "Divide the concentration by two three times.",

        answers: [
            "0.40 M",
            "0.10 M",
            "0.20 M",
            "0.27 M"
        ],

        correct: 1,

        explanation:
            "After each half-life, the concentration halves: 0.80 → 0.40 → 0.20 → 0.10 M."
    }

];