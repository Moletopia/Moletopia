const questions = [

    {
        question: "According to the Beer-Lambert law, what happens to absorbance when the concentration of a solution doubles while path length and molar absorptivity remain constant?",

        hint: "Absorbance is directly proportional to concentration.",

        answers: [
            "Absorbance doubles",
            "Absorbance decreases by half",
            "Absorbance remains constant",
            "Absorbance increases by a factor of four"
        ],

        correct: 0,

        explanation: "According to A = εbc, doubling concentration doubles absorbance when the other variables remain constant."
    },

    {
        question: "A solution has a concentration of 0.020 M, a path length of 1.0 cm, and a molar absorptivity of 40. L·mol⁻¹·cm⁻¹. What is its absorbance?",

        hint: "Multiply molar absorptivity, path length, and concentration.",

        answers: [
            "0.20",
            "2.0",
            "0.80",
            "80"
        ],

        correct: 2,

        explanation: "A = (40.)(1.0)(0.020) = 0.80. Absorbance is unitless."
    },

    {
        question: "A solution has an absorbance of 0.600, a molar absorptivity of 200. L·mol⁻¹·cm⁻¹, and a path length of 1.00 cm. What is its concentration?",

        hint: "Rearrange the Beer-Lambert equation to solve for concentration.",

        answers: [
            "0.120 M",
            "0.00300 M",
            "3.00 M",
            "120 M"
        ],

        correct: 1,

        explanation: "c = A / (εb) = 0.600 ÷ (200. × 1.00) = 0.00300 M."
    },

    {
        question: "Which quantities are plotted on a typical Beer-Lambert calibration curve?",

        hint: "Concentration is the independent variable.",

        answers: [
            "Wavelength on the x-axis and frequency on the y-axis",
            "Absorbance on the x-axis and temperature on the y-axis",
            "Time on the x-axis and concentration on the y-axis",
            "Concentration on the x-axis and absorbance on the y-axis"
        ],

        correct: 3,

        explanation: "A Beer-Lambert calibration curve plots known concentrations on the x-axis and measured absorbances on the y-axis."
    },

    {
        question: "What happens to the absorbance of a solution when its path length increases, assuming all other variables remain constant?",

        hint: "Consider the relationship between A and b in the Beer-Lambert equation.",

        answers: [
            "Absorbance increases because light travels through more of the absorbing sample",
            "Absorbance decreases because concentration decreases",
            "Absorbance remains constant",
            "Molar absorptivity necessarily decreases"
        ],

        correct: 0,

        explanation: "Absorbance is directly proportional to path length. A longer path allows light to interact with more absorbing particles."
    }

];