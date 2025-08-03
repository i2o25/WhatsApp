// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Smooth scrolling for anchor links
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

// Scroll animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    handleScrollAnimations();
});

window.addEventListener('scroll', handleScrollAnimations);

// Add some interactive hover effects
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotateY(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateY(0deg)';
    });
});

// Pricing card hover effects
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Flag hover effects with country names
const countryNames = {
    'flag-sa': 'السعودية',
    'flag-ae': 'الإمارات العربية المتحدة',
    'flag-eg': 'مصر',
    'flag-kw': 'الكويت',
    'flag-jo': 'الأردن',
    'flag-lb': 'لبنان',
    'flag-iq': 'العراق',
    'flag-ma': 'المغرب',
    'flag-dz': 'الجزائر',
    'flag-ly': 'ليبيا',
    'flag-om': 'عُمان',
    'flag-ye': 'اليمن',
    'flag-de': 'ألمانيا',
    'flag-fr': 'فرنسا',
    'flag-gb': 'المملكة المتحدة',
    'flag-it': 'إيطاليا',
    'flag-es': 'إسبانيا',
    'flag-nl': 'هولندا',
    'flag-se': 'السويد',
    'flag-ch': 'سويسرا',
    'flag-us': 'الولايات المتحدة الأمريكية'
};

document.querySelectorAll('.flag').forEach(flag => {
    flag.addEventListener('mouseenter', function() {
        const flagClass = Array.from(this.classList).find(cls => cls.startsWith('flag-'));
        if (countryNames[flagClass]) {
            // Create tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'flag-tooltip';
            tooltip.textContent = countryNames[flagClass];
            tooltip.style.cssText = `
                position: absolute;
                top: -35px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 5px 10px;
                border-radius: 4px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
            `;
            this.appendChild(tooltip);
        }
    });
    
    flag.addEventListener('mouseleave', function() {
        const tooltip = this.querySelector('.flag-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });
});