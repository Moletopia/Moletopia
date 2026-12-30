
document.addEventListener("DOMContentLoaded", () => {

    const topics = [

        // UNIT 1

        ["1.1", "Moles and Molar Mass", "moles", "avogadro grams particles conversions"],
        ["1.2", "Mass Spectroscopy of Elements", "spectroscopy", "isotopes atomic mass"],
        ["1.3", "Elemental Composition of Pure Substances", "composition", "empirical molecular formula percent composition"],
        ["1.4", "Composition of Mixtures", "mixtures", "mass percent"],
        ["1.5", "Atomic Structure and Electron Configuration", "electron-configuration", "orbitals aufbau hund"],
        ["1.6", "Photoelectron Spectroscopy", "photoelectron-spectroscopy", "PES binding energy"],
        ["1.7", "Periodic Trends", "periodic-trends", "atomic radius ionization energy electronegativity"],
        ["1.8", "Valence Electrons and Ionic Compounds", "valence-electrons", "ions"],

        // UNIT 2

        ["2.1", "Types of Chemical Bonds", "chemical-bonds", "ionic covalent metallic polarity"],
        ["2.2", "Intramolecular Force and Potential Energy", "potential-energy", "bond length bond energy"],
        ["2.3", "Structure of Ionic Solids", "ionic-solids", "lattice"],
        ["2.4", "Structure of Metals and Alloys", "metals-alloys", "metallic bonding"],
        ["2.5", "Lewis Diagrams", "lewis-diagrams", "lewis structures octet lone pairs"],
        ["2.6", "Resonance and Formal Charge", "resonance", "formal charge"],
        ["2.7", "VSEPR and Bond Hybridization", "vsepr", "molecular geometry polarity dipole bond angles"],

        // UNIT 3

        ["3.1", "Intermolecular Forces", "intermolecular-forces", "IMF hydrogen bonding london dispersion dipole"],
        ["3.2", "Properties of Solids", "properties-of-solids", "ionic metallic molecular network"],
        ["3.3", "Solids, Liquids, and Gases", "states-of-matter", "phase states"],
        ["3.4", "Ideal Gas Law", "ideal-gas-law", "PV=nRT pressure volume temperature"],
        ["3.5", "Kinetic Molecular Theory", "kinetic-molecular-theory", "KMT particle speed"],
        ["3.6", "Deviation from Ideal Gas Law", "deviation-from-ideal", "real gases"],
        ["3.7", "Solutions and Mixtures", "solutions-mixtures", "molarity dilution concentration"],
        ["3.8", "Representations of Solutions", "representations-of-solutions", "particle diagrams"],
        ["3.9", "Chromatography", "chromatography", "separation mixtures"],
        ["3.10", "Solubility", "solubility", "dissolving"],
        ["3.11", "Spectroscopy and the Electromagnetic Spectrum", "electromagnetic-spectrum", "wavelength frequency photons"],
        ["3.12", "Photoelectric Effect", "photoelectric-effect", "threshold frequency"],
        ["3.13", "Beer-Lambert Law", "beer-lambert-law", "absorbance concentration"],

        // UNIT 4

        ["4.1", "Introduction to Reactions", "introduction-to-reactions", "chemical equations"],
        ["4.2", "Net Ionic Equations", "net-ionic-equations", "spectator ions precipitation"],
        ["4.3", "Representations of Reactions", "representations-of-reactions", "particulate macroscopic"],
        ["4.4", "Physical and Chemical Changes", "physical-chemical-changes", "physical changes"],
        ["4.5", "Stoichiometry", "stoichiometry", "limiting reactant percent yield mole ratio"],
        ["4.6", "Introduction to Titration", "titration", "equivalence point"],
        ["4.7", "Types of Chemical Reactions", "types-of-reactions", "reaction types"],
        ["4.8", "Introduction to Acid-Base Reactions", "acid-base-reactions", "neutralization"],
        ["4.9", "Oxidation-Reduction Reactions", "redox-reactions", "redox oxidation numbers"],

        // UNIT 5

        ["5.1", "Reaction Rates", "reaction-rates", "kinetics"],
        ["5.2", "Introduction to Rate Law", "rate-law", "reaction order rate constant"],
        ["5.3", "Concentration Changes Over Time", "concentration-time", "half life integrated rate law"],
        ["5.4", "Elementary Reactions", "elementary-reactions", "molecularity"],
        ["5.5", "Collision Model", "collision-model", "activation energy orientation"],
        ["5.6", "Reaction Energy Profile", "reaction-energy", "activation energy enthalpy"],
        ["5.7", "Introduction to Reaction Mechanisms", "reaction-mechanisms", "intermediates catalysts"],
        ["5.8", "Reaction Mechanism and Rate Law", "mechanism-rate-law", "slow step"],
        ["5.9", "Steady-State Approximation", "steady-state", "intermediates"],
        ["5.10", "Multistep Reaction Energy Profile", "multistep-energy", "energy diagram"],
        ["5.11", "Catalysis", "catalysis", "catalyst activation energy"],

        // UNIT 6

        ["6.1", "Endothermic and Exothermic Processes", "endothermic-exothermic", ""],
        ["6.2", "Energy Diagrams", "energy-diagrams", ""],
        ["6.3", "Heat Transfer and Thermal Equilibrium", "thermal-equilibrium", ""],
        ["6.4", "Heat Capacity and Calorimetry", "calorimetry", ""],
        ["6.5", "Energy of Phase Changes", "phase-changes", ""],
        ["6.6", "Introduction to Enthalpy of Reaction", "reaction-enthalpy", ""],
        ["6.7", "Bond Enthalpies", "bond-enthalpies", ""],
        ["6.8", "Enthalpy of Formation", "enthalpy-formation", ""],
        ["6.9", "Hess's Law", "hess-law", ""]

    ];

    const searchBox = document.getElementById("topic-search");
    const results = document.getElementById("search-results");

    if (!searchBox || !results) return;

    searchBox.addEventListener("input", () => {

        const query = searchBox.value.toLowerCase().trim();

        results.innerHTML = "";

        if (query === "") return;

        const matches = topics.filter(topic => {

            const searchable = topic.join(" ").toLowerCase();

            return query.split(/\s+/).every(word =>
                searchable.includes(word)
            );

        });

        if (matches.length === 0) {

            results.innerHTML = `
                <p class="no-search-results">
                    No topics found. Try another keyword.
                </p>
            `;

            return;

        }

        matches.forEach(topic => {

            const link = document.createElement("a");

            link.href = `lessons/${topic[2]}.html`;
            link.className = "search-result";

            const number = document.createElement("span");
            number.className = "search-topic-number";
            number.textContent = topic[0];

            const title = document.createElement("strong");
            title.textContent = topic[1];

            const arrow = document.createElement("span");
            arrow.className = "search-arrow";
            arrow.textContent = "→";

            link.append(number, title, arrow);

            results.appendChild(link);

        });

    });

});
