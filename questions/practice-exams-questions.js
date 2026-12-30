const practiceExamBank = {

    1: {

        name: "Atomic Structure and Properties",

        questions: [

            {
                question: "A 5.40 g sample of aluminum has a molar mass of 27.0 g/mol. How many atoms are present?",

                options: [
                    "1.20 × 10²³",
                    "3.25 × 10²⁴",
                    "6.02 × 10²³",
                    "2.00 × 10⁻¹"
                ],

                correct: 0,

                explanation:
                    "5.40 ÷ 27.0 = 0.200 mol. Multiply by Avogadro's number to obtain 1.20 × 10²³ atoms."
            },

            {
                question: "An element has two isotopes. One has a mass of 10.0 amu and an abundance of 20%. The other has a mass of 11.0 amu and an abundance of 80%. What is its average atomic mass?",

                options: [
                    "10.2 amu",
                    "10.5 amu",
                    "10.8 amu",
                    "11.0 amu"
                ],

                correct: 2,

                explanation:
                    "(10.0 × 0.20) + (11.0 × 0.80) = 10.8 amu."
            },

            {
                question: "A compound contains 40.0% carbon, 6.7% hydrogen, and 53.3% oxygen by mass. Which empirical formula is consistent with the data?",

                options: [
                    "C2H2O",
                    "CH2O",
                    "CH3O",
                    "C2H4O"
                ],

                correct: 1,

                explanation:
                    "Assuming a 100 g sample, convert each mass to moles and divide by the smallest amount. The ratio is approximately 1:2:1."
            },

            {
                question: "A compound has the empirical formula CH2O and a molar mass of 180 g/mol. What is its molecular formula?",

                options: [
                    "CH2O",
                    "C2H4O2",
                    "C3H6O3",
                    "C6H12O6"
                ],

                correct: 3,

                explanation:
                    "The empirical formula mass is approximately 30 g/mol. Divide 180 by 30 to obtain a multiplier of 6."
            },

            {
                question: "A mixture contains 5.00 g of NaCl and 15.00 g of sand. What is the percent by mass of NaCl?",

                options: [
                    "25.0%",
                    "33.3%",
                    "50.0%",
                    "75.0%"
                ],

                correct: 0,

                explanation:
                    "Percent by mass = (5.00 ÷ 20.00) × 100 = 25.0%."
            },

            {
                question: "Which electron configuration represents a neutral sulfur atom?",

                options: [
                    "[Ne] 3s² 3p²",
                    "[Ar] 4s²",
                    "[Ne] 3s² 3p⁴",
                    "[Ne] 3s² 3p⁶"
                ],

                correct: 2,

                explanation:
                    "Sulfur has 16 electrons, giving it the configuration [Ne] 3s² 3p⁴."
            },

            {
                question: "A photoelectron spectrum contains five peaks. From highest to lowest binding energy, their relative intensities are 2, 2, 6, 2, and 1. Which element is represented?",

                options: [
                    "Sodium",
                    "Magnesium",
                    "Silicon",
                    "Aluminum"
                ],

                correct: 3,

                explanation:
                    "The configuration is 1s² 2s² 2p⁶ 3s² 3p¹. The atom has 13 electrons, identifying it as aluminum."
            },

            {
                question: "Why is magnesium's atomic radius smaller than sodium's?",

                options: [
                    "Magnesium has fewer protons.",
                    "Magnesium has a greater effective nuclear charge.",
                    "Magnesium has fewer occupied energy levels.",
                    "Magnesium has more electron shielding from inner shells."
                ],

                correct: 1,

                explanation:
                    "Both elements have valence electrons in the third energy level. Magnesium's greater nuclear charge attracts its electrons more strongly."
            },

            {
                question: "Which atom has the greatest first ionization energy?",

                options: [
                    "F",
                    "Cl",
                    "Br",
                    "I"
                ],

                correct: 0,

                explanation:
                    "Fluorine has fewer occupied energy levels than the other halogens, so its valence electrons are held more strongly."
            },

            {
                question: "Which ion has the electron configuration [Ne]?",

                options: [
                    "K⁺",
                    "Cl⁻",
                    "Mg²⁺",
                    "Ca²⁺"
                ],

                correct: 2,

                explanation:
                    "Magnesium has 12 electrons. Losing two electrons leaves 10, the same as neon."
            },

            {
                question: "Why is the first ionization energy of aluminum lower than that of magnesium?",

                options: [
                    "Aluminum has fewer protons.",
                    "Aluminum loses an electron from a higher-energy 3p orbital.",
                    "Magnesium has an additional occupied energy level.",
                    "Aluminum has fewer electrons."
                ],

                correct: 1,

                explanation:
                    "Aluminum's first removed electron occupies a 3p orbital, which is higher in energy than magnesium's 3s orbital."
            },

            {
                question: "The formula of an ionic compound is X2O3. What is the charge of each X ion if oxygen has a charge of −2?",

                options: [
                    "+1",
                    "+2",
                    "+4",
                    "+3"
                ],

                correct: 3,

                explanation:
                    "Three oxide ions contribute a total charge of −6. Two X ions must contribute +6, so each X ion has a charge of +3."
            }

        ],

        frqs: [

            {
                title: "Composition of a Compound",

                prompt:
                    "A compound contains 3.00 g of carbon, 0.500 g of hydrogen, and 4.00 g of oxygen. Its molar mass is approximately 180 g/mol.\n\n(a) Calculate the moles of each element.\n(b) Determine the empirical formula.\n(c) Calculate the empirical formula mass.\n(d) Determine the molecular formula.",

                rubric: [
                    "1 point: Calculates approximately 0.250 mol C, 0.496 mol H, and 0.250 mol O.",
                    "1 point: Determines the empirical formula CH2O.",
                    "1 point: Calculates the empirical formula mass as approximately 30.0 g/mol.",
                    "1 point: Determines the molecular formula C6H12O6 using a multiplier of 6."
                ]
            },

            {
                title: "Atomic Structure and Periodic Trends",

                prompt:
                    "Two elements, sodium and magnesium, are in Period 3.\n\n(a) Write the electron configuration of neutral magnesium.\n(b) Identify which atom has the smaller atomic radius.\n(c) Explain the difference using nuclear charge and shielding.\n(d) Write the electron configuration of Mg²⁺.",

                rubric: [
                    "1 point: Writes [Ne] 3s² or the correct full magnesium configuration.",
                    "1 point: Identifies magnesium as the smaller atom.",
                    "1 point: Explains that magnesium has a greater effective nuclear charge with similar core-electron shielding.",
                    "1 point: Writes [Ne] or 1s² 2s² 2p⁶ for Mg²⁺."
                ]
            }

        ]

    },


    2: {

        name: "Molecular and Ionic Compound Structure and Properties",

        questions: [

            {
                question: "Which bond is expected to have the greatest polarity?",

                options: [
                    "C–C",
                    "H–H",
                    "H–F",
                    "Cl–Cl"
                ],

                correct: 2,

                explanation:
                    "H–F has the greatest electronegativity difference among these bonds."
            },

            {
                question: "Two potential energy curves have minimum energies of −250 kJ/mol and −600 kJ/mol. Which represents the stronger bond, assuming separated atoms have zero energy?",

                options: [
                    "The bond at −600 kJ/mol",
                    "The bond at −250 kJ/mol",
                    "Both have the same strength",
                    "Neither can be compared"
                ],

                correct: 0,

                explanation:
                    "The deeper potential energy minimum requires more energy to separate the bonded atoms."
            },

            {
                question: "A potential energy curve reaches its minimum at 120 pm and −400 kJ/mol. What are the equilibrium bond length and the approximate energy required to break the bond?",

                options: [
                    "400 pm and 120 kJ/mol",
                    "120 pm and −400 kJ/mol",
                    "120 pm and 0 kJ/mol",
                    "120 pm and +400 kJ/mol"
                ],

                correct: 3,

                explanation:
                    "The minimum occurs at a distance of 120 pm. Breaking the bond requires approximately 400 kJ/mol of energy."
            },

            {
                question: "Which compound is expected to have the greater lattice energy magnitude, NaCl or MgO?",

                options: [
                    "NaCl, because its ions have smaller charges",
                    "MgO, because its ions have larger charge magnitudes and shorter separation",
                    "NaCl, because sodium has fewer protons",
                    "Both have identical lattice energies"
                ],

                correct: 1,

                explanation:
                    "MgO contains Mg²⁺ and O²⁻ ions, and its ions have a shorter separation, producing stronger electrostatic attractions."
            },

            {
                question: "Which ionic solid is expected to have the greater lattice energy magnitude, LiF or LiI?",

                options: [
                    "LiF, because F⁻ is smaller than I⁻",
                    "LiI, because I⁻ has more electrons",
                    "LiI, because I⁻ has a larger radius",
                    "Both must have identical lattice energies"
                ],

                correct: 0,

                explanation:
                    "The ion charges are the same, but the smaller fluoride ion allows a shorter separation and stronger attraction."
            },

            {
                question: "Why does solid copper conduct electricity?",

                options: [
                    "Copper nuclei move freely through the metal.",
                    "Copper contains mobile chloride ions.",
                    "Copper contains delocalized electrons.",
                    "Copper must melt before it conducts electricity."
                ],

                correct: 2,

                explanation:
                    "Delocalized valence electrons can move throughout the metallic structure and carry electric charge."
            },

            {
                question: "In an alloy, small carbon atoms occupy spaces between iron atoms. Which statement best explains this structure?",

                options: [
                    "The carbon atoms replace every iron atom.",
                    "The alloy is interstitial.",
                    "The alloy is substitutional.",
                    "The material is a pure metal."
                ],

                correct: 1,

                explanation:
                    "An interstitial alloy contains smaller atoms in gaps between larger metal atoms."
            },

            {
                question: "How many total valence electrons must be included in the Lewis structure of NO3⁻?",

                options: [
                    "18",
                    "23",
                    "25",
                    "24"
                ],

                correct: 3,

                explanation:
                    "Nitrogen contributes 5 electrons, three oxygen atoms contribute 18, and the negative charge adds one. The total is 24."
            },

            {
                question: "An oxygen atom has two lone pairs and one double bond. What is its formal charge?",

                options: [
                    "0",
                    "+1",
                    "−1",
                    "−2"
                ],

                correct: 0,

                explanation:
                    "Formal charge = 6 − 4 − 2 = 0."
            },

            {
                question: "Why are the three nitrogen-to-oxygen bonds in the nitrate ion equivalent?",

                options: [
                    "Nitrate has no valence electrons.",
                    "The atoms constantly exchange positions.",
                    "The actual structure is a resonance hybrid.",
                    "All nitrogen-to-oxygen bonds are always single bonds."
                ],

                correct: 2,

                explanation:
                    "The electron density is delocalized across the resonance hybrid, making the three bonds equivalent."
            },

            {
                question: "A central atom has four electron domains, one of which is a lone pair. What are its molecular geometry and hybridization?",

                options: [
                    "Trigonal planar and sp²",
                    "Trigonal pyramidal and sp³",
                    "Bent and sp",
                    "Linear and sp"
                ],

                correct: 1,

                explanation:
                    "Four electron domains give sp³ hybridization. Three bonds and one lone pair produce a trigonal pyramidal shape."
            },

            {
                question: "The Lewis structure of carbon dioxide is O=C=O. How many sigma and pi bonds does the entire molecule contain?",

                options: [
                    "4 sigma and 0 pi",
                    "1 sigma and 3 pi",
                    "2 sigma and 1 pi",
                    "2 sigma and 2 pi"
                ],

                correct: 3,

                explanation:
                    "Each double bond contains one sigma and one pi bond. Two double bonds give two sigma and two pi bonds."
            }

        ],

        frqs: [

            {
                title: "Lewis Structures and Molecular Geometry",

                prompt:
                    "A molecule of ammonia has the formula NH3.\n\n(a) Determine the total number of valence electrons.\n(b) Describe or draw its completed Lewis structure.\n(c) Identify the molecular geometry and hybridization of nitrogen.\n(d) Explain why the H–N–H bond angle is smaller than 109.5°.",

                rubric: [
                    "1 point: Identifies 8 total valence electrons.",
                    "1 point: Describes or draws three N–H single bonds and one lone pair on nitrogen.",
                    "1 point: Identifies trigonal pyramidal geometry and sp³ hybridization.",
                    "1 point: Explains that lone-pair repulsion compresses the bond angles."
                ]
            },

            {
                title: "Bond Energy and Ionic Solids",

                prompt:
                    "The following bond data are provided:\n\nBond A: 150 pm, 350 kJ/mol\nBond B: 120 pm, 800 kJ/mol\n\n(a) Identify which bond corresponds to a deeper potential energy minimum.\n(b) Calculate the approximate energy required to break 2.00 mol of Bond B.\n(c) Predict which ionic compound has the greater lattice energy magnitude: NaCl or MgO.\n(d) Justify your prediction using Coulombic attraction.",

                rubric: [
                    "1 point: Identifies Bond B as having the deeper potential energy minimum.",
                    "1 point: Calculates 2.00 × 800 = 1600 kJ.",
                    "1 point: Predicts MgO.",
                    "1 point: Explains that MgO has larger ion charge magnitudes and shorter ion separation, producing stronger attraction."
                ]
            }

        ]

    }

};
practiceExamBank[3] = {

    name: "Intermolecular Forces and Properties",

    questions: [

        {
            question: "Methanol (CH₃OH) and methane (CH₄) have different boiling points. Which statement best explains why methanol has a higher boiling point?",

            options: [
                "Methanol has weaker covalent bonds.",
                "Methanol forms hydrogen bonds between molecules.",
                "Methane forms ionic bonds.",
                "Methane has stronger intermolecular attractions."
            ],

            correct: 1,

            explanation:
                "Methanol forms hydrogen bonds, while methane experiences primarily London dispersion forces."
        },

        {
            question: "Solid NaCl does not conduct electricity, but molten NaCl does. Which statement best explains this observation?",

            options: [
                "Melting produces free electrons.",
                "Melting changes sodium ions into neutral atoms.",
                "The ions become mobile when NaCl melts.",
                "The ionic compound becomes molecular."
            ],

            correct: 2,

            explanation:
                "In solid NaCl, ions occupy fixed positions in a lattice. When molten, the ions become mobile and can carry electrical charge."
        },

        {
            question: "Which statement correctly compares the particles of a liquid with those of its gaseous phase?",

            options: [
                "Gas particles are generally farther apart than liquid particles.",
                "Gas particles have greater molar masses.",
                "Liquid particles do not experience intermolecular attractions.",
                "Gas particles are physically larger than liquid particles."
            ],

            correct: 0,

            explanation:
                "Gas particles are much farther apart than liquid particles. The individual particles do not change size or mass during a phase change."
        },

        {
            question: "A 0.500 mol sample of an ideal gas occupies a 12.0 L container at 300. K. What is the pressure of the gas? Use R = 0.08206 L·atm/(mol·K).",

            options: [
                "0.487 atm",
                "2.05 atm",
                "12.3 atm",
                "1.03 atm"
            ],

            correct: 3,

            explanation:
                "P = nRT/V = (0.500)(0.08206)(300.) ÷ 12.0 = 1.03 atm."
        },

        {
            question: "Samples of helium and oxygen gas are maintained at the same temperature. Which statement correctly compares their particles?",

            options: [
                "Helium has a greater average translational kinetic energy.",
                "Both gases have the same average particle speed.",
                "Helium particles have a greater average speed.",
                "Oxygen particles have a greater average speed."
            ],

            correct: 2,

            explanation:
                "Both gases have the same average translational kinetic energy at the same temperature. Helium has a lower molar mass, so its particles move faster on average."
        },

        {
            question: "The measured pressure of a real gas is lower than the pressure predicted by the ideal gas law. Which explanation is most consistent with this observation?",

            options: [
                "Intermolecular attractions reduce the force exerted on the container walls.",
                "Gas particles have no volume.",
                "Gas particles have no kinetic energy.",
                "The particles have greater masses than predicted."
            ],

            correct: 0,

            explanation:
                "Attractive forces between particles can reduce the force exerted on the container walls, producing a lower measured pressure."
        },

        {
            question: "A 25.0 mL sample of a 0.800 M NaCl solution is diluted to a final volume of 100.0 mL. What is the final concentration?",

            options: [
                "0.0500 M",
                "0.200 M",
                "0.400 M",
                "3.20 M"
            ],

            correct: 1,

            explanation:
                "M₂ = M₁V₁/V₂ = (0.800)(25.0) ÷ 100.0 = 0.200 M."
        },

        {
            question: "A particle diagram represents the complete dissociation of four formula units of AlCl₃ in water. How many dissolved ions should be represented?",

            options: [
                "4",
                "8",
                "12",
                "16"
            ],

            correct: 3,

            explanation:
                "Each formula unit produces one Al³⁺ ion and three Cl⁻ ions. Four formula units produce sixteen ions."
        },

        {
            question: "During paper chromatography, substance X travels 2.4 cm, substance Y travels 6.0 cm, and the solvent front travels 8.0 cm. Which statement is correct?",

            options: [
                "Substance X has a higher retention factor than substance Y.",
                "Substance Y has a retention factor of 1.33.",
                "Substance X is retained more strongly relative to the mobile phase.",
                "Both substances experience identical relative attractions to the two phases."
            ],

            correct: 2,

            explanation:
                "Substance X has an Rf of 0.30, while Y has an Rf of 0.75. The lower Rf indicates stronger retention of X relative to the mobile phase."
        },

        {
            question: "Which molecular property best explains why ethanol (C₂H₅OH) is more soluble in water than ethane (C₂H₆)?",

            options: [
                "Ethanol can form hydrogen bonds with water.",
                "Ethanol is an ionic compound.",
                "Ethane dissociates into ions in water.",
                "Ethane has a larger number of hydrogen atoms."
            ],

            correct: 0,

            explanation:
                "The hydroxyl group in ethanol forms favorable hydrogen bonds with water. Ethane is nonpolar."
        },

        {
            question: "A molecule absorbs infrared radiation. Which type of energy transition is most likely associated with this absorption?",

            options: [
                "Nuclear transitions",
                "Molecular vibrational transitions",
                "Electron ejection from a metal",
                "Changes in the number of protons"
            ],

            correct: 1,

            explanation:
                "Infrared radiation is commonly associated with transitions between molecular vibrational energy levels."
        },

        {
            question: "Light with a frequency above the threshold frequency strikes a metal. Which change increases the maximum kinetic energy of the emitted electrons?",

            options: [
                "Increasing intensity while keeping frequency constant",
                "Increasing the wavelength",
                "Decreasing the frequency",
                "Increasing the frequency"
            ],

            correct: 3,

            explanation:
                "KEmax = hν − φ. Increasing frequency increases photon energy and therefore the maximum kinetic energy of ejected electrons."
        }

    ],

    frqs: [

        {
            title: "Gas Properties and Intermolecular Forces",

            prompt:
                "A rigid 2.00 L container holds 0.100 mol of a gas at 300. K. Assume ideal behavior unless otherwise stated.\n\n(a) Calculate the pressure in the container using R = 0.08206 L·atm/(mol·K).\n\n(b) The temperature increases to 600. K. Calculate the new pressure.\n\n(c) Explain the change in pressure using the kinetic molecular theory.\n\n(d) At low temperatures, the measured pressure of a real gas may be lower than predicted by the ideal gas law. Explain this deviation.",

            rubric: [

                "1 point: Correctly calculates the initial pressure as 1.23 atm using PV = nRT.",

                "1 point: Calculates the new pressure as 2.46 atm.",

                "1 point: Explains that increasing temperature increases average kinetic energy, producing more frequent and/or stronger collisions with the container walls.",

                "1 point: Explains that intermolecular attractions can reduce the force exerted by gas particles on the container walls, lowering measured pressure."

            ]
        },

        {
            title: "Solutions and Beer-Lambert Law",

            prompt:
                "A student collects the following absorbance data for a colored solute using a 1.00 cm cuvette at a fixed wavelength.\n\nConcentration (M) | Absorbance\n0.002 | 0.20\n0.004 | 0.40\n0.006 | 0.60\n0.008 | 0.80\n0.010 | 1.00\n\n(a) Describe the relationship between concentration and absorbance.\n\n(b) Determine the slope of the calibration curve and give its units.\n\n(c) An unknown solution has an absorbance of 0.70. Determine its concentration.\n\n(d) A sample of the unknown solution is diluted to twice its original volume. Predict its new absorbance and explain your reasoning.",

            rubric: [

                "1 point: States that absorbance is directly proportional to concentration under the given conditions.",

                "1 point: Calculates the slope as 100 L/mol using the change in absorbance divided by the change in concentration.",

                "1 point: Calculates the unknown concentration as 0.007 M using the calibration relationship.",

                "1 point: Predicts an absorbance of 0.35 and explains that doubling the volume halves the concentration while the amount of solute remains constant."

            ]
        }

    ]

    
};
practiceExamBank[4] = {

    name: "Chemical Reactions",

    questions: [

        {
            question: "Which coefficients correctly balance P₄ + O₂ → P₄O₁₀?",

            options: [
                "1, 2, 1",
                "1, 5, 1",
                "2, 5, 2",
                "1, 10, 1"
            ],

            correct: 1,

            explanation:
                "Five O₂ molecules provide the ten oxygen atoms needed to form P₄O₁₀."
        },

        {
            question: "Aqueous Sr(NO₃)₂ and K₂SO₄ react to form solid SrSO₄. Which is the net ionic equation?",

            options: [
                "K⁺ + NO₃⁻ → KNO₃",
                "Sr²⁺ + 2NO₃⁻ → Sr(NO₃)₂",
                "Sr²⁺(aq) + SO₄²⁻(aq) → SrSO₄(s)",
                "2K⁺ + SO₄²⁻ → K₂SO₄"
            ],

            correct: 2,

            explanation:
                "Strontium and sulfate ions form an insoluble precipitate. Potassium and nitrate ions are spectator ions."
        },

        {
            question: "Which observation provides the strongest evidence that a chemical reaction occurred?",

            options: [
                "A new substance with a different chemical composition forms.",
                "A solid changes shape.",
                "A liquid evaporates.",
                "A substance changes state."
            ],

            correct: 0,

            explanation:
                "A chemical reaction changes the chemical identity of a substance."
        },

        {
            question: "A particle diagram contains four A₂ molecules and three B₂ molecules. According to 2A₂ + B₂ → 2A₂B, what remains after the reaction is complete?",

            options: [
                "Three A₂B molecules",
                "Four A₂B molecules and one A₂ molecule",
                "Six A₂B molecules",
                "Four A₂B molecules and one B₂ molecule"
            ],

            correct: 3,

            explanation:
                "Four A₂ molecules react with two B₂ molecules, producing four A₂B molecules and leaving one B₂ molecule unreacted."
        },

        {
            question: "Which process represents a physical change?",

            options: [
                "Silver tarnishing",
                "Dry ice sublimating",
                "Copper forming copper oxide",
                "An acid reacting with a base"
            ],

            correct: 1,

            explanation:
                "During sublimation, CO₂ changes from a solid to a gas without changing its chemical identity."
        },

        {
            question: "According to MgCO₃ → MgO + CO₂, what mass of CO₂ forms from 8.43 g of MgCO₃? The molar masses of MgCO₃ and CO₂ are 84.3 g/mol and 44.0 g/mol, respectively.",

            options: [
                "8.43 g",
                "2.20 g",
                "4.40 g",
                "44.0 g"
            ],

            correct: 2,

            explanation:
                "8.43 ÷ 84.3 = 0.100 mol. The mole ratio is 1:1, so 0.100 × 44.0 = 4.40 g."
        },

        {
            question: "For the reaction 2A + B → A₂B, a mixture contains 5.0 mol of A and 2.0 mol of B. Which statement is correct?",

            options: [
                "B is limiting, and 1.0 mol of A remains.",
                "A is limiting, and 1.0 mol of B remains.",
                "Both reactants are completely consumed.",
                "5.0 mol of product forms."
            ],

            correct: 0,

            explanation:
                "Two moles of B require four moles of A. B is the limiting reactant, leaving one mole of A."
        },

        {
            question: "A reaction has a theoretical yield of 16.0 g and an actual yield of 13.6 g. What is the percent yield?",

            options: [
                "117.6%",
                "15.0%",
                "88.2%",
                "85.0%"
            ],

            correct: 3,

            explanation:
                "Percent yield = (actual yield ÷ theoretical yield) × 100 = 85.0%."
        },

        {
            question: "At the equivalence point, 25.0 mL of a monoprotic acid has reacted with 18.0 mL of 0.150 M NaOH. What is the acid concentration?",

            options: [
                "0.150 M",
                "0.108 M",
                "0.208 M",
                "0.270 M"
            ],

            correct: 1,

            explanation:
                "The acid and base react in a 1:1 mole ratio. The concentration is (0.150 × 18.0) ÷ 25.0 = 0.108 M."
        },

        {
            question: "In HPO₄²⁻ + H₂O ⇌ H₂PO₄⁻ + OH⁻, which species acts as the Brønsted–Lowry base in the forward reaction?",

            options: [
                "H₂O",
                "H₂PO₄⁻",
                "HPO₄²⁻",
                "OH⁻"
            ],

            correct: 2,

            explanation:
                "HPO₄²⁻ accepts a proton from water, so it acts as a Brønsted–Lowry base."
        },

        {
            question: "What is the oxidation number of chlorine in ClO₃⁻?",

            options: [
                "+5",
                "+3",
                "−1",
                "+6"
            ],

            correct: 0,

            explanation:
                "The three oxygen atoms contribute −6. Chlorine must have an oxidation number of +5 to give an overall charge of −1."
        },

        {
            question: "In the reaction 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, which species is the oxidizing agent?",

            options: [
                "I⁻",
                "I₂",
                "Fe²⁺",
                "Fe³⁺"
            ],

            correct: 3,

            explanation:
                "Fe³⁺ gains electrons and is reduced. The species that is reduced acts as the oxidizing agent."
        }

    ],

    frqs: [

        {
            title: "Precipitation and Stoichiometry",

            prompt:
                "A hypothetical mixture contains 30.0 mL of 0.200 M CaCl₂ and 20.0 mL of 0.200 M Na₂CO₃. Solid CaCO₃ forms.\n\n(a) Write the balanced net ionic equation.\n\n(b) Calculate the initial moles of Ca²⁺ and CO₃²⁻.\n\n(c) Identify the limiting reactant and justify your answer.\n\n(d) Calculate the theoretical mass of CaCO₃ formed. Its molar mass is 100.09 g/mol.",

            rubric: [

                "1 point: Writes Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s).",

                "1 point: Calculates 0.00600 mol Ca²⁺ and 0.00400 mol CO₃²⁻.",

                "1 point: Identifies carbonate as the limiting reactant because the ions react in a 1:1 mole ratio and fewer moles of carbonate are present.",

                "1 point: Calculates 0.00400 × 100.09 = 0.400 g CaCO₃."

            ]
        },

        {
            title: "Acid–Base Titration",

            prompt:
                "In a hypothetical titration, a 25.0 mL sample of HNO₃ reaches its equivalence point after reacting with 20.0 mL of 0.125 M KOH.\n\n(a) Write the balanced net ionic equation.\n\n(b) Calculate the moles of KOH added at equivalence.\n\n(c) Determine the original concentration of HNO₃.\n\n(d) Explain the difference between the equivalence point and the endpoint of a titration.",

            rubric: [

                "1 point: Writes H⁺(aq) + OH⁻(aq) → H₂O(l).",

                "1 point: Calculates 0.125 × 0.0200 = 0.00250 mol KOH.",

                "1 point: Calculates 0.00250 ÷ 0.0250 = 0.100 M HNO₃.",

                "1 point: Explains that the equivalence point occurs when stoichiometric amounts of acid and base have reacted, while the endpoint is the observed indicator change."

            ]
        }

    ]

};
practiceExamBank[5] = {

    name: "Kinetics",

    questions: [

        {
            question:
                "For the reaction 2A → B, the concentration of A decreases from 0.80 M to 0.40 M over 20 seconds. What is the average rate of disappearance of A?",

            options: [
                "0.010 M/s",
                "0.020 M/s",
                "0.040 M/s",
                "0.080 M/s"
            ],

            correct: 1,

            explanation:
                "The rate of disappearance is −Δ[A]/Δt = 0.40/20 = 0.020 M/s."
        },

        {
            question:
                "The rate law for a reaction is rate = k[A]²[B]. What happens to the reaction rate when [A] is doubled and [B] remains constant?",

            options: [
                "The rate remains constant.",
                "The rate doubles.",
                "The rate triples.",
                "The rate quadruples."
            ],

            correct: 3,

            explanation:
                "The reaction is second order with respect to A. Doubling [A] increases the rate by a factor of 2² = 4."
        },

        {
            question:
                "Which graph produces a straight line with a negative slope for a first-order reaction?",

            options: [
                "ln[A] versus time",
                "[A] versus time",
                "1/[A] versus time",
                "Rate versus time"
            ],

            correct: 0,

            explanation:
                "A first-order reaction follows ln[A] = −kt + ln[A]₀. The slope is −k."
        },

        {
            question:
                "An elementary reaction occurs according to A + 2B → C. Which rate law is consistent with this elementary step?",

            options: [
                "Rate = k[A][B]",
                "Rate = k[A]²[B]",
                "Rate = k[A][B]²",
                "Rate = k[C]"
            ],

            correct: 2,

            explanation:
                "For an elementary reaction, the reactant coefficients determine the exponents in the rate law."
        },

        {
            question:
                "Why does increasing temperature generally increase the rate of a chemical reaction?",

            options: [
                "The activation energy decreases.",
                "A greater fraction of particles has sufficient energy to overcome the activation energy.",
                "The enthalpy change becomes more negative.",
                "Particles become larger."
            ],

            correct: 1,

            explanation:
                "Increasing temperature increases average kinetic energy and the fraction of particles with sufficient energy for effective collisions."
        },

        {
            question:
                "The reactants of a reaction have an energy of 30 kJ/mol, the transition state has an energy of 110 kJ/mol, and the products have an energy of 10 kJ/mol. What is the forward activation energy?",

            options: [
                "20 kJ/mol",
                "100 kJ/mol",
                "110 kJ/mol",
                "80 kJ/mol"
            ],

            correct: 3,

            explanation:
                "Forward activation energy = 110 − 30 = 80 kJ/mol."
        },

        {
            question:
                "Consider the following mechanism:\n\nStep 1: A + B → X\nStep 2: X + C → D\n\nWhich substance is a reaction intermediate?",

            options: [
                "A",
                "B",
                "X",
                "D"
            ],

            correct: 2,

            explanation:
                "X is produced in Step 1 and consumed in Step 2. It does not appear in the overall reaction."
        },

        {
            question:
                "A proposed reaction mechanism begins with the slow elementary step A + B → X. The remaining steps are fast. Which rate law is predicted by this mechanism?",

            options: [
                "Rate = k[A][B]",
                "Rate = k[X]",
                "Rate = k[A]²",
                "Rate = k[B]²"
            ],

            correct: 0,

            explanation:
                "When the first elementary step is rate-determining, its reactants determine the predicted rate law."
        },

        {
            question:
                "An intermediate is formed at a rate of k₁[A] and consumed at a rate of k₂[X]. According to the steady-state approximation, which expression represents the approximate concentration of X?",

            options: [
                "k₁k₂[A]",
                "k₂[A] / k₁",
                "k₁ / k₂[A]",
                "k₁[A] / k₂"
            ],

            correct: 3,

            explanation:
                "Under the steady-state approximation, the formation and consumption rates are approximately equal. Therefore, k₁[A] = k₂[X]."
        },

        {
            question:
                "A multistep reaction energy profile contains three peaks and two valleys between the peaks. How many elementary steps and intermediates are represented?",

            options: [
                "Two steps and three intermediates",
                "Three steps and two intermediates",
                "Three steps and three intermediates",
                "Two steps and two intermediates"
            ],

            correct: 1,

            explanation:
                "Each peak represents a transition state of an elementary step. Each valley between peaks represents an intermediate."
        },

        {
            question:
                "Which statement correctly describes the effect of adding a catalyst to a reaction?",

            options: [
                "The overall enthalpy change becomes more negative.",
                "The equilibrium constant increases.",
                "An alternative pathway with lower activation energy becomes available.",
                "The energy of the products decreases."
            ],

            correct: 2,

            explanation:
                "A catalyst provides an alternative reaction pathway without changing the overall enthalpy change or equilibrium constant."
        },

        {
            question:
                "A first-order reaction has a half-life of 20 seconds. If the initial concentration is 0.80 M, what concentration remains after 60 seconds?",

            options: [
                "0.10 M",
                "0.20 M",
                "0.40 M",
                "0.60 M"
            ],

            correct: 0,

            explanation:
                "Sixty seconds represents three half-lives. The concentration decreases from 0.80 to 0.40 to 0.20 to 0.10 M."
        }

    ],

    frqs: [

        {
            title: "Experimental Rate Law",

            prompt:
                "A student investigates the reaction between substances A and B. The following initial rate data are collected at a constant temperature.\n\n" +

                "Trial 1: [A] = 0.10 M, [B] = 0.10 M, Initial rate = 0.0020 M/s\n\n" +

                "Trial 2: [A] = 0.20 M, [B] = 0.10 M, Initial rate = 0.0080 M/s\n\n" +

                "Trial 3: [A] = 0.10 M, [B] = 0.20 M, Initial rate = 0.0040 M/s\n\n" +

                "(a) Determine the reaction order with respect to A. Justify your answer using the experimental data.\n\n" +

                "(b) Determine the reaction order with respect to B. Justify your answer using the experimental data.\n\n" +

                "(c) Write the experimental rate law.\n\n" +

                "(d) Calculate the rate constant, k, including appropriate units.",

            rubric: [

                "1 point: Determines that the reaction is second order with respect to A and explains that doubling [A] quadruples the rate.",

                "1 point: Determines that the reaction is first order with respect to B and explains that doubling [B] doubles the rate.",

                "1 point: Writes the correct rate law: rate = k[A]²[B].",

                "1 point: Correctly calculates k = 2.0 M⁻² s⁻¹ using the experimental data."

            ]

        },

        {
            title: "Reaction Energy and Catalysis",

            prompt:
                "A reaction occurs through two elementary steps. The energy values of the substances and transition states are given below.\n\n" +

                "Reactants: 40 kJ/mol\n" +
                "Transition State 1: 90 kJ/mol\n" +
                "Intermediate: 20 kJ/mol\n" +
                "Transition State 2: 100 kJ/mol\n" +
                "Products: 10 kJ/mol\n\n" +

                "(a) Calculate the forward activation energy of each elementary step.\n\n" +

                "(b) Identify which step is expected to be slower, assuming other kinetic factors are comparable. Justify your answer.\n\n" +

                "(c) Calculate the overall enthalpy change and classify the reaction as endothermic or exothermic.\n\n" +

                "(d) Explain how adding a catalyst increases the reaction rate and describe its effect on the overall enthalpy change.",

            rubric: [

                "1 point: Correctly calculates both activation energies: Step 1 = 50 kJ/mol and Step 2 = 80 kJ/mol.",

                "1 point: Identifies Step 2 and explains that it has the larger activation energy.",

                "1 point: Calculates ΔH = 10 − 40 = −30 kJ/mol and identifies the reaction as exothermic.",

                "1 point: Explains that the catalyst provides an alternative pathway with lower activation energy and does not change the overall enthalpy change."

            ]

        }

    ]

};

