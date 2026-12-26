const questions = [

    {
        question: "For the mechanism Step 1: 2A → I (slow), Step 2: I + B → C (fast), what is the predicted overall rate law?",

        hint: "Use the reactant coefficients from the slow first step.",

        answers: [
            "Rate = k[A][B]",
            "Rate = k[A]²",
            "Rate = k[I][B]",
            "Rate = k[A]²[B]"
        ],

        correct: 1,

        explanation:
            "The first elementary step is rate-determining. Its rate law is Rate = k[A]²."
    },

    {
        question: "Consider the fast equilibrium A + B ⇌ I. Which expression correctly represents the intermediate concentration?",

        hint: "Write K = [I]/([A][B]) and rearrange.",

        answers: [
            "[I] = K/[A][B]",
            "[I] = [A][B]/K",
            "[I] = K[A]",
            "[I] = K[A][B]"
        ],

        correct: 3,

        explanation:
            "Since K = [I]/([A][B]), rearranging gives [I] = K[A][B]."
    },

    {
        question: "A mechanism consists of Step 1: 2A ⇌ I (fast equilibrium), Step 2: I + B → C (slow). What is the predicted overall rate law?",

        hint: "Substitute [I] = K[A]² into the slow step's rate law.",

        answers: [
            "Rate = k[A]²[B]",
            "Rate = k[A][B]",
            "Rate = k[I][B]",
            "Rate = k[B]²"
        ],

        correct: 0,

        explanation:
            "The slow step gives Rate = k₂[I][B]. Substituting [I] = K[A]² gives Rate = k[A]²[B]."
    },

    {
        question: "Why is an intermediate generally eliminated from the final predicted rate law?",

        hint: "The intermediate is produced and consumed during the mechanism.",

        answers: [
            "Intermediates never participate in reactions.",
            "Intermediate concentrations are always zero.",
            "The rate law should be expressed using species whose concentrations can be independently specified, rather than unstable intermediate concentrations.",
            "Intermediates always have zero reaction order."
        ],

        correct: 2,

        explanation:
            "The intermediate participates in the mechanism, but its concentration is generally expressed in terms of reactants when deriving the overall rate law."
    },

    {
        question: "An experimentally determined rate law is Rate = k[A]². A proposed mechanism predicts Rate = k[A][B]. What can be concluded?",

        hint: "The predicted and experimental rate laws must agree under the stated conditions.",

        answers: [
            "The mechanism must be correct.",
            "The mechanism is inconsistent with the experimental rate law under those conditions.",
            "The mechanism is correct because both rate laws are second order.",
            "The reaction must be zero order."
        ],

        correct: 1,

        explanation:
            "A proposed mechanism must predict a rate law consistent with experiments, including the order with respect to each individual reactant."
    }

];