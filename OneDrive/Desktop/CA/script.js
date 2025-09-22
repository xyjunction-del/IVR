// ==========================================================================
// NAVIGATION FUNCTIONALITY
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');

    // Toggle mobile navigation
    navToggle.addEventListener('click', function() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.setAttribute('aria-expanded', !isExpanded);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });

    // Close mobile nav when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Close mobile nav on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            navToggle.focus();
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
});

// ==========================================================================
// FORM VALIDATION AND SUBMISSION
// ==========================================================================

class FormValidator {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        this.fields = {};
        this.isSubmitting = false;
        
        if (!this.form) {
            console.error('Form not found:', formSelector);
            return;
        }
        
        this.init();
    }

    init() {
        this.setupFields();
        this.bindEvents();
    }

    setupFields() {
        // Define validation rules for each field
        this.fields = {
            name: {
                element: this.form.querySelector('#name'),
                errorElement: this.form.querySelector('#name-error'),
                rules: [
                    {
                        test: (value) => value.trim().length > 0,
                        message: 'Name is required'
                    },
                    {
                        test: (value) => value.trim().length >= 2,
                        message: 'Name must be at least 2 characters long'
                    },
                    {
                        test: (value) => /^[a-zA-Z\s'-]+$/.test(value.trim()),
                        message: 'Name can only contain letters, spaces, hyphens, and apostrophes'
                    }
                ]
            },
            email: {
                element: this.form.querySelector('#email'),
                errorElement: this.form.querySelector('#email-error'),
                rules: [
                    {
                        test: (value) => value.trim().length > 0,
                        message: 'Email is required'
                    },
                    {
                        test: (value) => {
                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            return emailRegex.test(value.trim());
                        },
                        message: 'Please enter a valid email address'
                    }
                ]
            },
            phone: {
                element: this.form.querySelector('#phone'),
                errorElement: this.form.querySelector('#phone-error'),
                rules: [
                    {
                        test: (value) => {
                            if (value.trim().length === 0) return true; // Optional field
                            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                            return phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''));
                        },
                        message: 'Please enter a valid phone number'
                    }
                ]
            },
            service: {
                element: this.form.querySelector('#service'),
                errorElement: this.form.querySelector('#service-error'),
                rules: [] // Optional field, no validation needed
            },
            budget: {
                element: this.form.querySelector('#budget'),
                errorElement: this.form.querySelector('#budget-error'),
                rules: [] // Optional field, no validation needed
            },
            timeline: {
                element: this.form.querySelector('#timeline'),
                errorElement: this.form.querySelector('#timeline-error'),
                rules: [] // Optional field, no validation needed
            },
            message: {
                element: this.form.querySelector('#message'),
                errorElement: this.form.querySelector('#message-error'),
                rules: [
                    {
                        test: (value) => value.trim().length > 0,
                        message: 'Message is required'
                    },
                    {
                        test: (value) => value.trim().length >= 10,
                        message: 'Message must be at least 10 characters long'
                    },
                    {
                        test: (value) => value.trim().length <= 1000,
                        message: 'Message must be less than 1000 characters'
                    }
                ]
            }
        };
    }

    bindEvents() {
        // Real-time validation on input/blur
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            
            // Validate on blur (when user leaves field)
            field.element.addEventListener('blur', () => {
                this.validateField(fieldName);
            });

            // Clear errors on input (while typing)
            field.element.addEventListener('input', () => {
                this.clearFieldError(fieldName);
            });
        });

        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    validateField(fieldName) {
        const field = this.fields[fieldName];
        const value = field.element.value;
        
        // Clear previous state
        this.clearFieldError(fieldName);
        
        // Run validation rules
        for (let rule of field.rules) {
            if (!rule.test(value)) {
                this.showFieldError(fieldName, rule.message);
                return false;
            }
        }
        
        // Mark field as valid
        this.markFieldValid(fieldName);
        return true;
    }

    validateAllFields() {
        let isValid = true;
        
        Object.keys(this.fields).forEach(fieldName => {
            if (!this.validateField(fieldName)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    showFieldError(fieldName, message) {
        const field = this.fields[fieldName];
        
        field.element.classList.add('error');
        field.element.classList.remove('success');
        field.errorElement.textContent = message;
        field.errorElement.classList.add('show');
        
        // Set ARIA attributes for accessibility
        field.element.setAttribute('aria-invalid', 'true');
        field.element.setAttribute('aria-describedby', field.errorElement.id);
    }

    clearFieldError(fieldName) {
        const field = this.fields[fieldName];
        
        field.element.classList.remove('error');
        field.errorElement.classList.remove('show');
        field.errorElement.textContent = '';
        
        // Clear ARIA attributes
        field.element.setAttribute('aria-invalid', 'false');
    }

    markFieldValid(fieldName) {
        const field = this.fields[fieldName];
        field.element.classList.add('success');
        field.element.classList.remove('error');
    }

    async handleSubmit() {
        if (this.isSubmitting) return;
        
        // Validate all fields
        if (!this.validateAllFields()) {
            this.showMessage('Please correct the errors above and try again.', 'error');
            
            // Focus on first invalid field
            const firstErrorField = this.form.querySelector('.error');
            if (firstErrorField) {
                firstErrorField.focus();
                firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Show loading state
        this.setSubmissionState(true);
        
        try {
            // Collect form data
            const formData = this.collectFormData();
            
            // Submit to mock endpoint
            const response = await this.submitToMockEndpoint(formData);
            
            if (response.success) {
                this.showMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
                this.resetForm();
            } else {
                throw new Error(response.message || 'Submission failed');
            }
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showMessage('Sorry, there was an error sending your message. Please try again later.', 'error');
        } finally {
            this.setSubmissionState(false);
        }
    }

    collectFormData() {
        const data = {};
        
        Object.keys(this.fields).forEach(fieldName => {
            data[fieldName] = this.fields[fieldName].element.value.trim();
        });
        
        return data;
    }

    async submitToMockEndpoint(formData) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
        
        try {
            // Submit to JSONPlaceholder (mock API)
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: `Contact Form Submission from ${formData.name}`,
                    body: formData.message,
                    userId: 1,
                    // Include all form data
                    formData: formData
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log('Form submitted successfully:', result);
            
            return { success: true, data: result };
            
        } catch (error) {
            console.error('API submission error:', error);
            
            // Simulate random success/failure for demo purposes
            // In a real app, you'd properly handle the API response
            const success = Math.random() > 0.2; // 80% success rate for demo
            
            if (success) {
                return { success: true, data: formData };
            } else {
                throw error;
            }
        }
    }

    setSubmissionState(isSubmitting) {
        this.isSubmitting = isSubmitting;
        const submitButton = this.form.querySelector('#submit-btn');
        
        if (isSubmitting) {
            submitButton.classList.add('btn--loading');
            submitButton.disabled = true;
            submitButton.setAttribute('aria-busy', 'true');
        } else {
            submitButton.classList.remove('btn--loading');
            submitButton.disabled = false;
            submitButton.setAttribute('aria-busy', 'false');
        }
    }

    showMessage(text, type) {
        const messageElement = document.querySelector('#form-message');
        
        messageElement.textContent = text;
        messageElement.className = `message message--${type} show`;
        
        // Scroll message into view
        messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageElement.classList.remove('show');
            }, 5000);
        }
    }

    resetForm() {
        this.form.reset();
        
        // Clear all field states
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            field.element.classList.remove('error', 'success');
            field.element.setAttribute('aria-invalid', 'false');
            field.errorElement.classList.remove('show');
            field.errorElement.textContent = '';
        });
    }
}

