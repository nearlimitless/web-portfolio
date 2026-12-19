
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');

    function openImage(event, imageSrc) {
        event.preventDefault();

        modalImage.src = imageSrc;
        imageModal.showModal();
    }

    function closeImage() {
        imageModal.close();
    }

    // Close when clicking outside the image
    imageModal.addEventListener('click', (event) => {
        const rect = imageModal.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            closeImage();
        }
    });
