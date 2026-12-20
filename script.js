// Get all slides
let slides = document.querySelectorAll(".slide");

// Get buttons
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");

// Get slide number
let slideNumber = document.getElementById("slideNumber");

// Starting slide
let currentSlide = 0;

// Show Slide Function
function showSlide(index) {

    // Hide all slides
    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    // Show current slide
    slides[index].classList.add("active");

    // Update slide number
    slideNumber.textContent =
        (index + 1) + " / " + slides.length;

    // Disable buttons
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
}

// Next Button
nextBtn.addEventListener("click", function() {

    if (currentSlide < slides.length - 1) {

        currentSlide++;

        showSlide(currentSlide);
    }

});

// Previous Button
prevBtn.addEventListener("click", function() {

    if (currentSlide > 0) {

        currentSlide--;

        showSlide(currentSlide);
    }

});

// Keyboard Navigation
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight" &&
        currentSlide < slides.length - 1) {

        currentSlide++;

        showSlide(currentSlide);
    }

    if (event.key === "ArrowLeft" &&
        currentSlide > 0) {

        currentSlide--;

        showSlide(currentSlide);
    }

});

// Start Presentation
showSlide(currentSlide);
