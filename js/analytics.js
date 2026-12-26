(() => {

    // Only track the published website, not Live Server.

    if (location.hostname !== "moletopia.github.io") {
        return;
    }

    // Respect browser privacy preferences.

    if (
        navigator.doNotTrack === "1" ||
        navigator.globalPrivacyControl === true
    ) {
        return;
    }

    // Prevent duplicate tracking.

    if (document.querySelector("script[data-goatcounter]")) {
        return;
    }

    const analytics = document.createElement("script");

    analytics.setAttribute(
        "data-goatcounter",
        "https://moletopia.goatcounter.com/count"
    );

    analytics.async = true;
    analytics.src = "https://gc.zgo.at/count.js";

    document.head.appendChild(analytics);

})();