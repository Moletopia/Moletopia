(() => {

    const options =
        document.querySelectorAll(".representation-option");

    const feedback =
        document.getElementById("representation-feedback");

    const reset =
        document.getElementById("representation-reset");

    options.forEach(option => {

        option.addEventListener("click", () => {

            options.forEach(button => {
                button.classList.remove(
                    "model-correct",
                    "model-incorrect"
                );
            });

            feedback.className = "";

            if (option.dataset.correct === "true") {

                option.classList.add("model-correct");
                feedback.classList.add("model-correct");

                feedback.textContent =
                    "✦ Amazing work! Both sides contain 4 hydrogen atoms and 2 oxygen atoms.";

            } else {

                option.classList.add("model-incorrect");
                feedback.classList.add("model-incorrect");

                feedback.textContent =
                    "Not quite! Count the molecules on each side of the reaction.";

            }

        });

    });

    reset.addEventListener("click", () => {

        options.forEach(button => {
            button.classList.remove(
                "model-correct",
                "model-incorrect"
            );
        });

        feedback.className = "";
        feedback.textContent = "Select an equation above.";

    });

})();