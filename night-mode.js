(() => {
    const storageKey = "portfolio-theme";
    const nightModeEnabled = localStorage.getItem(storageKey) === "night";

    document.body.classList.toggle("night-mode", nightModeEnabled);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "night-mode-toggle";
    toggle.setAttribute("aria-pressed", String(nightModeEnabled));
    toggle.textContent = nightModeEnabled ? "Day mode" : "Night mode";

    const navigation = document.querySelector("nav");
    if (navigation) {
        navigation.append(toggle);
    } else {
        toggle.classList.add("night-mode-toggle--floating");
        document.body.append(toggle);
    }

    toggle.addEventListener("click", () => {
        const enabled = document.body.classList.toggle("night-mode");
        localStorage.setItem(storageKey, enabled ? "night" : "light");
        toggle.setAttribute("aria-pressed", String(enabled));
        toggle.textContent = enabled ? "Day mode" : "Night mode";
    });
})();
