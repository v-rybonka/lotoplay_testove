// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const orderTicketBtn = document.getElementById('order-ticket-btn');
const contactForm = document.getElementById('contact-form');
const ticketForm = document.getElementById('ticket-form');
const concertBtns = document.querySelectorAll('.concert-btn');

// Modal Elements
const ticketModal = document.getElementById('ticket-modal');
const successModal = document.getElementById('success-modal');
const closeTicket = document.getElementById('close-ticket');
const closeSuccess = document.getElementById('close-success');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Modal Functions
function openModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Modal Event Listeners
orderTicketBtn.addEventListener('click', () => openModal(ticketModal));

// Close modal buttons
closeTicket.addEventListener('click', () => closeModal(ticketModal));
closeSuccess.addEventListener('click', () => closeModal(successModal));

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === ticketModal) closeModal(ticketModal);
    if (event.target === successModal) closeModal(successModal);
});

// Concert buttons functionality
concertBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        openModal(ticketModal);
    });
});

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Form Validation Functions
function validateName(name) {
    const nameRegex = /^[а-яА-ЯёЁa-zA-Z\s]{2,50}$/;
    return nameRegex.test(name.trim());
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    return phoneRegex.test(phone.trim());
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + '-error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(fieldId) {
    const errorElement = document.getElementById(fieldId + '-error');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function clearAllErrors() {
    const errorFields = ['name', 'email', 'subject', 'message'];
    errorFields.forEach(field => clearError(field));
}

// Real-time form validation
function setupFormValidation() {
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const subjectField = document.getElementById('subject');
    const messageField = document.getElementById('message');

    // Name validation
    if (nameField) {
        nameField.addEventListener('blur', () => {
            const name = nameField.value;
            if (name && !validateName(name)) {
                showError('name', 'Ім\'я повинно містити тільки літери (2-50 символів)');
            } else {
                clearError('name');
            }
        });
    }

    // Email validation
    if (emailField) {
        emailField.addEventListener('blur', () => {
            const email = emailField.value;
            if (email && !validateEmail(email)) {
                showError('email', 'Введіть коректну email адресу');
            } else {
                clearError('email');
            }
        });
    }

    // Subject validation
    if (subjectField) {
        subjectField.addEventListener('change', () => {
            const subject = subjectField.value;
            if (!subject) {
                showError('subject', 'Оберіть тему повідомлення');
            } else {
                clearError('subject');
            }
        });
    }

    // Message validation
    if (messageField) {
        messageField.addEventListener('blur', () => {
            const message = messageField.value;
            if (message && !validateMessage(message)) {
                showError('message', 'Повідомлення повинно містити мінімум 10 символів');
            } else {
                clearError('message');
            }
        });
    }
}

// Contact Form Submission
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        clearAllErrors();

        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name').trim(),
            email: formData.get('email').trim(),
            subject: formData.get('subject'),
            message: formData.get('message').trim()
        };

        // Validate form
        let isValid = true;

        if (!data.name) {
            showError('name', 'Ім\'я є обов\'язковим полем');
            isValid = false;
        } else if (!validateName(data.name)) {
            showError('name', 'Ім\'я повинно містити тільки літери (2-50 символів)');
            isValid = false;
        }

        if (!data.email) {
            showError('email', 'Email є обов\'язковим полем');
            isValid = false;
        } else if (!validateEmail(data.email)) {
            showError('email', 'Введіть коректну email адресу');
            isValid = false;
        }

        if (!data.subject) {
            showError('subject', 'Оберіть тему повідомлення');
            isValid = false;
        }

        if (!data.message) {
            showError('message', 'Повідомлення є обов\'язковим полем');
            isValid = false;
        } else if (!validateMessage(data.message)) {
            showError('message', 'Повідомлення повинно містити мінімум 10 символів');
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Відправляємо...';
        submitBtn.disabled = true;

        try {
            // Create GET request URL with form data
            const params = new URLSearchParams(data);
            const url = `https://httpbin.org/get?${params.toString()}`;

            // Make GET request
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                }
            });

            if (response.ok) {
                // Show success modal
                openModal(successModal);
                contactForm.reset();
            } else {
                throw new Error('Помилка відправки форми');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('Виникла помилка при відправці форми. Спробуйте ще раз.');
        } finally {
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Ticket Form Submission
if (ticketForm) {
    ticketForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('ticket-name').value.trim();
        const email = document.getElementById('ticket-email').value.trim();
        const phone = document.getElementById('ticket-phone').value.trim();
        const concert = document.getElementById('ticket-concert').value;
        const quantity = document.getElementById('ticket-quantity').value;

        // Validate form
        if (!name || !email || !phone || !concert || !quantity) {
            alert('Будь ласка, заповніть всі поля');
            return;
        }

        if (!validateName(name)) {
            alert('Ім\'я повинно містити тільки літери (2-50 символів)');
            return;
        }

        if (!validateEmail(email)) {
            alert('Введіть коректну email адресу');
            return;
        }

        if (!validatePhone(phone)) {
            alert('Введіть коректний номер телефону');
            return;
        }

        // Show loading state
        const submitBtn = ticketForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Обробляємо замовлення...';
        submitBtn.disabled = true;

        try {
            // Create ticket order data
            const ticketData = {
                name: name,
                email: email,
                phone: phone,
                concert: concert,
                quantity: quantity,
                timestamp: new Date().toISOString()
            };

            // Create GET request URL with ticket data
            const params = new URLSearchParams(ticketData);
            const url = `https://httpbin.org/get?${params.toString()}`;

            // Make GET request
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                }
            });

            if (response.ok) {
                // Show success modal
                closeModal(ticketModal);
                openModal(successModal);
                ticketForm.reset();
            } else {
                throw new Error('Помилка замовлення квитка');
            }
        } catch (error) {
            console.error('Ticket order error:', error);
            alert('Виникла помилка при замовленні квитка. Спробуйте ще раз.');
        } finally {
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.concert-card, .gallery-item, .contact-form, .about-text');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Header scroll effect
function setupHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100) {
            header.style.background = 'rgba(0, 0, 0, 0.98)';
            header.style.backdropFilter = 'blur(15px)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }

        lastScrollY = currentScrollY;
    });
}

