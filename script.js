// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.onscroll = function () {
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
    } else {
        // Only remove 'nav-scrolled' if we are on the index.html (where the hero-bg is present)
        // For other pages, the navbar should always be scrolled
        if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
            navbar.classList.remove('nav-scrolled');
        }
    }
};

// Immediately apply scrolled class if not on the home page (where hero-bg exists)
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname !== '/' && !window.location.pathname.includes('index.html')) {
        navbar.classList.add('nav-scrolled');
    }
});