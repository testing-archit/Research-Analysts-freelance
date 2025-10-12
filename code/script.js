document.addEventListener('DOMContentLoaded', function() {
    // Hide loading overlay
    const pageLoader = document.getElementById('pageLoader');
    setTimeout(() => {
        if (pageLoader) {
            pageLoader.classList.add('hidden');
            setTimeout(() => {
                pageLoader.style.display = 'none';
            }, 500);
        }
    }, 1500);
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const navItems = document.getElementById('navItems');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');

    // Mobile menu toggle functionality
    if (mobileMenuToggle && navItems) {
        mobileMenuToggle.addEventListener('click', function() {
            navItems.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navItems.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navItems.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navItems.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            navLinks.forEach(l => l.classList.remove('active'));

            this.classList.add('active');

            const href = this.getAttribute('href');
            if (href !== '#home') {
                console.log('Navigation to:', href);
            } else {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });

    const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .btn-contact');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            console.log('Button clicked:', buttonText);

            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const observerElements = document.querySelectorAll('.feature-card, .stat-card');
    observerElements.forEach(el => observer.observe(el));

    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-4px)';
        });
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#home') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced parallax effect for background elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.blur-bg');
        const heroRight = document.querySelector('.hero-right');
        const statsCards = document.querySelectorAll('.stat-card');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.3 + (index * 0.15);
            const rotation = scrolled * 0.1;
            element.style.transform = `translateY(${scrolled * speed}px) rotate(${rotation}deg)`;
        });

        // Parallax for hero right section
        if (heroRight) {
            const speed = 0.2;
            heroRight.style.transform = `translateY(${scrolled * speed}px)`;
        }

        // Floating animation for stats cards
        statsCards.forEach((card, index) => {
            const speed = 0.1 + (index * 0.05);
            const rotation = Math.sin(scrolled * 0.01 + index) * 2;
            card.style.transform += ` rotate(${rotation}deg)`;
        });
    });

    // Enhanced loading animation for elements
    const loadingElements = document.querySelectorAll('.hero-left, .hero-right, .compliance-title, .compliance-description, .feature-card, .stat-card');
    const loadingObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                // Add staggered animation for multiple elements
                if (entry.target.classList.contains('feature-card')) {
                    const delay = Array.from(loadingElements).indexOf(entry.target) * 100;
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay);
                }
                loadingObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    loadingElements.forEach(el => {
        el.classList.add('loading');
        loadingObserver.observe(el);
    });

    // Typing animation for hero title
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

    // Initialize typing animation for main title
    const heroTitle = document.querySelector('.hero-title h1');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 30);
        }, 1000);
    }

    // Enhanced button interactions with ripple effect
    const allButtons = document.querySelectorAll('.btn');
    allButtons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });

        // Add ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Form validation (if forms are added later)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Utility function for smooth reveal animations
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.feature-card, .stat-card');
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('loaded');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});
