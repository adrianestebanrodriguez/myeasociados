// Custom Cursor Logic
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows instantly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay (animation usually handled by CSS transition, 
    // but updating position needs JS)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Mobile Menu
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars-staggered');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars-staggered');
    }
});

// Close menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars-staggered');
    });
});

// Scroll Reveal Animation (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Select elements to animate
const scrollElements = document.querySelectorAll('.problem-card, .service-row, .cta-container, .hero-content');

// Initial styles for scroll elements
scrollElements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
    observer.observe(el);
});

// Tilt Effect for Cards
const cards = document.querySelectorAll('.problem-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// Glitch Text Effect for Hero Title
const glitchText = document.querySelector('.glitch-text');
const originalText = glitchText.getAttribute('data-text');
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%^&*';

function randomChar() {
    return chars[Math.floor(Math.random() * chars.length)];
}

let glitchInterval;

glitchText.addEventListener('mouseover', () => {
    let iteration = 0;

    clearInterval(glitchInterval);

    glitchInterval = setInterval(() => {
        glitchText.innerText = originalText
            .split("")
            .map((letter, index) => {
                if (index < iteration) {
                    return originalText[index];
                }
                return randomChar();
            })
            .join("");

        if (iteration >= originalText.length) {
            clearInterval(glitchInterval);
        }

        iteration += 1 / 3;
    }, 30);
});

// Quiz Logic
function scrollToQuiz() {
    document.getElementById('quiz-anchor').scrollIntoView({ behavior: 'smooth' });
}

function checkAnswer(isCorrect) {
    const result = document.getElementById('quiz-result');
    const content = document.getElementById('quiz-content');

    // Always show "Incorrect/Risk" to drive urgency (Obsessive Curiosity)
    // Even if they get it "right", we frame it as "That's important, BUT..."

    content.style.display = 'none';
    result.style.display = 'block';

    if (isCorrect) {
        result.innerHTML = `<i class="fa-solid fa-check"></i> CORRECTO, PERO INSUFICIENTE. <br>Ese es solo 1 de los 50 puntos críticos. <br><br> <a href="https://wa.me/573017111544?text=Hice%20el%20test%20y%20quiero%20saber%20el%20resto." class="btn btn-primary" style="margin-top:10px; font-size:0.9rem">VER LOS OTROS 49 PUNTOS</a>`;
        result.style.background = '#ecfdf5'; // Light green
        result.style.color = '#065f46';
    } else {
        result.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> INCORRECTO. <br>Si fallas esto, tu planta es vulnerable a cierre INMEDIATO. <br><br> <a href="https://wa.me/573017111544?text=Fall%C3%A9%20el%20test%20y%20necesito%20ayuda%20urgente." class="btn btn-primary" style="margin-top:10px; font-size:0.9rem">SOLICITAR BLINDAJE DE EMERGENCIA</a>`;
    }
}
