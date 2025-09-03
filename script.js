// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default anchor click behavior

        const targetId = this.getAttribute('href'); // Get the target section ID
        const targetElement = document.querySelector(targetId); // Select the target element

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust this value if your fixed header is taller
                behavior: 'smooth' // Smooth scroll effect
            });
        }
    });
});
