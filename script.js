// Dark Mode Feature
const darkBtn = document.getElementById('darkBtn');
darkBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
        darkBtn.textContent = '☀️ Light Mode';
    } else {
        darkBtn.textContent = '🌙 Dark Mode';
    }
});

// Mobile Menu Feature
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('show');
});

// Contact Form Feature
const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your message has been sent to Abubakar Anas.');
    form.reset();
});