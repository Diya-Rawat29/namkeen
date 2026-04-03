// Initialize AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out-cubic',
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.style.background = 'rgba(255, 253, 245, 0.98)';
        navbar.style.padding = '10px 0';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.background = 'rgba(255, 253, 245, 0.85)';
        navbar.style.padding = '15px 0';
    }
});

// Mobile Menu Toggle (Simplified for now)
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Add basic mobile menu styles via JS for now if needed
        if (navLinks.classList.contains('active')) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#FFFDF5';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            navLinks.style.gap = '15px';
            navLinks.style.textAlign = 'center';
        } else {
            navLinks.style.display = window.innerWidth > 768 ? 'flex' : 'none';
        }
    });
}

// Handle window resize for mobile menu
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.style.display = 'flex';
        navLinks.style.position = 'static';
        navLinks.style.flexDirection = 'row';
        navLinks.style.padding = '0';
        navLinks.style.boxShadow = 'none';
        navLinks.style.gap = '30px';
        navLinks.style.background = 'transparent';
    } else {
        if (!navLinks.classList.contains('active')) {
            navLinks.style.display = 'none';
        }
    }
});

// Contact Form Simulation
const inquiryForm = document.getElementById('inquiryForm');
if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Change button state
        const btn = inquiryForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            alert('Dhanyawad! We have received your inquiry for Shree Sanwariya Sweets. We will contact you shortly.');
            btn.innerText = originalText;
            btn.disabled = false;
            inquiryForm.reset();
        }, 1500);
    });
}

// Smooth Scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            }
        }
    });
});

// Added a subtle parallax effect to hero
window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        let scrollPos = window.scrollY;
        heroContent.style.transform = `translateY(${scrollPos * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrollPos / 700);
    }
});
