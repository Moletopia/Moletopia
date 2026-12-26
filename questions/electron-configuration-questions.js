
const questions = [

    {
        question:
            "How many protons, neutrons, and electrons are present in a sulfur-32 ion, S²⁻?",

        hint:
            "Sulfur has an atomic number of 16. Remember what a negative charge means.",

        answers: [
            "16 protons, 16 neutrons, 14 electrons",
            "16 protons, 16 neutrons, 18 electrons",
            "18 protons, 14 neutrons, 16 electrons",
            "16 protons, 32 neutrons, 18 electrons"
        ],

        correct: 1,

        explanation:
            "Sulfur has 16 protons. Its neutron count is 32 − 16 = 16. The 2− charge means it gained two electrons, giving it 18 electrons."
    },

    {
        question:
            "Which orbital diagram correctly represents the three 2p electrons in a ground-state nitrogen atom?",

        hint:
            "Think about Hund's rule.",

        answers: [
            "[↑↓] [↑] [ ]",
            "[↑↑] [↑] [ ]",
            "[↑] [↑] [↑]",
            "[↑↓] [↑↓] [↑]"
        ],

        correct: 2,

        explanation:
            "According to Hund's rule, electrons occupy equal-energy orbitals individually with parallel spins before pairing."
    },

    {
        question:
            "Which is the correct ground-state electron configuration of a neutral chlorine atom?",

        hint:
            "Chlorine has 17 electrons. Add the superscripts to check your answer.",

        answers: [
            "[Ne] 3s² 3p⁵",
            "[Ne] 3s² 3p⁶",
            "[Ne] 3s¹ 3p⁶",
            "[Ar] 4s¹"
        ],

        correct: 0,

        explanation:
            "Neon represents 10 electrons. Adding two electrons in 3s and five in 3p gives chlorine's total of 17 electrons."
    },

    {
        question:
            "What is the ground-state electron configuration of Fe³⁺?",

        hint:
            "Neutral iron is [Ar] 3d⁶ 4s². Which electrons are removed first?",

        answers: [
            "[Ar] 3d³ 4s²",
            "[Ar] 3d⁶",
            "[Ar] 3d⁴ 4s¹",
            "[Ar] 3d⁵"
        ],

        correct: 3,

        explanation:
            "Iron loses its two 4s electrons first, followed by one 3d electron. The resulting configuration is [Ar] 3d⁵, containing 23 electrons."
    },

    {
        question:
            "Which statement correctly describes the ground-state electron configuration of chromium?",

        hint:
            "Chromium is an exception to the usual Aufbau filling sequence.",

        answers: [
            "It contains four 3d electrons and two 4s electrons.",
            "It contains five 3d electrons and one 4s electron.",
            "It contains six 3d electrons and no 4s electrons.",
            "It contains three 3d electrons and three 4s electrons."
        ],

        correct: 1,

        explanation:
            "Chromium's ground-state configuration is [Ar] 3d⁵ 4s¹, rather than the configuration predicted by the simple Aufbau sequence."
    }

];