// ==========================================================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Handle smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or empty
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Set focus to target for accessibility (but remove outline for visual)
                target.setAttribute('tabindex', '-1');
                target.focus();
                target.style.outline = 'none';
                
                // Remove tabindex after a short delay
                setTimeout(() => {
                    target.removeAttribute('tabindex');
                    target.style.outline = '';
                }, 100);
            }
        });
    });
});

// ==========================================================================
// HEADER SCROLL EFFECT
// ==========================================================================

// This section is now merged with enhanced scroll effects above

// ==========================================================================
// ENHANCED SCROLL EFFECTS
// ==========================================================================

// Already implemented above - removing duplicate

// ==========================================================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Add animation classes when elements come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation for grid items
                if (entry.target.parentElement.classList.contains('services__grid') ||
                    entry.target.parentElement.classList.contains('portfolio__grid') ||
                    entry.target.parentElement.classList.contains('testimonials__grid')) {
                    const siblings = Array.from(entry.target.parentElement.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate in
    const animateElements = document.querySelectorAll('.service-card, .portfolio-card, .testimonial-card, .stat, .about__description, .contact-method');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==========================================================================
// PORTFOLIO INTERACTIONS
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    portfolioCards.forEach(card => {
        // Add keyboard interaction
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                // Simulate click for accessibility
                this.click();
            }
        });
        
        // Add click interaction (would normally navigate to project details)
        card.addEventListener('click', function() {
            const title = this.querySelector('.portfolio-card__title').textContent;
            console.log(`Viewing project: ${title}`);
            
            // Add a visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // In a real app, this would navigate to project details
            // For demo purposes, just show an alert
            setTimeout(() => {
                alert(`Opening ${title} project details...`);
            }, 200);
        });
    });
});

