/**
 * CleanLiving Hygiene Products
 * Custom JavaScript
 */

// DOM Elements
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const orderForm = document.getElementById('orderForm');
const successModal = document.getElementById('successModal');

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initSmoothScroll();
    initBackToTop();
    initFormHandling();
    initScrollAnimations();
    initActiveNavLink();
});

/**
 * Navbar functionality
 */
function initNavbar() {
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Back to top button functionality
 */
function initBackToTop() {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Form handling - WhatsApp integration
 */
function initFormHandling() {
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(orderForm);
            const data = Object.fromEntries(formData);
            
            // Validate form
            if (validateForm(data)) {
                // Build WhatsApp message
                sendWhatsAppOrder(data);
            }
        });
    }
}

/**
 * Validate form data
 */
function validateForm(data) {
    let isValid = true;
    
    // Name validation
    if (!data.name || data.name.trim() === '') {
        showFieldError('name', 'Please enter your name');
        isValid = false;
    } else {
        clearFieldError('name');
    }
    
    // Phone validation
    if (!data.phone || data.phone.trim() === '') {
        showFieldError('phone', 'Please enter your phone number');
        isValid = false;
    } else if (!isValidPhone(data.phone)) {
        showFieldError('phone', 'Please enter a valid phone number');
        isValid = false;
    } else {
        clearFieldError('phone');
    }
    
    // Product validation
    if (!data.product) {
        showFieldError('product', 'Please select a product');
        isValid = false;
    } else {
        clearFieldError('product');
    }
    
    return isValid;
}

/**
 * Validate phone number
 */
function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Show field error
 */
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = '#EF4444';
        
        // Remove existing error message
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add error message
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.style.cssText = 'color: #EF4444; font-size: 0.75rem; margin-top: 0.25rem; display: block;';
        errorElement.textContent = message;
        field.parentElement.appendChild(errorElement);
    }
}

/**
 * Clear field error
 */
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = '';
        const errorElement = field.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
}

/**
 * Send order via WhatsApp
 */
function sendWhatsAppOrder(data) {
    const productNames = {
        'insect-buster': 'TRIGA Insect Buster (250g)',
        'toilet-sanitizer': 'IMPUNDU Toilet Seat Sanitizer (50ml)',
        'toilet-powder': 'TRIGA Toilet Bowl & Shower Powder (250g)',
        'bundle': 'Complete Bundle (All Products)'
    };
    
    const message = `Hello! I'd like to place an order:%0A%0A` +
        `*Name:* ${data.name}%0A` +
        `*Phone:* ${data.phone}%0A` +
        `*Product:* ${productNames[data.product]}%0A` +
        `*Quantity:* ${data.quantity}%0A` +
        (data.message ? `*Notes:* ${data.message}%0A` : '');
    
    const whatsappUrl = `https://wa.me/27743391637?text=${message}`;
    
    // Show loading state
    const submitBtn = orderForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening WhatsApp...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset form
        orderForm.reset();
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Show success modal
        showModal();
    }, 1000);
}

/**
 * Show success modal
 */
function showModal() {
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Close modal
 */
function closeModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal when clicking outside
successModal.addEventListener('click', function(e) {
    if (e.target === successModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
        closeModal();
    }
});

/**
 * Scroll animations using Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.product-card, .testimonial-card, .step-card, .why-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add stagger delay
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

/**
 * Active nav link based on scroll position
 */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + navbar.offsetHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Console greeting
console.log('%c CleanLiving Hygiene Products ', 'background: #10B981; color: white; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 10px;');
console.log('%c Website designed by MPL AI - www.mplai.co.za ', 'background: #1F2937; color: white; font-size: 12px; padding: 5px; border-radius: 5px;');
