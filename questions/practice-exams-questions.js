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