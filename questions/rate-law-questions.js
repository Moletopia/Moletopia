const questions = [

    {
        question: "The rate law for a reaction is Rate = k[A]²[B]. What is the overall reaction order?",

        hint: "Add the exponents in the rate law.",

        answers: [
            "First order",
            "Second order",
            "Third order",
            "Zero order"
        ],

        correct: 2,

        explanation:
            "The overall reaction order is the sum of the exponents: 2 + 1 = 3."
    },

    {
        question: "When the concentration of a reactant doubles, the reaction rate remains unchanged. What is the reaction order with respect to that reactant?",

        hint: "The concentration does not affect the rate.",

        answers: [
            "Zero order",
            "First order",
            "Second order",
            "Third order"
        ],

        correct: 0,

        explanation:
            "A zero-order reactant does not affect the reaction rate when its concentration changes."
    },

    {
        question: "The concentration of A increases from 0.20 M to 0.60 M. The reaction rate increases from 0.010 M/s to 0.090 M/s. What is the order with respect to A?",

        hint: "The concentration triples and the rate increases by a factor of nine.",

        answers: [
            "Zero order",
            "First order",
            "Third order",
            "Second order"
        ],

        correct: 3,

        explanation:
            "The concentration increases by a factor of three and the rate by a factor of nine. Since 3² = 9, the reaction is second order with respect to A."
    },

    {
        question: "What are the units of the rate constant for an overall second-order reaction?",

        hint: "Divide the units of rate by concentration squared.",

        answers: [
            "s⁻¹",
            "M⁻¹·s⁻¹",
            "M·s⁻¹",
            "M⁻²·s⁻¹"
        ],

        correct: 1,

        explanation:
            "For a second-order reaction, k has units of (M/s) ÷ M² = M⁻¹·s⁻¹."
    },

    {
        question: "A reaction follows Rate = k[A]. When [A] = 0.40 M, the rate is 0.080 M/s. What is the rate constant?",

        hint: "Rearrange the equation to k = Rate / [A].",

        answers: [
            "0.032 s⁻¹",
            "5.0 s⁻¹",
            "0.20 s⁻¹",
            "0.080 s⁻¹"
        ],

        correct: 2,

        explanation:
            "k = 0.080 ÷ 0.40 = 0.20 s⁻¹."
    }

];