/* ==================================
   UNIT 6 — THERMOCHEMISTRY
================================== */

practiceExamBank[6] = {

    name: "Thermochemistry",

    questions: [

        // 6.1 — Endothermic and Exothermic Processes

        {
            question:
                "A reaction takes place in an insulated container. The reacting chemicals are defined as the system, and the surrounding water decreases in temperature. Which statement is correct?",

            options: [
                "The reaction releases heat and qsystem is negative.",
                "The reaction absorbs heat and qsystem is positive.",
                "Both the system and surroundings absorb heat.",
                "No energy is transferred because the container is insulated."
            ],

            correct: 1,

            explanation:
                "The water loses heat, so the reacting chemicals gain heat. The reaction is endothermic and qsystem is positive."
        },

        {
            question:
                "A process transfers 3.20 kJ of heat from the system to the surroundings. Assuming no heat is exchanged elsewhere, which values are correct?",

            options: [
                "qsystem = +3.20 kJ; qsurroundings = +3.20 kJ",
                "qsystem = −3.20 kJ; qsurroundings = −3.20 kJ",
                "qsystem = +3.20 kJ; qsurroundings = −3.20 kJ",
                "qsystem = −3.20 kJ; qsurroundings = +3.20 kJ"
            ],

            correct: 3,

            explanation:
                "Heat leaves the system and enters the surroundings. The two heat values have equal magnitudes and opposite signs."
        },

        // 6.2 — Energy Diagrams

        {
            question:
                "On a reaction energy diagram, the reactants have an energy of 80 kJ/mol, the transition state has an energy of 145 kJ/mol, and the products have an energy of 30 kJ/mol. What is the activation energy of the reverse reaction?",

            options: [
                "115 kJ/mol",
                "65 kJ/mol",
                "50 kJ/mol",
                "175 kJ/mol"
            ],

            correct: 0,

            explanation:
                "For the reverse reaction, the original products become the reactants. Ea = 145 − 30 = 115 kJ/mol."
        },

        {
            question:
                "A reaction has a forward activation energy of 75 kJ/mol and a reverse activation energy of 45 kJ/mol. What is the enthalpy change of the forward reaction?",

            options: [
                "−120 kJ/mol",
                "−30 kJ/mol",
                "+30 kJ/mol",
                "+120 kJ/mol"
            ],

            correct: 2,

            explanation:
                "ΔH = Ea(forward) − Ea(reverse) = 75 − 45 = +30 kJ/mol. The forward reaction is endothermic."
        },

        // 6.3 — Thermal Equilibrium

        {
            question:
                "Two objects at different temperatures are placed in thermal contact inside an insulated container. Object A has a greater heat capacity than Object B. Which statement is true when thermal equilibrium is reached?",

            options: [
                "Both objects undergo the same temperature change.",
                "Both objects have the same temperature, but Object A undergoes a smaller temperature change.",
                "Object A transfers more heat than Object B receives.",
                "Both objects have identical total internal energies."
            ],

            correct: 1,

            explanation:
                "The objects reach the same final temperature and exchange equal amounts of heat. Since q = CΔT, the object with greater heat capacity undergoes a smaller temperature change."
        },

        {
            question:
                "Two water samples are mixed in an insulated container. Sample A contains 200.0 g of water at 20.0°C, and Sample B contains 100.0 g of water at 80.0°C. What is the final temperature?",

            options: [
                "30.0°C",
                "50.0°C",
                "60.0°C",
                "40.0°C"
            ],

            correct: 3,

            explanation:
                "The samples have the same specific heat capacity. The final temperature is the mass-weighted average: [(200 × 20) + (100 × 80)] ÷ 300 = 40.0°C."
        },

        // 6.4 — Heat Capacity and Calorimetry

        {
            question:
                "A 50.0 g metal sample at 90.0°C is placed into 100.0 g of water at 20.0°C. The final temperature is 25.0°C. Assuming negligible heat absorption by the calorimeter, what is the specific heat capacity of the metal? The specific heat capacity of water is 4.184 J/(g·°C).",

            options: [
                "0.322 J/(g·°C)",
                "0.644 J/(g·°C)",
                "1.29 J/(g·°C)",
                "4.18 J/(g·°C)"
            ],

            correct: 1,

            explanation:
                "The water gains (100.0)(4.184)(5.0) = 2092 J. The metal loses 2092 J. Therefore, c = −2092 ÷ [(50.0)(−65.0)] = 0.644 J/(g·°C)."
        },

        {
            question:
                "A reaction increases the temperature of 150.0 g of solution by 4.00°C. The solution has a specific heat capacity of 4.184 J/(g·°C), and the calorimeter has a heat capacity of 50.0 J/°C. How much heat is released by the reaction?",

            options: [
                "2.71 kJ",
                "2.51 kJ",
                "2.31 kJ",
                "0.200 kJ"
            ],

            correct: 0,

            explanation:
                "The solution absorbs 2510.4 J and the calorimeter absorbs 200 J. The reaction releases a total of 2710.4 J, or 2.71 kJ."
        },

        {
            question:
                "During an exothermic reaction in a coffee-cup calorimeter, some heat escapes into the surrounding air. How does this affect the calculated molar enthalpy change if the heat loss is ignored?",

            options: [
                "The calculated ΔH becomes more negative.",
                "The calculated ΔH is unaffected.",
                "The calculated ΔH is less negative than the true value.",
                "The reaction becomes endothermic."
            ],

            correct: 2,

            explanation:
                "Heat loss reduces the measured temperature increase. The calculated amount of heat released is too small, so the calculated ΔH is less negative than the true value."
        },

        // 6.5 — Energy of Phase Changes

        {
            question:
                "A pure substance is heated at a constant rate. During melting, its temperature remains constant even though energy continues to enter the substance. Which explanation is correct?",

            options: [
                "The particles stop moving during melting.",
                "The average kinetic energy increases rapidly.",
                "Chemical bonds within the molecules are broken.",
                "The added energy increases potential energy by overcoming intermolecular attractions."
            ],

            correct: 3,

            explanation:
                "During melting, energy is used to overcome intermolecular attractions. The average kinetic energy and temperature remain constant."
        },

        {
            question:
                "How much energy is required to convert 36.0 g of ice at 0°C into liquid water at 25.0°C? Use a molar mass of 18.0 g/mol, ΔHfus = 6.01 kJ/mol, and cwater = 4.184 J/(g·°C).",

            options: [
                "15.8 kJ",
                "12.0 kJ",
                "3.77 kJ",
                "27.1 kJ"
            ],

            correct: 0,

            explanation:
                "Melting requires (36.0 ÷ 18.0)(6.01) = 12.02 kJ. Heating the liquid requires (36.0)(4.184)(25.0) ÷ 1000 = 3.77 kJ. Total = 15.8 kJ."
        },

        {
            question:
                "Two equal-mass liquid samples are heated using identical constant-power heaters. Neither sample undergoes a phase change. Sample X has a steeper temperature-versus-time graph than Sample Y. Which conclusion is supported?",

            options: [
                "Sample X has a larger specific heat capacity.",
                "Sample X has a smaller specific heat capacity.",
                "Both samples have the same specific heat capacity.",
                "Sample X receives less energy per second."
            ],

            correct: 1,

            explanation:
                "Both samples receive energy at the same rate. The sample with the smaller specific heat capacity undergoes a greater temperature increase per unit time."
        },

        // 6.6 — Enthalpy of Reaction

        {
            question:
                "The thermochemical equation 2A(g) + B(g) → 2C(g) has ΔH = −180 kJ. What is the enthalpy change when 0.750 mol of A reacts completely with excess B?",

            options: [
                "−135 kJ",
                "+67.5 kJ",
                "−240 kJ",
                "−67.5 kJ"
            ],

            correct: 3,

            explanation:
                "The reaction releases 180 kJ for every 2 mol of A consumed. ΔH = (0.750 ÷ 2)(−180) = −67.5 kJ."
        },

        {
            question:
                "The reaction A(g) → 2B(g) has ΔH = +60 kJ. What is ΔH for the reaction 4B(g) → 2A(g)?",

            options: [
                "−60 kJ",
                "+120 kJ",
                "−120 kJ",
                "+30 kJ"
            ],

            correct: 2,

            explanation:
                "Reversing the reaction changes the sign to −60 kJ. Doubling the coefficients doubles the enthalpy change to −120 kJ."
        },

        // 6.7 — Bond Enthalpies

        {
            question:
                "For the gas-phase reaction C₂H₄ + H₂ → C₂H₆, use the following average bond enthalpies: C=C = 614, C–C = 347, H–H = 436, and C–H = 413 kJ/mol. What is the estimated reaction enthalpy?",

            options: [
                "+123 kJ/mol",
                "−123 kJ/mol",
                "−536 kJ/mol",
                "+267 kJ/mol"
            ],

            correct: 1,

            explanation:
                "The net bond changes are breaking one C=C and one H–H bond, and forming one C–C and two C–H bonds. ΔH = (614 + 436) − (347 + 826) = −123 kJ/mol."
        },

        {
            question:
                "A student calculates the enthalpy of a reaction using average bond enthalpies. The result differs slightly from the experimentally measured value, even though the calculations are correct. Which explanation is most appropriate?",

            options: [
                "Average bond enthalpies vary with the chemical environments of bonds.",
                "Breaking chemical bonds always releases energy.",
                "Enthalpy depends on the reaction pathway.",
                "Average bond enthalpies are exact for every molecule."
            ],

            correct: 0,

            explanation:
                "Average bond enthalpies are based on bond energies in different gas-phase molecules. Actual bond energies depend on the surrounding atoms and chemical environment."
        },

        // 6.8 — Enthalpy of Formation

        {
            question:
                "For the reaction CaCO₃(s) → CaO(s) + CO₂(g), the standard enthalpies of formation are CaCO₃ = −1206.9, CaO = −635.1, and CO₂ = −393.5 kJ/mol. What is the standard reaction enthalpy?",

            options: [
                "−178.3 kJ/mol",
                "−2235.5 kJ/mol",
                "+1028.6 kJ/mol",
                "+178.3 kJ/mol"
            ],

            correct: 3,

            explanation:
                "ΔH° = sum of product formation enthalpies minus sum of reactant formation enthalpies. ΔH° = [−635.1 + (−393.5)] − (−1206.9) = +178.3 kJ/mol."
        },

        {
            question:
                "Which equation represents the standard enthalpy of formation of sulfur dioxide gas?",

            options: [
                "2S(s, rhombic) + 2O₂(g) → 2SO₂(g)",
                "SO₂(g) → S(s, rhombic) + O₂(g)",
                "S(s, rhombic) + O₂(g) → SO₂(g)",
                "S(g) + 2O(g) → SO₂(g)"
            ],

            correct: 2,

            explanation:
                "A standard formation reaction produces exactly one mole of a compound from its elements in their reference states."
        },

        // 6.9 — Hess's Law

        {
            question:
                "Given the thermochemical equations N₂(g) + O₂(g) → 2NO(g), ΔH = +180.6 kJ, and 2NO(g) + O₂(g) → 2NO₂(g), ΔH = −114.2 kJ, what is ΔH for 2NO₂(g) → N₂(g) + 2O₂(g)?",

            options: [
                "−66.4 kJ",
                "+66.4 kJ",
                "−294.8 kJ",
                "+294.8 kJ"
            ],

            correct: 0,

            explanation:
                "Adding the given equations produces N₂ + 2O₂ → 2NO₂ with ΔH = 180.6 − 114.2 = +66.4 kJ. Reverse the combined equation to obtain −66.4 kJ."
        },

        {
            question:
                "A hypothetical reaction system has the following enthalpy changes: A → B, ΔH = +40 kJ; B → C, ΔH = −70 kJ; and C → D, ΔH = +15 kJ. What is ΔH for 2D → 2A?",

            options: [
                "−15 kJ",
                "+30 kJ",
                "−30 kJ",
                "+15 kJ"
            ],

            correct: 1,

            explanation:
                "Adding the three steps gives A → D with ΔH = 40 − 70 + 15 = −15 kJ. Reverse the equation and double it to obtain +30 kJ."
        }

    ],

    frqs: [

        {
            title: "Calorimetry and Experimental Error",

            prompt:
                "A student investigates the enthalpy change of a reaction in a coffee-cup calorimeter at constant pressure.\n\n" +

                "Mass of solution: 200.0 g\n" +
                "Initial temperature: 22.0°C\n" +
                "Final temperature: 28.5°C\n" +
                "Specific heat capacity of solution: 4.184 J/(g·°C)\n" +
                "Heat capacity of calorimeter: 80.0 J/°C\n" +
                "Amount of limiting reactant consumed: 0.0500 mol\n\n" +

                "(a) Calculate the temperature change and determine whether the solution gains or loses heat.\n\n" +

                "(b) Calculate the heat absorbed by the solution and the calorimeter separately, in joules.\n\n" +

                "(c) Calculate the heat transferred by the reaction, in kilojoules. Include the correct sign and classify the reaction as endothermic or exothermic.\n\n" +

                "(d) Calculate the molar enthalpy change per mole of limiting reactant consumed.\n\n" +

                "(e) A second student ignores the heat absorbed by the calorimeter. Explain how this affects the calculated molar enthalpy change.\n\n" +

                "(f) Explain how using a lid and improved insulation can increase the accuracy of the experiment.",

            rubric: [

                "1 point: Calculates ΔT = 28.5 − 22.0 = +6.5°C.",

                "1 point: Identifies that the solution gains heat because its temperature increases.",

                "1 point: Uses qsolution = mcΔT and calculates approximately +5439 J.",

                "1 point: Uses qcalorimeter = CΔT and calculates +520 J.",

                "1 point: Applies conservation of energy: qreaction = −(qsolution + qcalorimeter).",

                "1 point: Calculates qreaction ≈ −5.96 kJ and identifies the reaction as exothermic.",

                "1 point: Divides the reaction heat by 0.0500 mol of limiting reactant.",

                "1 point: Obtains a molar enthalpy change of approximately −119 kJ/mol. Accept reasonable rounding.",

                "1 point: Explains that ignoring the calorimeter underestimates the heat released, making the calculated ΔH less negative.",

                "1 point: Explains that a lid and insulation reduce unwanted heat exchange with the environment, improving the measured temperature change."

            ]

        },

        {
            title: "Heating Curves and Phase Changes",

            prompt:
                "A theoretical 45.0 g sample of a pure substance is initially solid at its melting point of 20.0°C. Energy is supplied until the sample becomes entirely liquid and reaches 60.0°C.\n\n" +

                "Molar mass: 30.0 g/mol\n" +
                "Molar enthalpy of fusion: 8.00 kJ/mol\n" +
                "Specific heat capacity of liquid: 2.50 J/(g·°C)\n\n" +

                "(a) Calculate the energy required to melt the entire solid sample.\n\n" +

                "(b) Explain why the temperature remains constant during melting in terms of particle kinetic energy and intermolecular attractions.\n\n" +

                "(c) Calculate the energy required to increase the temperature of the liquid from 20.0°C to 60.0°C.\n\n" +

                "(d) If energy is supplied at a constant rate of 50.0 J/s, calculate the total time required for both stages. Assume no energy is lost.",

            rubric: [

                "1 point: Calculates 45.0 ÷ 30.0 = 1.50 mol and qfusion = (1.50)(8.00) = 12.0 kJ.",

                "1 point: Explains that the average kinetic energy remains constant while energy is used to overcome intermolecular attractions, increasing potential energy.",

                "1 point: Calculates qliquid = (45.0)(2.50)(40.0) = 4500 J, or 4.50 kJ.",

                "1 point: Calculates total energy = 16.5 kJ and time = 16500 ÷ 50.0 = 330 seconds."

            ]

        },

        {
            title: "Hess's Law and Formation Enthalpy",

            prompt:
                "The following thermochemical equations are provided.\n\n" +

                "Reaction 1: C(s, graphite) + O₂(g) → CO₂(g)\n" +
                "ΔH° = −393.5 kJ\n\n" +

                "Reaction 2: H₂(g) + ½O₂(g) → H₂O(l)\n" +
                "ΔH° = −285.8 kJ\n\n" +

                "Reaction 3: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)\n" +
                "ΔH° = −890.3 kJ\n\n" +

                "(a) Write the balanced equation representing the standard enthalpy of formation of methane gas.\n\n" +

                "(b) Explain which of the provided equations must be reversed and which must be multiplied by two to obtain the target equation.\n\n" +

                "(c) Use Hess's Law to calculate the standard enthalpy of formation of methane gas.\n\n" +

                "(d) Explain why the standard enthalpies of formation of C(s, graphite) and H₂(g) are both zero.",

            rubric: [

                "1 point: Writes C(s, graphite) + 2H₂(g) → CH₄(g).",

                "1 point: Identifies that Reaction 3 must be reversed, Reaction 2 must be doubled, and Reaction 1 remains unchanged.",

                "1 point: Calculates ΔH°f = −393.5 + 2(−285.8) + 890.3 = −74.8 kJ/mol.",

                "1 point: Explains that graphite and hydrogen gas are elements in their standard reference states, so their standard formation enthalpies are defined as zero."

            ]

        }

    ]

};
