document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("creative-works-grid");
    const pageNumbersEl = document.getElementById("creative-page-numbers");
    const prevBtn = document.getElementById("creative-prev-page");
    const nextBtn = document.getElementById("creative-next-page");

    if (!grid) return;

    const itemsPerPage = 3;
    let currentPage = 1;

    const creativeWorks = [
        {
            number: "01",
            tag: "video / edit",
            title: "video_edit_01",
            meta: "[video] [edit]",
            image: "./public/images/video-01.jpg",
            alt: "Creative Work 01 Preview",
            href: "./public/images/video-01.jpg",
            previewOnClick: true,
        },
        {
            number: "02",
            tag: "null / void",
            title: "null / void",
            meta: "[null] [void]",
            image: "",
            alt: "Upcoming Creative Work",
            href: "#",
            previewOnClick: false,
        },
        {
            number: "03",
            tag: "null / void",
            title: "null / void",
            meta: "[null] [void]",
            image: "",
            alt: "Upcoming Creative Work",
            href: "#",
            previewOnClick: false,
        },
    ];

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function createCard(item) {
        const link = document.createElement("a");
        link.href = item.href;
        link.className =
            "group relative aspect-video bg-[#161a23]/80 border border-slate-700/50 hover:border-purple-400/60 transition-colors duration-200 flex flex-col justify-between p-4 cursor-pointer overflow-hidden";

        if (item.previewOnClick && typeof window.openImage === "function") {
            link.addEventListener("click", (event) => {
                window.openImage(event, item.href);
            });
        } else if (item.href === "#") {
            link.addEventListener("click", (event) => {
                event.preventDefault();
            });
        }

        const mediaHtml = item.image
            ? `
                <div class="absolute inset-0 p-2">
                    <img
                        src="${escapeHtml(item.image)}"
                        alt="${escapeHtml(item.alt)}"
                        class="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div class="absolute inset-2 bg-[#12151c]/40 group-hover:bg-[#12151c]/20 transition-colors duration-300"></div>
                </div>
            `
            : `
                <div class="absolute inset-0 flex items-center justify-center">
                    <div class="w-10 h-10 border border-slate-600/60 group-hover:border-purple-400/80 bg-[#12151c]/80 flex items-center justify-center transition-colors duration-200">
                        <svg class="w-4 h-4 text-slate-300 group-hover:text-purple-300 fill-current transition-colors duration-200" viewBox="0 0 24 24">
                            <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"></path>
                        </svg>
                    </div>
                </div>
            `;

        link.innerHTML = `
            <div class="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>${escapeHtml(item.number)}</span>
                <span>${escapeHtml(item.tag)}</span>
            </div>
            ${mediaHtml}
            <div class="relative z-10 flex items-center justify-between gap-2">
                <span class="text-xs font-mono text-slate-300 group-hover:text-purple-300 transition-colors duration-200 truncate">
                    ${escapeHtml(item.title)}
                </span>
                <span class="text-[10px] font-mono text-slate-500 shrink-0">
                    ${escapeHtml(item.meta)}
                </span>
            </div>
        `;

        return link;
    }

    function renderPagination(totalPages) {
        if (!pageNumbersEl) return;

        pageNumbersEl.innerHTML = "";
        for (let page = 1; page <= totalPages; page += 1) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = String(page).padStart(2, "0");
            btn.className = `pagination-btn${page === currentPage ? " active" : ""}`;
            btn.setAttribute("aria-label", `Creative works page ${page}`);
            btn.addEventListener("click", () => {
                currentPage = page;
                render();
            });
            pageNumbersEl.appendChild(btn);
        }

        if (prevBtn) {
            prevBtn.disabled = currentPage <= 1;
            prevBtn.classList.toggle("disabled", currentPage <= 1);
        }

        if (nextBtn) {
            nextBtn.disabled = currentPage >= totalPages;
            nextBtn.classList.toggle("disabled", currentPage >= totalPages);
        }
    }

    function render() {
        const totalPages = Math.max(1, Math.ceil(creativeWorks.length / itemsPerPage));
        currentPage = Math.min(Math.max(1, currentPage), totalPages);

        const start = (currentPage - 1) * itemsPerPage;
        const pageItems = creativeWorks.slice(start, start + itemsPerPage);

        grid.innerHTML = "";
        pageItems.forEach((item) => {
            grid.appendChild(createCard(item));
        });

        renderPagination(totalPages);
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
                currentPage -= 1;
                render();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            const totalPages = Math.max(1, Math.ceil(creativeWorks.length / itemsPerPage));
            if (currentPage < totalPages) {
                currentPage += 1;
                render();
            }
        });
    }

    render();
});