const questions = [

    {
        question: "What does the steady-state approximation assume about an intermediate?",

        hint: "Compare its production and consumption rates.",

        answers: [
            "Its concentration is always zero.",
            "It is never consumed.",
            "Its production and consumption rates are approximately equal.",
            "Its concentration continuously increases."
        ],

        correct: 2,

        explanation:
            "When production and consumption rates are approximately equal, the intermediate concentration remains nearly constant."
    },

    {
        question: "An intermediate is produced at 0.050 M/s and consumed at 0.050 M/s. What is its net rate of concentration change?",

        hint: "Subtract consumption from production.",

        answers: [
            "0 M/s",
            "0.10 M/s",
            "0.050 M/s",
            "−0.050 M/s"
        ],

        correct: 0,

        explanation:
            "The net change is 0.050 − 0.050 = 0 M/s."
    },

    {
        question: "Which statement correctly distinguishes steady state from equilibrium?",

        hint: "Consider whether the overall reaction can continue.",

        answers: [
            "Steady state and equilibrium are always identical.",
            "Equilibrium occurs only when all particles stop moving.",
            "An intermediate in steady state must have zero concentration.",
            "The overall reaction can continue while an intermediate remains at steady state."
        ],

        correct: 3,

        explanation:
            "An intermediate can be continuously produced and consumed while the overall reaction continues."
    },

    {
        question: "For the mechanism A ⇌ I → B, which expression describes the steady-state concentration of I?",

        hint: "Set k₁[A] approximately equal to k₋₁[I] + k₂[I].",

        answers: [
            "[I] ≈ k₁[A]/k₂",
            "[I] ≈ k₁[A]/(k₋₁ + k₂)",
            "[I] ≈ k₁k₂[A]",
            "[I] ≈ (k₋₁ + k₂)/k₁[A]"
        ],

        correct: 1,

        explanation:
            "Both the reverse first step and forward second step consume I. Solving the steady-state expression gives [I] ≈ k₁[A]/(k₋₁ + k₂)."
    },

    {
        question: "An intermediate is produced at a constant rate of 0.060 M/s and consumed through a first-order reaction with k = 3.0 s⁻¹. What is its steady-state concentration?",

        hint: "Set the production rate equal to k[I].",

        answers: [
            "0.18 M",
            "50 M",
            "0.020 M",
            "0.060 M"
        ],

        correct: 2,

        explanation:
            "At steady state, 0.060 = 3.0[I]. Therefore, [I] = 0.020 M."
    }

];