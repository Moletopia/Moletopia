
const questions = [

    {
        question: "Equal masses of water and copper absorb the same amount of heat. Copper has a lower specific heat capacity than water. Which statement is correct?",

        hint: "A substance with a lower specific heat capacity needs less energy to change its temperature.",

        answers: [
            "Water experiences a greater temperature change.",
            "Both substances experience the same temperature change.",
            "Copper experiences a greater temperature change.",
            "Copper absorbs more energy than water."
        ],

        correct: 2,

        explanation: "Because q and m are equal, the substance with the smaller specific heat capacity has a greater temperature change. Copper has the lower specific heat capacity."
    },

    {
        question: "A 50.0 g sample of water is heated from 20.0°C to 40.0°C. The specific heat capacity of water is 4.184 J/(g·°C). How much heat is absorbed?",

        hint: "First calculate ΔT, then use q = mcΔT.",

        answers: [
            "+4.18 kJ",
            "+8.37 kJ",
            "−4.18 kJ",
            "+0.418 kJ"
        ],

        correct: 0,

        explanation: "ΔT = 40.0 − 20.0 = 20.0°C. Therefore, q = (50.0)(4.184)(20.0) = 4,184 J, or approximately +4.18 kJ."
    },

    {
        question: "A 200 g metal sample absorbs 1,540 J of heat and its temperature increases by 20°C. What is its specific heat capacity?",

        hint: "Rearrange q = mcΔT to solve for c.",

        answers: [
            "0.770 J/(g·°C)",
            "1.54 J/(g·°C)",
            "3.85 J/(g·°C)",
            "0.385 J/(g·°C)"
        ],

        correct: 3,

        explanation: "c = q/(mΔT) = 1,540/[(200)(20)] = 0.385 J/(g·°C)."
    },

    {
        question: "During a reaction in a coffee-cup calorimeter, the solution absorbs 3.50 kJ of heat. Assuming negligible heat loss and calorimeter heat capacity, what is the heat transferred by the reaction?",

        hint: "The heat of the reaction and the heat of the solution have opposite signs.",

        answers: [
            "+3.50 kJ",
            "−3.50 kJ",
            "0 kJ",
            "−7.00 kJ"
        ],

        correct: 1,

        explanation: "qreaction = −qsolution. The solution gains 3.50 kJ, so the reaction releases 3.50 kJ. The reaction is exothermic."
    },

    {
        question: "A 200 g sample of water at 70°C is mixed with a 100 g sample of water at 10°C in an insulated container. Assume constant specific heat capacity and no phase changes. What is the final equilibrium temperature?",

        hint: "The samples have the same specific heat capacity but different masses. Use conservation of energy rather than a simple average.",

        answers: [
            "40°C",
            "30°C",
            "50°C",
            "60°C"
        ],

        correct: 2,

        explanation: "Since both samples are water, their specific heat capacities cancel. Then 200(Tf − 70) + 100(Tf − 10) = 0. Solving gives 300Tf = 15,000, so Tf = 50°C."
    }

];
