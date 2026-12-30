
const questions = [

    {
        question: "A sample of pure ice at 0°C absorbs heat while melting at constant pressure. Which statement best describes what happens?",

        hint: "Think about the difference between kinetic energy and potential energy.",

        answers: [
            "The temperature increases while potential energy remains constant.",
            "Energy is used to overcome intermolecular attractions while temperature remains constant.",
            "The covalent bonds within water molecules break.",
            "The average kinetic energy increases continuously throughout melting."
        ],

        correct: 1,

        explanation: "During melting, energy is used to overcome intermolecular attractions. The temperature and average kinetic energy remain approximately constant while the potential energy increases."
    },

    {
        question: "Which of the following phase changes is exothermic?",

        hint: "An exothermic process releases heat to the surroundings.",

        answers: [
            "Melting",
            "Sublimation",
            "Vaporization",
            "Condensation"
        ],

        correct: 3,

        explanation: "Condensation occurs when gas becomes liquid. Stronger intermolecular attractions form, and energy is released to the surroundings."
    },

    {
        question: "How much heat is required to melt 18.0 g of ice at 0°C? The molar mass of water is 18.015 g/mol, and its enthalpy of fusion is 6.01 kJ/mol.",

        hint: "Convert grams into moles before using q = nΔH.",

        answers: [
            "+6.00 kJ",
            "+108 kJ",
            "−6.00 kJ",
            "+40.7 kJ"
        ],

        correct: 0,

        explanation: "n = 18.0/18.015 mol. Then q = (18.0/18.015)(6.01) = approximately +6.00 kJ. Melting absorbs heat."
    },

    {
        question: "Two substances of equal mass are heated without undergoing phase changes. On a graph of temperature versus energy added, substance X has a steeper slope than substance Y. Which statement is correct?",

        hint: "A steeper slope means a larger temperature change for the same amount of heat.",

        answers: [
            "Substance X has a greater specific heat capacity.",
            "Both substances have equal specific heat capacities.",
            "Substance X has a lower specific heat capacity.",
            "Substance X must have a greater enthalpy of vaporization."
        ],

        correct: 2,

        explanation: "The slope of a temperature versus energy graph is 1/(mc). Because the masses are equal, the steeper slope of X indicates a lower specific heat capacity."
    },

    {
        question: "A sample containing 2.00 mol of water vapor condenses at 100°C. The enthalpy of vaporization is +40.7 kJ/mol. What is the heat transferred by the sample?",

        hint: "Condensation is the reverse of vaporization.",

        answers: [
            "+81.4 kJ",
            "−81.4 kJ",
            "−20.4 kJ",
            "+20.4 kJ"
        ],

        correct: 1,

        explanation: "Condensation releases heat, so its enthalpy change is −40.7 kJ/mol. Therefore, q = (2.00)(−40.7) = −81.4 kJ."
    },

    {
        question: "A 36.0 g sample of ice at 0°C absorbs 3.00 kJ of heat. The enthalpy of fusion of water is 6.01 kJ/mol, and its molar mass is 18.015 g/mol. Approximately what percentage of the ice melts?",

        hint: "First calculate the energy required to melt the entire sample.",

        answers: [
            "100%",
            "75%",
            "50%",
            "25%"
        ],

        correct: 3,

        explanation: "Melting all the ice requires (36.0/18.015)(6.01) = approximately 12.01 kJ. The fraction melted is 3.00/12.01, or approximately 25%."
    },

    {
        question: "On a heating curve of pure water at 1 atm, the vaporization plateau is longer than the melting plateau when the horizontal axis represents energy added. What does this indicate?",

        hint: "The length of a plateau represents the energy transferred during that phase change.",

        answers: [
            "Vaporization requires more energy than melting for the same sample.",
            "Water vapor has a greater specific heat capacity than ice.",
            "The temperature increases more during vaporization.",
            "Melting is exothermic while vaporization is endothermic."
        ],

        correct: 0,

        explanation: "A longer plateau on an energy-scaled heating curve represents more energy transferred. Water has a greater molar enthalpy of vaporization than enthalpy of fusion."
    },

    {
        question: "Calculate the total heat required to convert 18.0 g of ice at −10.0°C into liquid water at 20.0°C. Use c(ice) = 2.09 J/(g·°C), c(water) = 4.184 J/(g·°C), ΔH(fusion) = 6.01 kJ/mol, and a molar mass of 18.015 g/mol.",

        hint: "There are three stages: heating ice, melting ice, and heating liquid water. Convert all heat values to kJ before adding.",

        answers: [
            "+6.00 kJ",
            "+1.88 kJ",
            "+7.89 kJ",
            "+42.6 kJ"
        ],

        correct: 2,

        explanation: "Heating ice: q1 = (18.0)(2.09)(10.0)/1000 = 0.3762 kJ. Melting: q2 = (18.0/18.015)(6.01) ≈ 6.005 kJ. Heating water: q3 = (18.0)(4.184)(20.0)/1000 = 1.50624 kJ. Adding the three values gives approximately +7.89 kJ."
    }

];
