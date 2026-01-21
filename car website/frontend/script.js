// Toggle mobile menu
document.getElementById('menu-toggle').addEventListener('click', function () {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Contact form validation
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
});

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const formMessage = document.getElementById('formMessage').value.trim();
