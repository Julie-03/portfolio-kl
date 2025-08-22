// Smooth scrolling for navigation links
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

// Active navigation link highlighting
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Hero background slideshow
const heroBackgrounds = [
    'linear-gradient(135deg, rgba(255, 107, 71, 0.8) 0%, rgba(255, 87, 87, 0.6) 25%, rgba(74, 144, 226, 0.6) 50%, rgba(138, 43, 226, 0.8) 100%)',
    'linear-gradient(135deg, rgba(74, 144, 226, 0.8) 0%, rgba(138, 43, 226, 0.6) 25%, rgba(255, 107, 71, 0.6) 50%, rgba(255, 87, 87, 0.8) 100%)',
    'linear-gradient(135deg, rgba(138, 43, 226, 0.8) 0%, rgba(255, 107, 71, 0.6) 25%, rgba(74, 144, 226, 0.6) 50%, rgba(255, 87, 87, 0.8) 100%)'
];

let currentBgIndex = 0;
const heroBackground = document.querySelector('.hero-background');

function changeHeroBackground() {
    currentBgIndex = (currentBgIndex + 1) % heroBackgrounds.length;
    heroBackground.style.background = heroBackgrounds[currentBgIndex] + ', url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><rect fill="%23000" width="1920" height="1080"/><circle cx="960" cy="540" r="400" fill="%23ff6b47" opacity="0.1"/><circle cx="1200" cy="300" r="200" fill="%2374b9f0" opacity="0.1"/><circle cx="600" cy="800" r="150" fill="%23a855f7" opacity="0.1"/></svg>\') center/cover';
}

// Hero navigation arrows
document.querySelector('.nav-prev').addEventListener('click', () => {
    currentBgIndex = currentBgIndex === 0 ? heroBackgrounds.length - 1 : currentBgIndex - 1;
    heroBackground.style.background = heroBackgrounds[currentBgIndex] + ', url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><rect fill="%23000" width="1920" height="1080"/><circle cx="960" cy="540" r="400" fill="%23ff6b47" opacity="0.1"/><circle cx="1200" cy="300" r="200" fill="%2374b9f0" opacity="0.1"/><circle cx="600" cy="800" r="150" fill="%23a855f7" opacity="0.1"/></svg>\') center/cover';
});

document.querySelector('.nav-next').addEventListener('click', () => {
    changeHeroBackground();
});

// Auto-change hero background every 8 seconds
setInterval(changeHeroBackground, 8000);

// Portfolio slider functionality
let currentSlide = 0;
const portfolioTrack = document.getElementById('portfolioTrack');
const portfolioCards = document.querySelectorAll('.portfolio-card');
const totalCards = portfolioCards.length;

function moveSlider() {
    currentSlide = (currentSlide + 1) % totalCards;
    const translateX = -currentSlide * (350 + 32); // card width + margin
    portfolioTrack.style.transform = `translateX(${translateX}px)`;
}

// Auto-slide every 4 seconds
let autoSlideInterval = setInterval(moveSlider, 4000);

// Pause auto-slide on hover
const portfolioSlider = document.querySelector('.portfolio-slider');

portfolioSlider.addEventListener('mouseenter', () => {
    clearInterval(autoSlideInterval);
});

portfolioSlider.addEventListener('mouseleave', () => {
    autoSlideInterval = setInterval(moveSlider, 4000);
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData.entries());
    
    // Simulate form submission
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    submitBtn.style.background = 'linear-gradient(45deg, #666, #999)';
    
    setTimeout(() => {
        alert('Thank you for your message! I\'ll get back to you soon.');
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = 'linear-gradient(45deg, #ff6b47, #ff5757)';
    }, 2000);
});

// Skill card enhanced hover effects
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.05)';
        this.style.boxShadow = '0 20px 50px rgba(255, 107, 71, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'none';
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.borderBottom = '1px solid rgba(255, 107, 71, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
    }
});

// Intersection Observer for entrance animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('skills')) {
                // Animate skill cards with stagger effect
                const skillCards = entry.target.querySelectorAll('.skill-card');
                skillCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                        card.style.transition = 'all 0.6s ease';
                    }, index * 100);
                });
            } else if (entry.target.classList.contains('about')) {
                // Animate about stats
                const statItems = entry.target.querySelectorAll('.stat-item');
                statItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                        item.style.transition = 'all 0.6s ease';
                    }, index * 150);
                });
            } else if (entry.target.classList.contains('blog')) {
                // Animate blog cards
                const blogCards = entry.target.querySelectorAll('.blog-card');
                blogCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                        card.style.transition = 'all 0.6s ease';
                    }, index * 100);
                });
            } else {
                // Default animation for other sections
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            }
        }
    });
}, observerOptions);

// Initialize hidden elements for animation
document.addEventListener('DOMContentLoaded', () => {
    // Hide skill cards initially
    document.querySelectorAll('.skill-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
    });
    
    // Hide stat items initially
    document.querySelectorAll('.stat-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
    });
    
    // Hide blog cards initially
    document.querySelectorAll('.blog-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
    });
});

// Observe all sections for animations
document.querySelectorAll('.about, .skills, .portfolio, .blog, .contact').forEach(section => {
    observer.observe(section);
});

// Search functionality (basic implementation)
document.querySelector('.search-icon').addEventListener('click', () => {
    const searchTerm = prompt('What are you looking for?');
    if (searchTerm) {
        // Simple search implementation - scroll to relevant section
        const searchLower = searchTerm.toLowerCase();
        if (searchLower.includes('skill') || searchLower.includes('tech')) {
            document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' });
        } else if (searchLower.includes('work') || searchLower.includes('project') || searchLower.includes('portfolio')) {
            document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' });
        } else if (searchLower.includes('contact') || searchLower.includes('hire') || searchLower.includes('email')) {
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
        } else if (searchLower.includes('about') || searchLower.includes('bio')) {
            document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
        } else if (searchLower.includes('blog') || searchLower.includes('article') || searchLower.includes('post')) {
            document.querySelector('#blog').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Try searching for: skills, portfolio, about, blog, or contact');
        }
    }
});

// Enhanced portfolio card interactions
document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Pause auto-sliding when hovering over a specific card
        clearInterval(autoSlideInterval);
        
        // Add glow effect
        this.style.boxShadow = '0 25px 50px rgba(255, 107, 71, 0.3)';
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        // Resume auto-sliding
        autoSlideInterval = setInterval(moveSlider, 4000);
        
        // Remove enhanced effects
        this.style.boxShadow = '0 20px 40px rgba(255, 107, 71, 0.2)';
        this.style.transform = 'translateY(-10px) scale(1)';
    });
});

// Blog card click functionality
document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('h3').textContent;
        alert(`Opening blog post: "${title}"\n\nThis would typically navigate to the full blog post.`);
    });
    
    // Add cursor pointer styling
    card.style.cursor = 'pointer';
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroBackground = document.querySelector('.hero-background');
    
    // Only apply parallax if hero is visible
    if (scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add typing effect to hero text
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

