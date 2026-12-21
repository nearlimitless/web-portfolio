
// ==========================================
// QA PROJECTS PAGINATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Get HTML elements
    const projectsGrid = document.getElementById("qa-projects-grid");
    const pagination = document.getElementById("qa-projects-pagination");
    const prevButton = document.getElementById("qa-prev-page");
    const nextButton = document.getElementById("qa-next-page");
    const pageNumbers = document.getElementById("qa-page-numbers");

    // Check if all required elements exist
    if (
        !projectsGrid ||
        !pagination ||
        !prevButton ||
        !nextButton ||
        !pageNumbers
    ) {
        return;
    }

    // Get all project cards inside the grid
    const projectCards = Array.from(projectsGrid.children).filter(
        (element) => element.tagName === "A"
    );

    // Pagination settings
    const projectsPerPage = 3;
    const totalPages = Math.ceil(projectCards.length / projectsPerPage);

    let currentPage = 1;

    // ==========================================
    // DISPLAY PROJECTS
    // ==========================================

    function displayProjects() {

        const startIndex = (currentPage - 1) * projectsPerPage;
        const endIndex = startIndex + projectsPerPage;

        projectCards.forEach((card, index) => {

            if (index >= startIndex && index < endIndex) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

        updatePagination();
    }

    // ==========================================
    // CREATE PAGE NUMBERS
    // ==========================================

    function createPageNumbers() {

        pageNumbers.innerHTML = "";

        for (let page = 1; page <= totalPages; page++) {

            const pageButton = document.createElement("button");

            pageButton.type = "button";
            pageButton.textContent = page;
            pageButton.className = "pagination-btn";

            pageButton.setAttribute(
                "aria-label",
                `Go to QA projects page ${page}`
            );

            pageButton.addEventListener("click", () => {

                currentPage = page;
                displayProjects();

            });

            pageNumbers.appendChild(pageButton);

        }

    }

    // ==========================================
    // UPDATE PAGINATION
    // ==========================================

    function updatePagination() {

        const numberButtons = pageNumbers.querySelectorAll("button");

        numberButtons.forEach((button, index) => {

            const isCurrentPage = index + 1 === currentPage;

            button.classList.toggle("active", isCurrentPage);

            button.setAttribute(
                "aria-current",
                isCurrentPage ? "page" : "false"
            );

        });

        // Disable Previous button on first page
        prevButton.disabled = currentPage === 1;

        // Disable Next button on last page
        nextButton.disabled = currentPage === totalPages;

    }

    // ==========================================
    // PREVIOUS PAGE
    // ==========================================

    prevButton.addEventListener("click", () => {

        if (currentPage > 1) {

            currentPage--;
            displayProjects();

        }

    });

    // ==========================================
    // NEXT PAGE
    // ==========================================

    nextButton.addEventListener("click", () => {

        if (currentPage < totalPages) {

            currentPage++;
            displayProjects();

        }

    });

    // ==========================================
    // INITIALIZE PAGINATION
    // ==========================================

    if (totalPages <= 1) {

        pagination.style.display = "none";

    } else {

        createPageNumbers();

    }

    // Start on page 1
    displayProjects();

});
