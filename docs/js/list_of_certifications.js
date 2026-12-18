// =========================================
// CERTIFICATIONS PAGINATION
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENT REFERENCES
    // =====================================

    const grid = document.getElementById(
        "certifications-grid"
    );

    const pagination = document.getElementById(
        "certifications-pagination"
    );

    const prevButton = document.getElementById(
        "certifications-prev-page"
    );

    const nextButton = document.getElementById(
        "certifications-next-page"
    );

    const pageNumbers = document.getElementById(
        "certifications-page-numbers"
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
    // CERTIFICATE CARDS
    // =====================================

    const certificates = Array.from(
        grid.querySelectorAll(":scope > a")
    );

    // =====================================
    // PAGINATION SETTINGS
    // =====================================

    const itemsPerPage = 3;

    const totalPages = Math.max(
        1,
        Math.ceil(certificates.length / itemsPerPage)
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

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        // Show or hide certificate cards
        certificates.forEach((certificate, index) => {

            const isVisible =
                index >= startIndex &&
                index < endIndex;

            certificate.classList.toggle(
                "pagination-hidden",
                !isVisible
            );

        });

        // Update navigation button states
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

        // Generate one button for each page
        for (let page = 1; page <= totalPages; page++) {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = page;
            button.className = "pagination-btn";

            button.setAttribute(
                "aria-label",
                `Certifications page ${page}`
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

    // Hide pagination when only one page exists
    pagination.hidden = totalPages <= 1;

    // Display the first page
    showPage(1);

});