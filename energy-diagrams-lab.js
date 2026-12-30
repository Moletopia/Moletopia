
(function () {

    const reactantsSlider = document.getElementById("energy-reactants-slider");
    const productsSlider = document.getElementById("energy-products-slider");

    const reactantsValue = document.getElementById("energy-reactants-value");
    const productsValue = document.getElementById("energy-products-value");

    const curve = document.getElementById("energy-lab-curve");
    const grid = document.getElementById("energy-grid-lines");

    const reactantGuide = document.getElementById("energy-reactant-guide");
    const productGuide = document.getElementById("energy-product-guide");

    const deltaArrow = document.getElementById("energy-delta-arrow");
    const deltaHead = document.getElementById("energy-delta-head");
    const deltaLabel = document.getElementById("energy-delta-label");

    const reactantLabel = document.getElementById("energy-reactant-label");
    const productLabel = document.getElementById("energy-product-label");

    const result = document.getElementById("energy-result");
    const deltaValue = document.getElementById("energy-delta-value");
    const reactionType = document.getElementById("energy-reaction-type");
    const calculation = document.getElementById("energy-calculation");
    const explanation = document.getElementById("energy-explanation");

    const resetButton = document.getElementById("energy-reset");

    const svgNS = "http://www.w3.org/2000/svg";

    // Convert energy values into graph positions

    function energyToY(energy) {
        return 180 - energy * 0.6;
    }

    // Add a positive sign when needed

    function formatEnergy(value) {
        if (value > 0) {
            return "+" + value;
        }

        if (value < 0) {
            return "−" + Math.abs(value);
        }

        return "0";
    }

    // Create the graph grid

    function createGrid() {

        grid.innerHTML = "";

        for (let energy = 0; energy <= 250; energy += 50) {

            const y = energyToY(energy);

            const line = document.createElementNS(svgNS, "line");

            line.setAttribute("x1", 45);
            line.setAttribute("x2", 325);
            line.setAttribute("y1", y);
            line.setAttribute("y2", y);

            grid.appendChild(line);

            const label = document.createElementNS(svgNS, "text");

            label.setAttribute("x", 36);
            label.setAttribute("y", y + 4);
            label.setAttribute("text-anchor", "end");

            label.textContent = energy;

            grid.appendChild(label);
        }
    }

    // Update the interactive diagram

    function updateLab() {

        const reactants = Number(reactantsSlider.value);
        const products = Number(productsSlider.value);

        const deltaH = products - reactants;

        const reactantY = energyToY(reactants);
        const productY = energyToY(products);

        // Keep the transition state above both energy levels

        const peakEnergy = Math.max(reactants, products) + 40;
        const peakY = energyToY(peakEnergy);

        // Update slider values

        reactantsValue.textContent = reactants + " kJ";
        productsValue.textContent = products + " kJ";

        // Draw the reaction curve

        curve.setAttribute("d", `
            M55 ${reactantY}
            H100
            C135 ${reactantY} 135 ${peakY} 180 ${peakY}
            S225 ${productY} 250 ${productY}
            H290
        `);

        // Position reactant and product labels

        reactantLabel.setAttribute("x", 78);
        reactantLabel.setAttribute("y", reactantY - 10);

        productLabel.setAttribute("x", 270);
        productLabel.setAttribute("y", productY - 10);

        // Dashed reference lines

        reactantGuide.setAttribute(
            "d",
            `M100 ${reactantY} H315`
        );

        productGuide.setAttribute(
            "d",
            `M290 ${productY} H315`
        );

        // Position the enthalpy arrow

        deltaArrow.setAttribute(
            "d",
            `M315 ${reactantY} V${productY}`
        );

        deltaLabel.setAttribute("x", 305);

        deltaLabel.setAttribute(
            "y",
            (reactantY + productY) / 2 + 4
        );

        deltaLabel.setAttribute("text-anchor", "end");

        // Update calculation

        deltaValue.textContent = formatEnergy(deltaH) + " kJ";

        calculation.textContent =
            `ΔH = ${products} − ${reactants} = ${formatEnergy(deltaH)} kJ`;

        // Remove previous result colors

        result.classList.remove(
            "thermal-blue",
            "thermal-pink",
            "thermal-lavender"
        );

        // Show arrow by default

        deltaArrow.style.display = "";
        deltaHead.style.display = "";
        deltaLabel.style.display = "";

        // Endothermic reaction

        if (deltaH > 0) {

            result.classList.add("thermal-blue");

            reactionType.textContent = "Endothermic";

            deltaArrow.setAttribute("class", "energy-endo-arrow");
            deltaHead.setAttribute("class", "energy-endo-arrow");

            const headSize = Math.min(9, Math.abs(reactantY - productY));

            deltaHead.setAttribute("d", `
                M310 ${productY + headSize}
                L315 ${productY}
                L320 ${productY + headSize}
            `);

            explanation.textContent =
                "The products have higher enthalpy than the reactants. The reaction absorbs heat, so ΔH is positive.";
        }

        // Exothermic reaction

        else if (deltaH < 0) {

            result.classList.add("thermal-pink");

            reactionType.textContent = "Exothermic";

            deltaArrow.setAttribute("class", "energy-exo-arrow");
            deltaHead.setAttribute("class", "energy-exo-arrow");

            const headSize = Math.min(9, Math.abs(reactantY - productY));

            deltaHead.setAttribute("d", `
                M310 ${productY - headSize}
                L315 ${productY}
                L320 ${productY - headSize}
            `);

            explanation.textContent =
                "The products have lower enthalpy than the reactants. The reaction releases heat, so ΔH is negative.";
        }

        // No enthalpy change

        else {

            result.classList.add("thermal-lavender");

            reactionType.textContent = "No Net Enthalpy Change";

            deltaArrow.style.display = "none";
            deltaHead.style.display = "none";
            deltaLabel.style.display = "none";

            explanation.textContent =
                "The reactants and products have equal enthalpy. The overall enthalpy change is zero, even though an activation energy barrier may still exist.";
        }
    }

    // Slider controls

    reactantsSlider.addEventListener("input", updateLab);
    productsSlider.addEventListener("input", updateLab);

    // Reset the lab

    resetButton.addEventListener("click", function () {

        reactantsSlider.value = 100;
        productsSlider.value = 150;

        updateLab();
    });

    // Initialize the lab

    createGrid();
    updateLab();

})();
