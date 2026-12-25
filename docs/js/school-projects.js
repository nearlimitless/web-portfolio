
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // UI/UX PROJECTS ELEMENTS
    // ==========================================

    const projectGrid = document.getElementById("school-projects-grid");

    const projects = Array.from(
        projectGrid.querySelectorAll("[data-project]")
    );

    const pagination = document.getElementById("school-projects-pagination");
    const prevButton = document.getElementById("school-prev-page");
    const nextButton = document.getElementById("school-next-page");
    const pageNumbers = document.getElementById("school-page-numbers");


    // ==========================================
    // MODAL ELEMENTS
    // ==========================================

    const modal = document.getElementById("qa-project-modal");
    const modalContent = document.getElementById("qa-modal-content");
    const closeButton = document.getElementById("qa-modal-close");

    const modalImage = document.getElementById("qa-modal-image");
    const modalCategory = document.getElementById("qa-modal-category");
    const modalTitle = document.getElementById("qa-modal-title");
    const modalDescription = document.getElementById("qa-modal-description");
    const modalRole = document.getElementById("qa-modal-role");
    const modalTools = document.getElementById("qa-modal-tools");

    const modalResponsibilities = document.getElementById(
        "qa-modal-responsibilities"
    );

    const modalDeliverables = document.getElementById(
        "qa-modal-deliverables"
    );

    const modalLink = document.getElementById("qa-modal-link");


    // ==========================================
    // PAGINATION SETTINGS
    // ==========================================

    const projectsPerPage = 3;
    let currentPage = 1;

    const totalPages = Math.ceil(projects.length / projectsPerPage);


    // ==========================================
    // CREATE TAG
    // ==========================================

    function createTag(text, type = "tool") {

        const tag = document.createElement("span");

        tag.textContent = text;

        if (type === "tool") {

            tag.className =
                "px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono";

        } else {

            tag.className =
                "px-3 py-1 bg-purple-500/10 border border-purple-400/30 text-purple-300 text-xs font-mono";

        }

        return tag;

    }


    // ==========================================
    // OPEN PROJECT MODAL
    // ==========================================

    function openProjectModal(project) {

        const name = project.dataset.name;
        const category = project.dataset.category;
        const image = project.dataset.image;
        const description = project.dataset.description;
        const role = project.dataset.role;
        const tools = project.dataset.tools;
        const responsibilities = project.dataset.responsibilities;
        const deliverables = project.dataset.deliverables;
        const link = project.dataset.link;


        // Prevent opening placeholder projects
        if (!link || category === "Upcoming Project") {
            return;
        }


        // ======================================
        // PROJECT INFORMATION
        // ======================================

        modalTitle.textContent = name;
        modalCategory.textContent = category;
        modalDescription.textContent = description;
        modalRole.textContent = role;


        // ======================================
        // PROJECT IMAGE
        // BLUR + DARKENING
        // ======================================

        if (image) {

            modalImage.src = image;
            modalImage.alt = `${name} Preview`;

            // Slight blur and darkening
            modalImage.style.filter =
                "blur(2px) brightness(55%)";

            // Prevent blurred edges from showing
            modalImage.style.transform = "scale(1.03)";

            modalImage.classList.remove("hidden");

        } else {

            modalImage.removeAttribute("src");
            modalImage.alt = "No project preview available";

            modalImage.classList.add("hidden");

        }


        // ======================================
        // TOOLS USED
        // ======================================

        modalTools.replaceChildren();

        tools.split("|").forEach(tool => {

            if (tool.trim()) {

                modalTools.appendChild(
                    createTag(tool.trim(), "tool")
                );

            }

        });


        // ======================================
        // RESPONSIBILITIES
        // ======================================

        modalResponsibilities.replaceChildren();

        responsibilities.split("|").forEach(item => {

            if (item.trim()) {

                const li = document.createElement("li");

                li.textContent = item.trim();

                modalResponsibilities.appendChild(li);

            }

        });


        // ======================================
        // DELIVERABLES
        // ======================================

        modalDeliverables.replaceChildren();

        deliverables.split("|").forEach(item => {

            if (item.trim()) {

                modalDeliverables.appendChild(
                    createTag(item.trim(), "deliverable")
                );

            }

        });


        // ======================================
        // VIEW PROJECT BUTTON
        // ======================================

        modalLink.href = link;
        modalLink.classList.remove("hidden");


        // ======================================
        // SHOW MODAL
        // ======================================

        modal.classList.remove("hidden");
        modal.classList.add("flex");

        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeButton.focus();

    }


    // ==========================================
    // CLOSE PROJECT MODAL
    // ==========================================

    function closeProjectModal() {

        modal.classList.add("hidden");
        modal.classList.remove("flex");

        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    // ==========================================
    // PROJECT CLICK EVENTS
    // ==========================================

    projects.forEach(project => {

        project.addEventListener("click", event => {

            event.preventDefault();

            openProjectModal(project);

        });


        // Keyboard accessibility
        project.setAttribute("role", "button");
        project.setAttribute("tabindex", "0");

        project.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                openProjectModal(project);

            }

        });

    });


    // ==========================================
    // MODAL CLOSE EVENTS
    // ==========================================

    // Close button
    closeButton.addEventListener("click", closeProjectModal);


    // Click outside modal
    modal.addEventListener("click", event => {

        if (!modalContent.contains(event.target)) {

            closeProjectModal();

        }

    });


    // Escape key
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            !modal.classList.contains("hidden")
        ) {

            closeProjectModal();

        }

    });


    // ==========================================
    // PAGINATION
    // ==========================================

    function displayProjects(page) {

        currentPage = page;

        const startIndex = (page - 1) * projectsPerPage;
        const endIndex = startIndex + projectsPerPage;


        // Show only projects for current page
        projects.forEach((project, index) => {

            if (index >= startIndex && index < endIndex) {

                project.classList.remove("hidden");

            } else {

                project.classList.add("hidden");

            }

        });


        // Previous / Next buttons
        prevButton.disabled = currentPage === 1;
        nextButton.disabled = currentPage === totalPages;

        prevButton.classList.toggle(
            "opacity-40",
            prevButton.disabled
        );

        nextButton.classList.toggle(
            "opacity-40",
            nextButton.disabled
        );

        prevButton.classList.toggle(
            "cursor-not-allowed",
            prevButton.disabled
        );

        nextButton.classList.toggle(
            "cursor-not-allowed",
            nextButton.disabled
        );


        // ======================================
        // PAGE NUMBERS
        // ======================================

        pageNumbers.replaceChildren();

        for (let i = 1; i <= totalPages; i++) {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = i;

            button.className = "pagination-btn";

            if (i === currentPage) {

                button.classList.add(
                    "active",
                    "border-purple-400",
                    "text-purple-300"
                );

                button.setAttribute("aria-current", "page");

            }

            button.addEventListener("click", () => {

                displayProjects(i);

            });

            pageNumbers.appendChild(button);

        }

    }


    // ==========================================
    // PREVIOUS PAGE
    // ==========================================

    prevButton.addEventListener("click", () => {

        if (currentPage > 1) {

            displayProjects(currentPage - 1);

        }

    });


    // ==========================================
    // NEXT PAGE
    // ==========================================

    nextButton.addEventListener("click", () => {

        if (currentPage < totalPages) {

            displayProjects(currentPage + 1);

        }

    });


    // ==========================================
    // INITIALIZE
    // ==========================================

    if (projects.length > 0) {

        displayProjects(1);

    } else {

        pagination.classList.add("hidden");

    }

});