// ==========================================================================
// TESTIMONIAL CAROUSEL (OPTIONAL ENHANCEMENT)
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;
    
    // Add auto-rotation for testimonials on larger screens
    function rotateTestimonials() {
        if (window.innerWidth >= 992 && testimonialCards.length > 3) {
            testimonialCards.forEach((card, index) => {
                card.style.opacity = index === currentTestimonial ? '1' : '0.7';
                card.style.transform = index === currentTestimonial ? 'scale(1.02)' : 'scale(1)';
            });
            
            currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        }
    }
    
    // Start rotation every 5 seconds
    if (testimonialCards.length > 0) {
        setInterval(rotateTestimonials, 5000);
    }
});

// ==========================================================================
// ENHANCED SCROLL EFFECTS
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    const heroSection = document.querySelector('.hero');
    let lastScrollY = window.scrollY;
    
    function updateScrollEffects() {
        const currentScrollY = window.scrollY;
        const heroHeight = heroSection.offsetHeight;
        
        // Header background and shadow
        if (currentScrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        // Parallax effect for hero section
        if (currentScrollY < heroHeight) {
            const parallaxSpeed = 0.5;
            heroSection.style.transform = `translateY(${currentScrollY * parallaxSpeed}px)`;
        }
        
        lastScrollY = currentScrollY;
    }
    
    // Throttle scroll events for performance
    let ticking = false;
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
            setTimeout(() => { ticking = false; }, 16); // ~60fps
        }
    }
    
    window.addEventListener('scroll', requestTick);
});

// ==========================================================================
// STATS COUNTER ANIMATION
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const stats = document.querySelectorAll('.stat__number');
    
    const animateCounter = (element) => {
        const target = parseInt(element.textContent.replace(/\D/g, ''));
        const suffix = element.textContent.replace(/\d/g, '');
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 20);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat__number');
                if (statNumber && !statNumber.classList.contains('animated')) {
                    statNumber.classList.add('animated');
                    animateCounter(statNumber);
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });
});

// ==========================================================================
// INITIALIZE FORM VALIDATOR
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the form validator
    new FormValidator('#contact-form');
});

// ==========================================================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard navigation for custom elements
    const interactiveElements = document.querySelectorAll('.btn, .nav__link, .footer__link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('keydown', function(e) {
            // Handle Enter and Space keys for button-like elements
            if ((e.key === 'Enter' || e.key === ' ') && 
                (element.getAttribute('role') === 'button' || element.classList.contains('btn'))) {
                e.preventDefault();
                element.click();
            }
        });
    });
    
    // Announce page changes to screen readers
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                const sectionId = entry.target.id;
                const sectionTitle = entry.target.querySelector('h1, h2, h3');
                
                if (sectionTitle) {
                    // Update document title for better context
                    document.title = `Creative Agency - ${sectionTitle.textContent}`;
                }
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
});

// ==========================================================================
// ERROR HANDLING AND LOGGING
// ==========================================================================

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    
    // Show user-friendly error message for critical failures
    const messageElement = document.querySelector('#form-message');
    if (messageElement) {
        messageElement.textContent = 'Something went wrong. Please refresh the page and try again.';
        messageElement.className = 'message message--error show';
    }
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    e.preventDefault(); // Prevent default browser error handling
});

// ==========================================================================
// PERFORMANCE MONITORING
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Log performance metrics (for development/debugging)
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load performance:', {
                    domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                    loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
                    totalTime: perfData.loadEventEnd - perfData.fetchStart
                });
            }, 0);
        });
    }
});