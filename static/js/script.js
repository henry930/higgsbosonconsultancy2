// Custom JavaScript for Higgs Boson Consultancy

// Initialize loader immediately when DOM starts loading
document.addEventListener('DOMContentLoaded', function() {
    // Add page loader immediately
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <div class="logo-icon">
                    <div class="particle-container">
                        <div class="particle"></div>
                        <div class="particle"></div>
                        <div class="particle"></div>
                        <div class="particle"></div>
                        <div class="particle"></div>
                    </div>
                </div>
            </div>
            <div class="loader-text">Loading Higgs Boson Consultancy...</div>
        </div>
    `;
    
    // Insert loader at the beginning of body
    document.body.insertBefore(loader, document.body.firstChild);
    document.body.classList.add('loading');
    
    // Add preload class to prevent transitions during page load
    document.body.classList.add('preload');
    
    // Wait for window to fully load before showing content
    window.addEventListener('load', function() {
        // Wait a minimum time to show the loader (for better UX)
        setTimeout(() => {
            // Start hiding loader
            loader.classList.add('hidden');
            
            // Remove preload class and add loaded class
            document.body.classList.remove('preload', 'loading');
            document.body.classList.add('loaded');
            
            // Initialize page after loader is hidden
            setTimeout(() => {
                initPageTransitions();
                loader.remove();
            }, 500); // Wait for loader fade out animation
            
        }, 800); // Minimum loader display time
    });
    
    // Initialize page transitions
    function initPageTransitions() {
        // Add page transition class to main content
        const mainContent = document.querySelector('main');
        if (mainContent) {
            mainContent.classList.add('page-transition');
            setTimeout(() => {
                mainContent.classList.add('loaded');
            }, 100);
        }

        // Initialize hero animations
        initHeroAnimations();
        
        // Initialize scroll animations
        initScrollAnimations();
    }

    // Hero section animations
    function initHeroAnimations() {
        const heroTitle = document.querySelector('.hero-section .display-4');
        const heroSubtitle = document.querySelector('.hero-section .lead');
        const heroButtons = document.querySelector('.hero-section .d-flex');

        if (heroTitle) heroTitle.classList.add('hero-title');
        if (heroSubtitle) heroSubtitle.classList.add('hero-subtitle');
        if (heroButtons) heroButtons.classList.add('hero-buttons');
    }

    // Scroll-based animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('section-animate')) {
                        entry.target.classList.add('in-view');
                    }
                    if (entry.target.classList.contains('card-animate')) {
                        entry.target.classList.add('in-view');
                    }
                    if (entry.target.classList.contains('smooth-reveal')) {
                        entry.target.classList.add('revealed');
                    }
                    if (entry.target.classList.contains('reveal-up')) {
                        entry.target.classList.add('revealed');
                    }
                    if (entry.target.classList.contains('reveal-left')) {
                        entry.target.classList.add('revealed');
                    }
                    if (entry.target.classList.contains('reveal-right')) {
                        entry.target.classList.add('revealed');
                    }
                    if (entry.target.classList.contains('reveal-scale')) {
                        entry.target.classList.add('revealed');
                    }
                }
            });
        }, observerOptions);

        // Observe elements for animations
        document.querySelectorAll('.card').forEach((card, index) => {
            card.classList.add('card-animate');
            observer.observe(card);
        });

        document.querySelectorAll('section').forEach(section => {
            section.classList.add('section-animate');
            observer.observe(section);
        });

        document.querySelectorAll('.service-item, .process-step').forEach(item => {
            item.classList.add('reveal-up');
            observer.observe(item);
        });
    }

    // Smooth page transitions for navigation
    function initPageNavigationTransitions() {
        const navLinks = document.querySelectorAll('.nav-link:not([href^="#"])');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Don't prevent default for external links
                if (this.hostname !== window.location.hostname) return;
                
                e.preventDefault();
                const href = this.getAttribute('href');
                
                // Add transition out effect
                document.body.classList.add('page-transitioning');
                const mainContent = document.querySelector('main');
                if (mainContent) {
                    mainContent.style.opacity = '0';
                    mainContent.style.transform = 'translateY(-20px)';
                }
                
                // Navigate after animation
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            });
        });
    }

    // Initialize navigation transitions
    initPageNavigationTransitions();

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

    // Add active class to current nav item with smooth transition
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.nav-link');
    
    menuItems.forEach(item => {
        if (item.getAttribute('href') === currentLocation) {
            item.classList.add('active');
        }
        
        // Add hover effect
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Enhanced parallax effect for hero section
    function initParallaxEffect() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                heroSection.style.transform = `translateY(${rate}px)`;
            });
        }
    }

    // Contact form handling with animations
    const contactForm = document.querySelector('form');
    if (contactForm) {
        // Add focus animations to form inputs
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
                this.parentElement.style.transition = 'transform 0.3s ease';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });

            // Animate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Add loading animation
            submitBtn.innerHTML = '<div class="spinner" style="width: 20px; height: 20px; margin: 0 auto;"></div>';
            submitBtn.disabled = true;
            submitBtn.style.transform = 'scale(0.95)';

            // Simulate API call with animation
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check me-2"></i>Message Sent!';
                submitBtn.classList.remove('btn-primary');
                submitBtn.classList.add('btn-success');
                submitBtn.style.transform = 'scale(1.05)';
                
                // Success animation
                submitBtn.style.animation = 'pulse 0.6s ease-in-out';
                
                // Reset form with staggered animation
                setTimeout(() => {
                    const inputs = this.querySelectorAll('input, select, textarea');
                    inputs.forEach((input, index) => {
                        setTimeout(() => {
                            input.style.opacity = '0';
                            input.style.transform = 'translateY(-10px)';
                            setTimeout(() => {
                                input.value = '';
                                input.style.opacity = '1';
                                input.style.transform = 'translateY(0)';
                            }, 200);
                        }, index * 50);
                    });
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.classList.remove('btn-success');
                        submitBtn.classList.add('btn-primary');
                        submitBtn.style.transform = 'scale(1)';
                        submitBtn.style.animation = '';
                        
                        // Show success notification
                        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
                    }, inputs.length * 50 + 500);
                }, 1500);
            }, 2000);
        });
    }

    // Enhanced notification system with animations
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade position-fixed`;
        notification.style.cssText = 'top: 100px; right: 20px; z-index: 1060; max-width: 400px; transform: translateX(100%); opacity: 0;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Slide in animation
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
            notification.classList.add('show');
        }, 100);
        
        // Auto dismiss with slide out animation
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    // Enhanced button hover effects
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        btn.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-1px) scale(0.98)';
        });
        
        btn.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-3px) scale(1)';
        });
    });

    // Counter animation for statistics
    function animateCounters() {
        const counters = document.querySelectorAll('[data-counter]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-counter'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = Math.floor(current);
            }, 16);
        });
    }

    // Initialize counter animation when elements come into view
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('[data-counter]').forEach(counter => {
        counterObserver.observe(counter);
    });

    // Animated back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'btn btn-primary position-fixed';
    backToTopBtn.style.cssText = 'bottom: 20px; right: 20px; z-index: 1060; width: 50px; height: 50px; border-radius: 50%; opacity: 0; visibility: hidden; transform: translateY(20px); transition: all 0.3s ease;';
    backToTopBtn.setAttribute('title', 'Back to top');
    
    document.body.appendChild(backToTopBtn);

    // Show/hide back to top button with animation
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
            backToTopBtn.style.transform = 'translateY(0)';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
            backToTopBtn.style.transform = 'translateY(20px)';
        }
    });

    // Back to top with smooth animation
    backToTopBtn.addEventListener('click', function() {
        this.style.transform = 'translateY(0) scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'translateY(0) scale(1)';
        }, 150);
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initialize parallax effect
    initParallaxEffect();
});
