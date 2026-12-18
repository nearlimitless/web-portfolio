 // =========================================
// ILLUSTRATIONS PAGINATION
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENT REFERENCES
    // =====================================

    const grid = document.getElementById("illustrations-grid");

    const pagination = document.getElementById(
        "illustrations-pagination"
    );

    const prevButton = document.getElementById("prev-page");

    const nextButton = document.getElementById("next-page");

    const pageNumbers = document.getElementById("page-numbers");

    // Stop if pagination elements are missing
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
    // ILLUSTRATION CARDS
    // =====================================

    const illustrations = Array.from(
        grid.querySelectorAll(":scope > a")
    );

    // =====================================
    // PAGINATION SETTINGS
    // =====================================

    const itemsPerPage = 3;

    const totalPages = Math.max(
        1,
        Math.ceil(illustrations.length / itemsPerPage)
    );

    let currentPage = 1;

    // =====================================
    // DISPLAY SELECTED PAGE
    // =====================================

    function showPage(page) {

        // Keep selected page within valid range
        currentPage = Math.max(
            1,
            Math.min(page, totalPages)
        );

        // Calculate visible illustration range
        const startIndex = (currentPage - 1) * itemsPerPage;

        const endIndex = startIndex + itemsPerPage;

        // Show or hide illustration cards
        illustrations.forEach((illustration, index) => {

            const isVisible =
                index >= startIndex &&
                index < endIndex;

            illustration.classList.toggle(
                "pagination-hidden",
                !isVisible
            );

        });

        // =================================
        // UPDATE NAVIGATION BUTTONS
        // =================================

        prevButton.disabled = currentPage === 1;

        nextButton.disabled = currentPage === totalPages;

        // Update page numbers
        renderPageNumbers();

    }

    // =====================================
    // GENERATE PAGE NUMBERS
    // =====================================

    function renderPageNumbers() {

        // Clear existing page numbers
        pageNumbers.replaceChildren();

        // Generate one button per page
        for (let page = 1; page <= totalPages; page++) {

            const button = document.createElement("button");

            button.type = "button";

            button.textContent = page;

            button.className = "pagination-btn";

            button.setAttribute(
                "aria-label",
                `Page ${page}`
            );

            // Highlight selected page
            if (page === currentPage) {

                button.classList.add("active");

                button.setAttribute(
                    "aria-current",
                    "page"
                );

            }

            // Page number click event
            button.addEventListener("click", () => {

                showPage(page);

            });

            pageNumbers.appendChild(button);
        }

    }

    // =====================================
    // PREVIOUS PAGE BUTTON
    // =====================================

    prevButton.addEventListener("click", () => {

        showPage(currentPage - 1);

    });

    // =====================================
    // NEXT PAGE BUTTON
    // =====================================

    nextButton.addEventListener("click", () => {

        showPage(currentPage + 1);

    });

    // =====================================
    // INITIALIZE PAGINATION
    // =====================================

    // Hide pagination when there is only one page
    pagination.hidden = totalPages <= 1;

    // Display first page
    showPage(1);

});