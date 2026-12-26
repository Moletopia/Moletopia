const questions = [

    {
        question: "Which statement best describes a reaction mechanism?",

        hint: "Think about how an overall reaction occurs.",

        answers: [
            "A graph showing activation energy",
            "A sequence of elementary steps",
            "A measurement of reaction enthalpy",
            "A list of only the final products"
        ],

        correct: 1,

        explanation:
            "A reaction mechanism describes the sequence of elementary steps that produces the overall reaction."
    },

    {
        question: "A substance is produced in Step 1 and consumed in Step 2 of a reaction mechanism. What is this substance?",

        hint: "Produced first, then consumed.",

        answers: [
            "A catalyst",
            "A final product",
            "A transition state",
            "An intermediate"
        ],

        correct: 3,

        explanation:
            "An intermediate is produced in one elementary step and consumed in a later step."
    },

    {
        question: "Consider the mechanism: Step 1: A + X → Y. Step 2: Y → B + X. Which substance is the catalyst?",

        hint: "Identify the substance consumed and then produced again.",

        answers: [
            "X",
            "A",
            "Y",
            "B"
        ],

        correct: 0,

        explanation:
            "X is consumed in Step 1 and produced again in Step 2, making it the catalyst."
    },

    {
        question: "Consider the mechanism: Step 1: A + B → I. Step 2: I + C → D. What is the overall reaction?",

        hint: "Add the steps and cancel the intermediate.",

        answers: [
            "A + B → I",
            "I + C → D",
            "A + B + C → D",
            "A + B + I → D"
        ],

        correct: 2,

        explanation:
            "I is produced and then consumed. Canceling I gives A + B + C → D."
    },

    {
        question: "Which condition must a proposed reaction mechanism satisfy?",

        hint: "Both the overall equation and experimental rate law must be consistent with the mechanism.",

        answers: [
            "Every elementary step must be fast.",
            "It must produce the balanced overall equation and agree with the experimental rate law.",
            "It must contain at least one catalyst.",
            "The first elementary step must always be rate-determining."
        ],

        correct: 1,

        explanation:
            "A proposed mechanism must produce the correct overall reaction and predict a rate law consistent with experimental data."
    }

];