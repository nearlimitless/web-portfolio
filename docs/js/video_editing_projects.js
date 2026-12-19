
// =========================================
// VIDEO EDITING PROJECTS PAGINATION
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENT REFERENCES
    // =====================================

    const grid = document.getElementById(
        "video-editing-grid"
    );

    const pagination = document.getElementById(
        "video-editing-pagination"
    );

    const prevButton = document.getElementById(
        "video-prev-page"
    );

    const nextButton = document.getElementById(
        "video-next-page"
    );

    const pageNumbers = document.getElementById(
        "video-page-numbers"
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
    // VIDEO CARDS
    // =====================================

    // Select ALL direct child elements.
    // This includes both <a> and <div> cards.
    const videos = Array.from(grid.children);

    // Stop if there are no video cards
    if (videos.length === 0) {
        pagination.hidden = true;
        return;
    }

    // =====================================
    // PAGINATION SETTINGS
    // =====================================

    const itemsPerPage = 3;

    const totalPages = Math.ceil(
        videos.length / itemsPerPage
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

        const startIndex =
            (currentPage - 1) * itemsPerPage;

        const endIndex =
            startIndex + itemsPerPage;

        // Show only the videos belonging to this page
        videos.forEach((video, index) => {

            const isVisible =
                index >= startIndex &&
                index < endIndex;

            // Hide videos outside the current page
            video.style.display = isVisible ? "" : "none";

            video.setAttribute(
                "aria-hidden",
                String(!isVisible)
            );

        });

        // Update navigation button states
        prevButton.disabled = currentPage === 1;

        nextButton.disabled =
            currentPage === totalPages;

        // Update page numbers
        renderPageNumbers();

    }

    // =====================================
    // GENERATE PAGE NUMBERS
    // =====================================

    function renderPageNumbers() {

        // Clear existing page numbers
        pageNumbers.replaceChildren();

        // Generate one button for each page
        for (
            let page = 1;
            page <= totalPages;
            page++
        ) {

            const button = document.createElement("button");

            button.type = "button";

            button.textContent = page;

            button.className = "pagination-btn";

            button.setAttribute(
                "aria-label",
                `Video editing page ${page}`
            );

            // Highlight selected page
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

        if (currentPage > 1) {
            showPage(currentPage - 1);
        }

    });

    // =====================================
    // NEXT PAGE
    // =====================================

    nextButton.addEventListener("click", () => {

        if (currentPage < totalPages) {
            showPage(currentPage + 1);
        }

    });

    // =====================================
    // INITIALIZE PAGINATION
    // =====================================

    // Hide pagination when only one page exists
    pagination.hidden = totalPages <= 1;

    // Display the first page
    showPage(1);

});
