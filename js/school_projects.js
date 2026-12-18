// =========================================
// SCHOOL PROJECTS PAGINATION
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENT REFERENCES
    // =====================================

    const grid = document.getElementById(
        "school-projects-grid"
    );

    const pagination = document.getElementById(
        "school-projects-pagination"
    );

    const prevButton = document.getElementById(
        "school-prev-page"
    );

    const nextButton = document.getElementById(
        "school-next-page"
    );

    const pageNumbers = document.getElementById(
        "school-page-numbers"
    );

    // Stop if required elements are missing
    if (
        !grid ||
        !pagination ||
        !prevButton ||
        !nextButton ||
        !pageNumbers
    ) {
        return;
    }

    // =====================================
    // PROJECT CARDS
    // =====================================

    const projects = Array.from(
        grid.querySelectorAll(":scope > a")
    );

    // =====================================
    // PAGINATION SETTINGS
    // =====================================

    const itemsPerPage = 3;

    const totalPages = Math.max(
        1,
        Math.ceil(projects.length / itemsPerPage)
    );

    let currentPage = 1;

    // =====================================
    // DISPLAY SELECTED PAGE
    // =====================================

    function showPage(page) {

        // Keep current page within valid range
        currentPage = Math.max(
            1,
            Math.min(page, totalPages)
        );

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        // Show or hide school project cards
        projects.forEach((project, index) => {

            const isVisible =
                index >= startIndex &&
                index < endIndex;

            project.style.display = isVisible ? "" : "none";

        });

        // Update previous and next button states
        prevButton.disabled = currentPage === 1;
        nextButton.disabled = currentPage === totalPages;

        // Update numbered navigation
        renderPageNumbers();
    }

    // =====================================
    // GENERATE PAGE NUMBERS
    // =====================================

    function renderPageNumbers() {

        // Remove previous page buttons
        pageNumbers.replaceChildren();

        // Create a button for each page
        for (let page = 1; page <= totalPages; page++) {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = page;
            button.className = "pagination-btn";

            button.setAttribute(
                "aria-label",
                `School projects page ${page}`
            );

            // Highlight the selected page
            if (page === currentPage) {

                button.classList.add("active");

                button.setAttribute(
                    "aria-current",
                    "page"
                );

            }

            // Navigate to selected page
            button.addEventListener("click", () => {

                showPage(page);

            });

            pageNumbers.appendChild(button);
        }
    }

    // =====================================
    // PREVIOUS PAGE
    // =====================================

    prevButton.addEventListener("click", () => {

        showPage(currentPage - 1);

    });

    // =====================================
    // NEXT PAGE
    // =====================================

    nextButton.addEventListener("click", () => {

        showPage(currentPage + 1);

    });

    // =====================================
    // INITIALIZE PAGINATION
    // =====================================

    // Hide pagination if only one page exists
    pagination.style.display = totalPages > 1 ? "" : "none";

    // Display first three projects
    showPage(1);

});