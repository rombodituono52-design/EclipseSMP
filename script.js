// ==================== SMOOTH SCROLL & NAVBAR ==================== 
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scroll function
function scrollTo(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== NAVBAR BACKGROUND ON SCROLL ====================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 8px 32px rgba(100, 200, 255, 0.2)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    }
});

// ==================== COUNTER ANIMATION ====================
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Trigger animations when stats section is visible
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(element => {
                const target = parseInt(element.getAttribute('data-target'));
                animateCounter(element, target);
            });
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats');
if (statsSection) {
    observer.observe(statsSection);
}

// ==================== LAZY LOAD SECTIONS ====================
const sections = document.querySelectorAll('section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease';
    sectionObserver.observe(section);
});

// ==================== FORM VALIDATION & SUBMISSION ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[placeholder="Il tuo nome"]').value;
        const email = contactForm.querySelector('input[placeholder="Il tuo email"]').value;
        const subject = contactForm.querySelector('input[placeholder="Oggetto"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Validazione email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('❌ Email non valida!', 'error');
            return;
        }

        // Simulazione invio
        const submitButton = contactForm.querySelector('button');
        const originalText = submitButton.textContent;
        submitButton.textContent = '📤 Invio in corso...';
        submitButton.disabled = true;

        setTimeout(() => {
            showNotification('✅ Messaggio inviato con successo!', 'success');
            contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 1500);
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 9999;
        animation: slideInNotif 0.3s ease;
        ${type === 'success' ? 'background: linear-gradient(135deg, #00cc88 0%, #00ff99 100%); color: #000;' : ''}
        ${type === 'error' ? 'background: linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%); color: #000;' : ''}
        ${type === 'info' ? 'background: linear-gradient(135deg, #64c8ff 0%, #00d9ff 100%); color: #000;' : ''}
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutNotif 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Aggiungi stili per le notifiche
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInNotif {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutNotif {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// ==================== MODAL SYSTEM ====================
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

function openModal(title, text) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalText').textContent = text;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Service cards click
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').textContent;
        const description = card.querySelector('p').textContent;
        openModal(title, description);
    });
});

// ==================== PARALLAX EFFECT ====================
let ticking = false;

function updateParallax() {
    const scrollY = window.scrollY;
    const elements = document.querySelectorAll('[data-parallax]');
    
    elements.forEach(element => {
        const speed = element.getAttribute('data-parallax') || 0.5;
        element.style.transform = `translateY(${scrollY * speed}px)`;
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// ==================== TYPING EFFECT ====================
function typeEffect(element, text, speed = 100) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ==================== SCROLL ANIMATIONS ====================
const observerScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.8s ease forwards';
            observerScroll.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

// Applica animazioni ai vari elementi
document.querySelectorAll('.team-card, .portfolio-item, .service-card').forEach(el => {
    el.style.opacity = '0';
    observerScroll.observe(el);
});

// ==================== MOUSE MOVE EFFECT ====================
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    
    const animatedBox = document.querySelector('.animated-box');
    if (animatedBox) {
        animatedBox.style.transform = `perspective(1000px) rotateX(${moveY}deg) rotateY(${moveX}deg)`;
    }
});

// ==================== PORTFOLIO LIGHTBOX ====================
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        const title = item.querySelector('h3').textContent;
        const description = item.querySelector('p').textContent;
        openModal(title, description);
    });
});

// ==================== TEXT SCRAMBLE EFFECT ====================
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }
    
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => {
            this.resolve = resolve;
        });
        
        this.queue = [];
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end, char: '' });
        }
        
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    
    update() {
        let output = '';
        let complete = 0;
        for (let i = 0, n = this.queue.length; i < n; i++) {
            const item = this.queue[i];
            if (this.frame >= item.end) {
                complete++;
                output += item.to;
            } else if (this.frame >= item.start) {
                const randomChar = this.chars[Math.floor(Math.random() * this.chars.length)];
                output += randomChar;
            } else {
                output += item.from;
            }
        }
        this.el.innerText = output;
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
}

// ==================== ACTIVE NAV INDICATOR ====================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#64c8ff';
        } else {
            link.style.color = '#fff';
        }
    });
});

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'none';
        setTimeout(() => {
            const words = heroTitle.querySelectorAll('.word');
            words.forEach((word, index) => {
                word.style.animation = `slideInUp 0.8s ease ${index * 0.2}s forwards`;
            });
        }, 100);
    }
});

// ==================== EASTER EGG ====================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    showNotification('🎉 Easter Egg Attivato! 🎮', 'success');
    document.body.style.filter = 'hue-rotate(360deg)';
    
    setTimeout(() => {
        document.body.style.transition = 'filter 2s ease';
        document.body.style.filter = 'hue-rotate(0deg)';
    }, 500);
}

// ==================== PERFORMANCE MONITOR ====================
if (window.performance && window.performance.memory) {
    console.log('💾 Memory Usage:', {
        usedJSHeapSize: (window.performance.memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB',
        totalJSHeapSize: (window.performance.memory.totalJSHeapSize / 1048576).toFixed(2) + ' MB'
    });
}

// ==================== CONSOLE WELCOME MESSAGE ====================
console.log('%c🚀 Benvenuto su Strabbilintt!', 'font-size: 20px; color: #64c8ff; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cAgenzia Digitale Futuristica 🌟', 'font-size: 16px; color: #ff00ff; font-weight: bold;');
console.log('%cPer l\'easter egg, prova il Konami Code! ↑ ↑ ↓ ↓ ← → ← → B A', 'font-size: 12px; color: #00ffff;');

// ==================== INTERSECTION OBSERVER ANIMATIONS ====================
const animationElements = document.querySelectorAll('[data-animate]');

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const animationType = entry.target.getAttribute('data-animate');
            entry.target.style.animation = `${animationType} 0.8s ease forwards`;
            animationObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

animationElements.forEach(el => animationObserver.observe(el));

// ==================== AUTO REFRESH PARTICLES ====================
function createParticles() {
    const particlesContainer = document.querySelector('.hero');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(100, 200, 255, ${Math.random() * 0.5 + 0.5});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 5 + 5}s linear infinite;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Aggiungi animazione particle
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatParticle {
        0% {
            opacity: 0;
            transform: translateY(0) translateX(0);
        }
        50% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) translateX(${Math.random() * 50 - 25}px);
        }
    }
`;
document.head.appendChild(particleStyle);

createParticles();

// ==================== ADVANCED TILT EFFECT ====================
function initTilt() {
    const elements = document.querySelectorAll('[data-tilt]');
    elements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

initTilt();

console.log('%c✨ Sito caricato al 100%!', 'color: #00ff99; font-weight: bold; font-size: 14px;');