// ===== SIGMA INTERACTIVITY =====

// Smooth scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Parallax effect no hero
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeader = document.querySelector('.hero-header');
    if (heroHeader) {
        heroHeader.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
    }
});

// Efeito de brilho nas imagens ao hover
const frameWrappers = document.querySelectorAll('.frame-wrapper');
frameWrappers.forEach(wrapper => {
    wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const shineEffect = wrapper.querySelector('.shine-effect');
        if (shineEffect) {
            shineEffect.style.setProperty('--mouse-x', `${x}px`);
        }
    });
});

// Efeito de rotate nos boxes de accent
const accentBox = document.querySelector('.accent-box');
if (accentBox) {
    document.addEventListener('mousemove', (e) => {
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;
        const moveX = (e.clientX + scrollX) * 0.02;
        const moveY = (e.clientY + scrollY) * 0.02;
        
        accentBox.style.transform = `translateX(-50%) rotateX(${moveY}deg) rotateY(${moveX}deg)`;
    });
}

// Intersection Observer para animações ao entrar na viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `${entry.target.dataset.animation || 'fade-in-up'} 0.8s ease-out forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos com class que devem ter animação
document.querySelectorAll('.testimonial-card, .foto-efeito-sigma').forEach(el => {
    el.dataset.animation = 'fade-in-up';
    observer.observe(el);
});

// Efeito de digitação no título (opcional)
function typeEffect(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';
    
    const timer = setInterval(() => {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
        } else {
            clearInterval(timer);
        }
    }, speed);
}

// Adicionar mais interatividade
const buttons = document.querySelectorAll('.btn-primary');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Cursor customizado (opcional)
const cursorFollow = () => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
};

// Console easter egg
console.log('%c⚔️ BEM-VINDO AO TEMPLO DO GEGEU ⚔️', 'font-size: 20px; color: #ffd700; font-weight: bold; text-shadow: 0 0 10px #ffd700;');
console.log('%cVocê está em um site com AURA SIGMA máxima', 'color: #00ffff; font-size: 14px;');
console.log('%cPrecisão Sobrenatural • Aura Garantida • Confiança Absoluta', 'color: #ff1744; font-size: 12px;');

// Adicionar evento para mobile
if (window.innerWidth <= 768) {
    // Remover alguns efeitos em mobile para melhor performance
    document.querySelectorAll('[style*="animation"]').forEach(el => {
        el.style.animationDuration = '0.5s';
    });
}

// Prevent layout shift
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    root.style.setProperty('--scrollbar-width', scrollbarWidth + 'px');
});
