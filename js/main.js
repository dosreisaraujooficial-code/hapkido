// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

// Intersection Observer para animações ao rolar a página
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observar todos os elementos com classes de animação
document.addEventListener('DOMContentLoaded', () => {
    const scrollElements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-right, .scroll-reveal-bottom, ' +
        '.scroll-reveal-bottom-delay-1, .scroll-reveal-bottom-delay-2, ' +
        '.scroll-reveal-bottom-delay-3, .scroll-reveal-bottom-delay-4'
    );

    scrollElements.forEach(el => {
        // Define o estado inicial baseado na classe
        if (el.classList.contains('scroll-reveal')) {
            el.style.transform = 'translateX(-50px)';
        } else if (el.classList.contains('scroll-reveal-right')) {
            el.style.transform = 'translateX(50px)';
        } else if (el.classList.contains('scroll-reveal-bottom') ||
                   el.classList.contains('scroll-reveal-bottom-delay-1') ||
                   el.classList.contains('scroll-reveal-bottom-delay-2') ||
                   el.classList.contains('scroll-reveal-bottom-delay-3') ||
                   el.classList.contains('scroll-reveal-bottom-delay-4')) {
            el.style.transform = 'translateY(50px)';
        }
        
        observer.observe(el);
    });
});

// ========================================
// SMOOTH SCROLL PARA NAVEGAÇÃO
// ========================================

// Scroll suave para todos os links âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// ANIMAÇÃO DO BOTÃO CTA
// ========================================

// Adiciona efeito de pulse ao botão CTA
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    setInterval(() => {
        ctaButton.style.animation = 'none';
        setTimeout(() => {
            ctaButton.style.animation = 'pulse 2s ease-in-out';
        }, 10);
    }, 5000);
}

// ========================================
// ANIMAÇÃO DOS CARDS DE TÉCNICAS
// ========================================

// Adiciona interatividade aos cards de técnicas
document.querySelectorAll('.tecnica-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transition = 'all 0.4s ease';
    });
});

// ========================================
// ANIMAÇÃO DO CARD DE PREÇO
// ========================================

const precoCard = document.querySelector('.preco-card');
if (precoCard) {
    // Efeito de brilho ao passar o mouse
    precoCard.addEventListener('mousemove', (e) => {
        const rect = precoCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        precoCard.style.setProperty('--mouse-x', `${x}px`);
        precoCard.style.setProperty('--mouse-y', `${y}px`);
    });
}

// ========================================
// PARALLAX EFFECT NO HERO
// ========================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection && scrolled < window.innerHeight) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ========================================
// ANIMAÇÃO DOS ÍCONES DE HORÁRIO
// ========================================

document.querySelectorAll('.horario-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.horario-icon');
        icon.style.transform = 'rotate(360deg) scale(1.1)';
    });

    item.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.horario-icon');
        icon.style.transform = 'rotate(0deg) scale(1)';
    });
});

// ========================================
// LAZY LOADING PARA IMAGENS
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// TRACKING DE SCROLL PARA INDICADOR
// ========================================

const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// ========================================
// PREVENÇÃO DE SCROLL JANK
// ========================================

// Otimiza performance de scroll
let ticking = false;
let lastScrollY = window.pageYOffset;

window.addEventListener('scroll', () => {
    lastScrollY = window.pageYOffset;
    
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Qualquer animação baseada em scroll vai aqui
            ticking = false;
        });
        ticking = true;
    }
});

// ========================================
// ANIMAÇÃO DE ENTRADA DO FOOTER
// ========================================

const footerSection = document.querySelector('.footer-section');
if (footerSection) {
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                footerSection.style.animation = 'fadeIn 1s ease';
            }
        });
    }, { threshold: 0.2 });

    footerObserver.observe(footerSection);
}

// ========================================
// ADICIONA ANIMAÇÃO CSS PARA PULSE
// ========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
            box-shadow: 0 10px 30px rgba(220, 38, 38, 0.3);
        }
        50% {
            transform: scale(1.05);
            box-shadow: 0 15px 40px rgba(220, 38, 38, 0.5);
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// LOG DE INICIALIZAÇÃO
// ========================================

console.log('🥋 Instituto Hapkido - Site carregado com sucesso!');
console.log('✨ Animações ativadas');
console.log('📱 Responsividade configurada');

// ========================================
// EVENTO DE CARREGAMENTO COMPLETO
// ========================================

window.addEventListener('load', () => {
    // Remove qualquer loading screen se existir
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }

    // Adiciona classe de carregado ao body
    document.body.classList.add('loaded');
    
    console.log('✅ Página totalmente carregada');
});