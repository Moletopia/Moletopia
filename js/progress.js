import("./analytics.js").catch(console.warn);
(() => {
    const key = "moletopia.lessonProgress.v1";

    const lessonId = path =>
        path.split("/").pop().replace(/\.html$/, "");

    function read() {
        try {
            return JSON.parse(localStorage.getItem(key)) || {};
        } catch {
            return {};
        }
    }

    function save(id, status) {
        const data = read();

        if (data[id] === "completed") return;

        data[id] = status;

        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.warn("Could not save progress", error);
        }
    }

    const path = location.pathname;
    const isLesson = path.includes("/lessons/");

    if (isLesson) {
        save(lessonId(path), "in-progress");
    }

    window.MoletopiaProgress = {
        completeLesson() {
            if (isLesson) {
                save(lessonId(path), "completed");
            }
        }
    };

    function render() {
        const data = read();
        const topics = document.querySelectorAll("a.topic");

        let completed = 0;

        topics.forEach(topic => {
            const status =
                data[lessonId(new URL(topic.href).pathname)];

            const label = topic.querySelector("p");

            if (status === "completed") completed++;

            if (!label) return;

            label.textContent =
                status === "completed" ? "Completed" :
                status === "in-progress" ? "In progress" :
                "Not started";

            label.style.color =
                status === "completed" ? "#4F7959" :
                status === "in-progress" ? "#806A52" :
                "#806A92";
        });

        const total = document.querySelectorAll(".topic").length;

        const percent =
            Math.round(completed / (total || 1) * 100);

["atomic", "bonding", "molecular", "reactions", "kinetics", "thermal"].forEach(world => {
            const text = document.getElementById(
                world + "-progress-text"
            );

            const bar = document.getElementById(
                world + "-progress-bar"
            );

            if (text) {
                text.textContent =
                    `${completed} of ${total} topics completed · ${percent}%`;
            }

            if (bar) {
                bar.max = total || 1;
                bar.value = completed;
            }

        });
    }

    render();

    window.addEventListener("pageshow", render);
    window.addEventListener("storage", render);

})();