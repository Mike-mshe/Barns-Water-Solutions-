/**
 * carousel.js
 * Handles the logic for the projects image carousel
 */

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.dot');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');
    const slideInterval = 4000; // Automatic slide every 4 seconds (between your requested 3-5s)
    let currentSlide = 0;
    let autoSlideTimer;

    // --- Core Functions ---

    /** Shows a specific slide index */
    function showSlide(index) {
        // Wrap around logic
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Update active classes
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });

        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    /** Advances to the next slide */
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    /** Resets the automatic sliding timer */
    function startAutoSlide() {
        // Clear any existing timer
        clearInterval(autoSlideTimer); 
        // Set a new timer
        autoSlideTimer = setInterval(nextSlide, slideInterval);
    }

    // --- Event Listeners and Initialization ---

    // 1. Arrow Controls
    prevButton.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        startAutoSlide(); // Reset timer on manual interaction
    });

    nextButton.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        startAutoSlide(); // Reset timer on manual interaction
    });

    // 2. Dot Indicators
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.slideIndex);
            showSlide(index);
            startAutoSlide(); // Reset timer on manual interaction
        });
    });

    // 3. Start Carousel
    showSlide(currentSlide); // Initialize first slide
    startAutoSlide();        // Start automatic cycling
});