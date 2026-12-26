import("./analytics.js").catch(console.warn);
const XP_KEY = "moletopia.totalXP.v1";

export function getXP() {

    try {

        const xp = Number(localStorage.getItem(XP_KEY));

        return Number.isSafeInteger(xp) && xp >= 0 ? xp : 0;

    } catch {

        return 0;

    }

}

export function addXP(amount) {

    if (!Number.isSafeInteger(amount) || amount <= 0) return;

    const total = getXP() + amount;

    try {

        localStorage.setItem(XP_KEY, String(total));

    } catch (error) {

        console.warn("XP could not be saved:", error);

    }

    updateXPDisplay();

}

function updateXPDisplay() {

    const display = document.getElementById("total-xp");

    if (display) {

        display.textContent = `⭐ ${getXP().toLocaleString()} XP`;

    }

}

updateXPDisplay();

window.addEventListener("pageshow", updateXPDisplay);
window.addEventListener("storage", updateXPDisplay);