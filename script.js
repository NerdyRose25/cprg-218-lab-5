// ===== Mobile Navigation Toggle =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Close menu when clicking a link (mobile UX improvement)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});


// ===== Surprise Design Feature =====
// Create a button dynamically under the gallery
const gallerySection = document.querySelector('.featured-designs');
if (gallerySection) {
    const surpriseBtn = document.createElement('button');
    surpriseBtn.textContent = '🎁 Surprise Me!';
    surpriseBtn.classList.add('btn');
    surpriseBtn.style.marginTop = '1rem';
    gallerySection.appendChild(surpriseBtn);

    // Array of alternative image sources
    const surpriseImages = [
        'Assets/pexels-mart-production-8801128.jpg',
        'Assets/pexels-googledeepmind-25626509.jpg',
        'Assets/pexels-anniroenkae-2156881.jpg'
    ];

    surpriseBtn.addEventListener('click', () => {
        const galleryImgs = document.querySelectorAll('.design-gallery img');
        if (galleryImgs.length > 0) {
            const randomImg = surpriseImages[Math.floor(Math.random() * surpriseImages.length)];
            const targetImg = galleryImgs[Math.floor(Math.random() * galleryImgs.length)];
            targetImg.src = randomImg;
            targetImg.alt = 'Surprise design reveal!';
        }
    });
}