// Navigation Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
}));

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Highlight Active Nav Link on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Cursor Follower
const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Smoother animation using requestAnimationFrame
    requestAnimationFrame(() => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
});

// Expand cursor slightly on clickable elements
const clickables = document.querySelectorAll('a, button, .project-card, .contact-card');
clickables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorGlow.style.width = '500px';
        cursorGlow.style.height = '500px';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(138, 43, 226, 0.15) 0%, rgba(0, 245, 255, 0.05) 40%, rgba(11, 15, 26, 0) 70%)';
    });
    el.addEventListener('mouseleave', () => {
        cursorGlow.style.width = '400px';
        cursorGlow.style.height = '400px';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 245, 255, 0.15) 0%, rgba(138, 43, 226, 0.05) 40%, rgba(11, 15, 26, 0) 70%)';
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.section-reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;
    
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// Background Particles
const particlesContainer = document.getElementById('particles-container');
const particleCount = 50;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random properties
    const size = Math.random() * 3 + 1;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const opacity = Math.random() * 0.5 + 0.1;
    const animationDuration = Math.random() * 20 + 10;
    
    // Style particle
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background-color: ${Math.random() > 0.5 ? '#00F5FF' : '#8A2BE2'};
        border-radius: 50%;
        top: ${posY}%;
        left: ${posX}%;
        opacity: ${opacity};
        box-shadow: 0 0 ${size * 2}px ${particle.style.backgroundColor};
        animation: float-particle ${animationDuration}s linear infinite;
    `;
    
    particlesContainer.appendChild(particle);
}

// Add animation keyframes for particles dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes float-particle {
        0% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-50px) translateX(20px); }
        100% { transform: translateY(0) translateX(0); }
    }
`;
document.head.appendChild(style);