// Gallery lightbox effect
function setupGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.gallery-img');
            const overlay = item.querySelector('.gallery-overlay');

            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 3000;
                cursor: pointer;
            `;

            const lightboxImg = document.createElement('img');
            lightboxImg.src = img.src;
            lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 10px;
            `;

            lightbox.appendChild(lightboxImg);
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            // Close lightbox on click
            lightbox.addEventListener('click', () => {
                document.body.removeChild(lightbox);
                document.body.style.overflow = 'auto';
            });
        });
    });
}

// Performance optimizations
function setupPerformanceOptimizations() {
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Preload critical resources
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'preload';
    preloadLink.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&family=Oswald:wght@400;500;600;700&display=swap';
    preloadLink.as = 'style';
    document.head.appendChild(preloadLink);
}

// Rock band specific effects
function setupRockBandEffects() {
    // Add rock band atmosphere with subtle effects
    const heroSection = document.querySelector('.hero');

    if (heroSection) {
        // Add particle effect simulation
        const createParticle = () => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: #ff0000;
                border-radius: 50%;
                pointer-events: none;
                opacity: 0.6;
                animation: float 3s linear infinite;
            `;

            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '100%';
            particle.style.animationDelay = Math.random() * 3 + 's';

            heroSection.appendChild(particle);

            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 3000);
        };

        // Create particles periodically
        setInterval(createParticle, 2000);
    }

    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.6;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setupFormValidation();
    setupScrollAnimations();
    setupHeaderScroll();
    setupGalleryLightbox();
    setupPerformanceOptimizations();
    setupRockBandEffects();

    console.log('Гурт Грим та Грім website initialized successfully! 🎸');
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
    // Pause/resume animations when tab is not visible
    const animatedElements = document.querySelectorAll('[style*="animation"]');
    animatedElements.forEach(el => {
        if (document.hidden) {
            el.style.animationPlayState = 'paused';
        } else {
            el.style.animationPlayState = 'running';
        }
    });
});

// Error handling for fetch requests
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// Service Worker registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

