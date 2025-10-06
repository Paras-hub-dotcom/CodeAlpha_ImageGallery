document.addEventListener('DOMContentLoaded', function () {
    // Initialize Animate on Scroll
    AOS.init({
        duration: 800,
        once: true
    });

    // --- Gallery Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Set active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            galleryItems.forEach(item => {
                item.classList.add('hide');
                if (filter === 'all' || item.dataset.category === filter) {
                    // Use a timeout to allow the 'hide' class to apply before removing it
                    setTimeout(() => {
                        item.classList.remove('hide');
                    }, 10);
                }
            });
        });
    });

    // --- Bootstrap Modal Lightbox Logic ---
    const galleryModal = new bootstrap.Modal(document.getElementById('galleryModal'));
    const modalImage = document.querySelector('.modal-img');
    const modalCaption = document.getElementById('modalCaption');
    let currentImageIndex;
    let visibleItems = [];

    galleryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Update visibleItems array based on current filter
            visibleItems = Array.from(galleryItems).filter(i => !i.classList.contains('hide'));
            
            // Find the index of the clicked item in the visibleItems array
            currentImageIndex = visibleItems.indexOf(item);
            
            updateModalContent(item);
            galleryModal.show();
        });
    });

    function updateModalContent(item) {
        const image = item.querySelector('img');
        const title = item.querySelector('.gallery-title');
        modalImage.src = image.src;
        modalImage.alt = image.alt;
        modalCaption.textContent = title.textContent;
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % visibleItems.length;
        updateModalContent(visibleItems[currentImageIndex]);
    }
    
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + visibleItems.length) % visibleItems.length;
        updateModalContent(visibleItems[currentImageIndex]);
    }

    document.querySelector('.modal-next').addEventListener('click', showNextImage);
    document.querySelector('.modal-prev').addEventListener('click', showPrevImage);
    
    // Keyboard navigation for modal
    document.addEventListener('keydown', e => {
        if (document.body.classList.contains('modal-open')) {
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });


    // --- Bootstrap Form Validation ---
    (function () {
        'use strict'
        var forms = document.querySelectorAll('.needs-validation')
        Array.prototype.slice.call(forms)
            .forEach(function (form) {
                form.addEventListener('submit', function (event) {
                    if (!form.checkValidity()) {
                        event.preventDefault()
                        event.stopPropagation()
                    }
                    form.classList.add('was-validated')
                }, false)
            })
    })()

});