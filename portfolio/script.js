// ==================== Mobile Menu Toggle ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ==================== Active Link Highlighting ====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== Scroll Animation ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill categories, achievement cards, and other elements
document.querySelectorAll('.skill-category, .achievement-card, .experience-details').forEach(el => {
    observer.observe(el);
});

// ==================== Form Handling ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Validate form
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Create mailto link
        const mailtoLink = `mailto:sindhu28shl@gmail.com?subject=Portfolio Contact from ${name}&body=Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Reset form
        setTimeout(() => {
            contactForm.reset();
        }, 500);
    });
}

// ==================== Smooth Animations on Scroll ====================
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.stat-card, .timeline-content, .skill-category');
    
    elements.forEach((element, index) => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition && !element.classList.contains('animated')) {
            element.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
            element.classList.add('animated');
        }
    });
};

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// ==================== Navbar Shadow on Scroll ====================
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ==================== Skill Tag Interaction ====================
const skillTags = document.querySelectorAll('.skill-tag');

skillTags.forEach(tag => {
    tag.addEventListener('click', () => {
        tag.style.transition = 'all 0.3s ease';
        tag.style.transform = 'scale(1.1)';
        
        setTimeout(() => {
            tag.style.transform = 'scale(1)';
        }, 200);
    });
});

// ==================== Counter Animation ====================
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
};

// Observe stat cards for counter animation
const statCards = document.querySelectorAll('.stat-card h3');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const text = entry.target.textContent;
            // Extract number from text (e.g., "3.5+" -> 3.5 or "100%" -> 100)
            const number = parseFloat(text);
            
            if (!isNaN(number)) {
                animateCounter(entry.target, number, 2000);
                entry.target.classList.add('counted');
            }
            
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statCards.forEach(card => {
    statObserver.observe(card);
});

// ==================== Page Load Animation ====================
document.addEventListener('DOMContentLoaded', () => {
    // Add animation class to body
    document.body.style.animation = 'fadeIn 0.5s ease-out';
});

// ==================== Copy to Clipboard ====================
const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        // Show notification (optional)
        console.log('Copied to clipboard:', text);
    }, () => {
        // Fallback
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    });
};

// Add copy-on-click to contact info
document.querySelectorAll('.contact-item').forEach(item => {
    item.addEventListener('click', function() {
        const text = this.querySelector('p').textContent.trim();
        if (text && text.length > 0) {
            copyToClipboard(text);
            // Show feedback
            const originalText = this.querySelector('h4').textContent;
            this.querySelector('h4').textContent = 'Copied!';
            setTimeout(() => {
                this.querySelector('h4').textContent = originalText;
            }, 1500);
        }
    });
});

// ==================== Parallax Effect ====================
const heroSection = document.querySelector('.hero');

if (heroSection) {
    window.addEventListener('scroll', () => {
        if (window.innerWidth > 768) {
            const scrollPosition = window.scrollY;
            const heroHeight = heroSection.clientHeight;
            
            if (scrollPosition < heroHeight) {
                heroSection.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
            }
        }
    });
}

// ==================== Keyboard Navigation ====================
document.addEventListener('keydown', (e) => {
    // Close mobile menu on escape
    if (e.key === 'Escape' && navMenu && hamburger && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== Add Active State to Navigation Links ====================
window.addEventListener('load', () => {
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.nav-link');
    
    menuItems.forEach(item => {
        if (item.getAttribute('href') === currentLocation) {
            item.classList.add('active');
        }
    });
});
