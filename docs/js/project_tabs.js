document.addEventListener("DOMContentLoaded", () => {
    const tabs = Array.from(document.querySelectorAll("[data-tab-target]"));
    const titleEl = document.getElementById("projects-section-title");

    const panels = {
        "qa-projects": {
            el: document.getElementById("qa-projects"),
            title: "// Software Quality Assurance Projects",
        },
        "school-projects": {
            el: document.getElementById("school-projects"),
            title: "// UI/UX Projects",
        },
        "creative-works": {
            el: document.getElementById("creative-works"),
            title: "// Creative Works",
        },
    };

    if (
        !tabs.length ||
        !panels["qa-projects"].el ||
        !panels["school-projects"].el ||
        !panels["creative-works"].el
    ) {
        return;
    }

    function activateTab(targetId) {
        tabs.forEach((tab) => {
            const isSelected = tab.dataset.tabTarget === targetId;
            tab.classList.toggle("active", isSelected);
            tab.setAttribute("aria-selected", String(isSelected));
        });

        Object.entries(panels).forEach(([id, panel]) => {
            panel.el.hidden = id !== targetId;
        });

        if (titleEl && panels[targetId]) {
            titleEl.textContent = panels[targetId].title;
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            activateTab(tab.dataset.tabTarget);
        });
    });

    if (window.location.hash === "#qa-projects") {
        activateTab("qa-projects");
    } else if (window.location.hash === "#creative-works") {
        activateTab("creative-works");
    } else {
        activateTab("school-projects");
    }
});