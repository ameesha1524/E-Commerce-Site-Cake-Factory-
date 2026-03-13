
document.getElementById("shopNow").addEventListener("click", function() {
       window.location.href = "shop.html";
   });
   
   
// Smooth Scroll for Navigation Links
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        if (this.getAttribute('href').startsWith("#")) {
            event.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Fade-in Effect when Page Loads
document.addEventListener("DOMContentLoaded", function() {
    document.querySelector(".text-container").style.opacity = "1";
});


