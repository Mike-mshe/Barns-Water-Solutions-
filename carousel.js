/**
 * carousel.js
 * Handles the logic for the projects image carousel, including automatic sliding.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Select all necessary elements
    const slides = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.dot');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');
    
    // Configuration
    const slideInterval = 4000; // 4000 milliseconds = 4 seconds (Auto slide time)
    let currentSlide = 0;
    let autoSlideTimer;

    // --- Core Functions ---

    /** Shows a specific slide index */
    function showSlide(index) {
        // Wrap around logic (Go to the first slide if past the end, or the last slide if before the start)
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // 1. Hide all slides and deactivate all dots
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });

        // 2. Show the current slide and activate the corresponding dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    /** Advances to the next slide */
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    /** Resets the automatic sliding timer on user interaction */
    function startAutoSlide() {
        // Clear any existing timer to prevent slides from overlapping
        clearInterval(autoSlideTimer); 
        // Set a new timer to call nextSlide repeatedly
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
            // Get the slide index from the data-slide-index attribute in the HTML
            const index = parseInt(e.target.dataset.slideIndex);
            showSlide(index);
            startAutoSlide(); // Reset timer on manual interaction
        });
    });

    // 3. Initial Setup
    showSlide(currentSlide); // Ensure the first slide is visible when the page loads
    startAutoSlide();        // Start the automatic cycling 
});