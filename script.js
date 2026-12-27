// ============================================
// DOM Elements
// ============================================

const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const typingText = document.getElementById('typingText');
const particlesCanvas = document.getElementById('particlesCanvas');
const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalCloseBtn = document.getElementById('modalCloseBtn');

const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ============================================
// Theme Management
// ============================================

function getSavedTheme() {
    try {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || savedTheme === 'light') {
            return savedTheme;
        }
    } catch (error) {
        console.warn('Could not read theme preference:', error);
    }
    return 'light';
}

function saveTheme(theme) {
    try {
        localStorage.setItem('theme', theme);
    } catch (error) {
        console.warn('Could not save theme preference:', error);
    }
}

function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function initTheme() {
    applyTheme(getSavedTheme());
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        saveTheme(newTheme);
    });
}

// Apply saved theme immediately to avoid flashing on load
initTheme();

// ============================================
// Mobile Navigation
// ============================================

function setMobileMenuOpen(isOpen) {
    if (!navLinks || !mobileToggle) return;
    navLinks.classList.toggle('active', isOpen);
    mobileToggle.classList.toggle('active', isOpen);
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
}

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        setMobileMenuOpen(!navLinks.classList.contains('active'));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            setMobileMenuOpen(false);
            mobileToggle.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024 && navLinks.classList.contains('active')) {
            setMobileMenuOpen(false);
        }
    });
}

// ============================================
// Navbar Scroll State & Scroll-to-Top
// ============================================

function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;

    if (navbar) {
        navbar.classList.toggle('scrolled', y > 24);
    }

    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', y > 360);
    }
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
    });
}

// ============================================
// Active Navigation Link (Scroll Spy)
// ============================================

const trackedSections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    const scrollPos = (window.scrollY || window.pageYOffset) + 120;
    let currentId = 'home';

    trackedSections.forEach(section => {
        if (scrollPos >= section.offsetTop) {
            currentId = section.getAttribute('id');
        }
    });

    navLinkItems.forEach(link => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink, { passive: true });
updateActiveNavLink();

// ============================================
// Typing Animation (Hero Roles)
// ============================================

if (typingText && !prefersReducedMotion) {
    const roles = [
        'Computer Engineering Student',
        'Full-Stack Web Developer',
        'Java & DSA Enthusiast',
        'Python Developer',
        'UI/UX Explorer'
    ];

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function typeRole() {
        const currentRole = roles[roleIndex];
        let delay = 90;

        if (isDeleting) {
            charIndex--;
            typingText.textContent = currentRole.substring(0, charIndex);
            delay = 42;
        } else {
            charIndex++;
            typingText.textContent = currentRole.substring(0, charIndex);
            delay = 82;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            delay = 2200;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 420;
        }

        setTimeout(typeRole, delay);
    }

    setTimeout(typeRole, 1800);
}

// ============================================
// Subtle Hero Particles Canvas
// ============================================

function initParticles() {
    if (!particlesCanvas || prefersReducedMotion) return;
    const ctx = particlesCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = particlesCanvas.offsetWidth;
        height = particlesCanvas.offsetHeight;
        particlesCanvas.width = Math.floor(width * dpr);
        particlesCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const particleCount = width < 768 ? 24 : 42;
    const particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 1,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.32 + 0.14
    }));

    function animate() {
        ctx.clearRect(0, 0, width, height);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const rgb = isDark ? '148, 163, 184' : '15, 98, 254';

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x > width || p.x < 0) p.speedX = -p.speedX;
            if (p.y > height || p.y < 0) p.speedY = -p.speedY;

            ctx.fillStyle = `rgba(${rgb}, ${p.opacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 115) {
                    const alpha = (1 - dist / 115) * (isDark ? 0.12 : 0.09);
                    ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

initParticles();

// ============================================
// Project Filtering & Empty State
// ============================================

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const projectsEmptyState = document.getElementById('projectsEmptyState');
const resetProjectFilter = document.getElementById('resetProjectFilter');

function applyProjectFilter(filter) {
    let visibleCount = 0;
    const normalizedFilter = filter.toLowerCase();

    filterBtns.forEach(btn => {
        const isActive = (btn.getAttribute('data-filter') || '').toLowerCase() === normalizedFilter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
        const matches = normalizedFilter === 'all' || categories.includes(normalizedFilter);
        card.classList.toggle('hidden', !matches);
        if (matches) visibleCount++;
    });

    if (projectsEmptyState) {
        projectsEmptyState.hidden = visibleCount > 0;
    }
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        applyProjectFilter(btn.getAttribute('data-filter') || 'all');
    });
});

if (resetProjectFilter) {
    resetProjectFilter.addEventListener('click', () => applyProjectFilter('all'));
}

// ============================================
// Project Modal (Accessible, Focus-Managed)
// ============================================

const projectDetails = {
    'travelloop': {
        title: 'TravelLoop Web App',
        description: 'TravelLoop is a full-stack travel management web application designed to help users explore destinations, plan trips, manage bookings, and create personalized travel experiences with secure authentication.',
        image: 'travelloop.png',
        features: [
            'User registration and secure JWT authentication',
            'Destination search and exploration',
            'Personalized trip planning',
            'Travel package and booking management',
            'Hotel and transportation modules',
            'Favorite destinations and trip history',
            'Reviews and rating system',
            'Responsive modern UI/UX design'
        ],
        techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Google Maps API', 'Cloudinary'],
        github: 'https://github.com/jethwa76/travelloop',
        demo: 'https://traveloop-one.vercel.app/'
    },
    'taskflow': {
        title: 'Taskflow',
        description: 'Taskflow is a modern, responsive productivity web application designed to help students and professionals organize, track, and manage daily tasks efficiently with priority levels and a focused workflow.',
        image: 'taskflow.png',
        features: [
            'Add, edit, and delete tasks seamlessly',
            'Priority levels for better task management',
            'Real-time task status updates',
            'Search and filter functionality',
            'LocalStorage data persistence',
            'Responsive modern UI/UX design'
        ],
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'Flask'],
        github: 'https://github.com/jethwa76/Taskflow',
        demo: 'https://taskflow-2-jikw.onrender.com'
    },
    'qr-project': {
        title: 'QR Code Scanner & Generator',
        description: 'A Java-based application that allows users to scan existing QR codes and generate custom ones, featuring a clean graphical interface built with Java Swing and the ZXing library.',
        image: 'scanify.png',
        features: [
            'Scan QR codes from images or camera',
            'Generate custom QR codes with text or URLs',
            'Save generated QR codes as image files',
            'User-friendly graphical interface',
            'Real-time QR code validation',
            'Support for multiple QR code formats'
        ],
        techStack: ['Java', 'Swing', 'ZXing Library', 'AWT'],
        github: 'https://github.com/jethwa76/Scanify',
        demo: 'https://jethwa76.github.io/Scanify/'
    },
    'calcxpert': {
        title: 'CalcXpert',
        description: 'A responsive calculator web application designed for fast, accurate mathematical calculations with real-time evaluation, keyboard support, and error handling.',
        image: 'calcxpert.png',
        features: [
            'Basic arithmetic operations seamlessly',
            'Real-time calculation updates',
            'Keyboard input support',
            'Clear and delete functionality',
            'Error handling for invalid expressions',
            'Responsive modern UI/UX design'
        ],
        techStack: ['HTML5', 'CSS3', 'JavaScript'],
        github: 'https://github.com/jethwa76/CalcXpert',
        demo: 'https://jethwa76.github.io/CalcXpert/'
    },
    'snake game': {
        title: 'Snake Game',
        description: 'An interactive, responsive Snake Game where players control the snake to collect food, grow in length, and chase high scores while avoiding collisions.',
        image: 'snake game.png',
        features: [
            'Smooth and responsive snake movement',
            'Dynamic food generation system',
            'Real-time score tracking',
            'Game over and restart functionality',
            'Keyboard controls for intuitive gameplay',
            'Clean user-friendly game interface'
        ],
        techStack: ['HTML5', 'CSS3', 'JavaScript'],
        github: 'https://github.com/jethwa76/Snake-game',
        demo: 'https://jethwa76.github.io/Snake-game/'
    }
};

let lastModalTrigger = null;

function openProjectModal(projectId) {
    if (!projectModal || !modalBody) return;
    const project = projectDetails[projectId];
    if (!project) return;

    lastModalTrigger = document.activeElement;

    modalBody.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="modal-preview-img">
        <h2 class="modal-title" id="modalTitle">${project.title}</h2>
        <p class="modal-description">${project.description}</p>

        <h3 class="modal-section-title">Key Features</h3>
        <ul class="modal-features">
            ${project.features.map(feature => `
                <li>
                    <i class="fas fa-check-circle" aria-hidden="true"></i>
                    <span>${feature}</span>
                </li>
            `).join('')}
        </ul>

        <h3 class="modal-section-title">Tech Stack</h3>
        <div class="modal-tags">
            ${project.techStack.map(tech => `<span class="tag">${tech}</span>`).join('')}
        </div>

        <div class="modal-actions">
            <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                <i class="fas fa-external-link-alt" aria-hidden="true"></i>
                <span>Live Demo</span>
            </a>
            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                <i class="fab fa-github" aria-hidden="true"></i>
                <span>View Code</span>
            </a>
        </div>
    `;

    projectModal.hidden = false;
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (modalCloseBtn) {
        modalCloseBtn.focus();
    }
}

function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.hidden = true;
    document.body.style.overflow = '';

    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
        lastModalTrigger.focus();
        lastModalTrigger = null;
    }
}

if (projectModal) {
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });

    projectModal.addEventListener('keydown', (e) => {
        if (!projectModal.classList.contains('active')) return;

        if (e.key === 'Escape') {
            closeProjectModal();
            return;
        }

        if (e.key === 'Tab') {
            const focusableElements = projectModal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (!focusableElements.length) return;
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    });
}

// ============================================
// Subtle Section & Timeline Reveals
// ============================================

const animatedSections = document.querySelectorAll('.section');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.04, rootMargin: '0px 0px -16px 0px' });

    const vh = window.innerHeight || document.documentElement.clientHeight;
    animatedSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= vh) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        } else {
            section.style.opacity = '0';
            section.style.transform = 'translateY(18px)';
            section.style.transition = 'opacity 0.55s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
            revealObserver.observe(section);
        }
    });
}

const progressTimeline = document.querySelector('.progress-timeline');
if (progressTimeline && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.timeline-progress');
                if (progressBar) {
                    const targetWidth = progressBar.style.width || '75%';
                    progressBar.style.width = '0%';
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            progressBar.style.width = targetWidth;
                        });
                    });
                }
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    timelineObserver.observe(progressTimeline);
}

// ============================================
// Contact Form Validation & EmailJS Submission
// ============================================

const CONTACT_RECIPIENT = 'harshyjethwa2020@gmail.com';
let isContactSubmitting = false;
let formStatusTimeoutId = null;

function getEmailJSConfig() {
    const config = window.EMAILJS_CONFIG || {};
    return {
        serviceId: typeof config.VITE_EMAILJS_SERVICE_ID === 'string'
            ? config.VITE_EMAILJS_SERVICE_ID.trim()
            : '',
        templateId: typeof config.VITE_EMAILJS_TEMPLATE_ID === 'string'
            ? config.VITE_EMAILJS_TEMPLATE_ID.trim()
            : '',
        publicKey: typeof config.VITE_EMAILJS_PUBLIC_KEY === 'string'
            ? config.VITE_EMAILJS_PUBLIC_KEY.trim()
            : ''
    };
}

function setFieldError(inputEl, errorEl, message) {
    if (errorEl) {
        errorEl.textContent = message;
    }
    if (inputEl) {
        if (message) {
            inputEl.setAttribute('aria-invalid', 'true');
        } else {
            inputEl.removeAttribute('aria-invalid');
        }
    }
}

function setFormStatus(statusEl, type, iconClass, message) {
    if (!statusEl) return;

    if (formStatusTimeoutId) {
        clearTimeout(formStatusTimeoutId);
        formStatusTimeoutId = null;
    }

    statusEl.textContent = '';

    if (!type || !message) {
        statusEl.className = 'form-status';
        return;
    }

    statusEl.className = `form-status ${type}`;

    if (iconClass) {
        const icon = document.createElement('i');
        icon.className = iconClass;
        icon.setAttribute('aria-hidden', 'true');
        statusEl.appendChild(icon);
    }

    const text = document.createElement('span');
    text.textContent = message;
    statusEl.appendChild(text);
}

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const messageCounter = document.getElementById('messageCounter');
    const MAX_MESSAGE_LENGTH = 5000;

    // Initialize EmailJS SDK once if loaded and configured
    let emailjsInitialized = false;
    function ensureEmailJSInitialized(publicKey) {
        if (
            !emailjsInitialized &&
            publicKey &&
            typeof window.emailjs !== 'undefined' &&
            typeof window.emailjs.init === 'function'
        ) {
            window.emailjs.init({ publicKey });
            emailjsInitialized = true;
        }
    }

    const initialEmailJSConfig = getEmailJSConfig();
    if (initialEmailJSConfig.publicKey) {
        ensureEmailJSInitialized(initialEmailJSConfig.publicKey);
    }

    function updateMessageCounter() {
        if (!messageCounter || !messageInput) return;
        const length = messageInput.value.length;
        messageCounter.textContent = `${length} / ${MAX_MESSAGE_LENGTH}`;
        if (length >= 4500) {
            messageCounter.classList.add('near-limit');
        } else {
            messageCounter.classList.remove('near-limit');
        }
    }

    if (messageInput && messageCounter) {
        messageInput.addEventListener('input', updateMessageCounter);
        updateMessageCounter();
    }

    const fieldErrorMap = [
        { input: nameInput, error: document.getElementById('nameError') },
        { input: emailInput, error: document.getElementById('emailError') },
        { input: subjectInput, error: document.getElementById('subjectError') },
        { input: messageInput, error: document.getElementById('messageError') }
    ];

    // Clear individual field error as the visitor edits the field
    fieldErrorMap.forEach(({ input, error }) => {
        if (input) {
            input.addEventListener('input', () => {
                if (error && error.textContent) {
                    setFieldError(input, error, '');
                }
            });
        }
    });

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Prevent duplicate submissions while a request is already in flight
        if (isContactSubmitting) return;

        // Clear previous errors and status message
        fieldErrorMap.forEach(({ input, error }) => setFieldError(input, error, ''));
        setFormStatus(formStatus, '', '', '');

        // Get trimmed form values
        const name = nameInput ? nameInput.value.trim() : '';
        const senderEmail = emailInput ? emailInput.value.trim() : '';
        const subject = subjectInput ? subjectInput.value.trim() : '';
        const message = messageInput ? messageInput.value.trim() : '';
        const honeypotEl = contactForm.querySelector('[name="honeypot"]');
        const honeypot = honeypotEl ? honeypotEl.value : '';

        // Check honeypot (silent spam protection)
        if (honeypot !== '') {
            return;
        }

        // Validate fields
        let firstInvalidInput = null;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
            setFieldError(nameInput, document.getElementById('nameError'), 'Please enter your name (at least 2 characters).');
            firstInvalidInput = firstInvalidInput || nameInput;
        } else if (name.length > 100) {
            setFieldError(nameInput, document.getElementById('nameError'), 'Name must be 100 characters or fewer.');
            firstInvalidInput = firstInvalidInput || nameInput;
        }

        if (!senderEmail) {
            setFieldError(emailInput, document.getElementById('emailError'), 'Please enter your email address.');
            firstInvalidInput = firstInvalidInput || emailInput;
        } else if (!emailRegex.test(senderEmail) || senderEmail.length > 254) {
            setFieldError(emailInput, document.getElementById('emailError'), 'Please enter a valid email address.');
            firstInvalidInput = firstInvalidInput || emailInput;
        }

        if (subject.length < 3) {
            setFieldError(subjectInput, document.getElementById('subjectError'), 'Please enter a subject (at least 3 characters).');
            firstInvalidInput = firstInvalidInput || subjectInput;
        } else if (subject.length > 150) {
            setFieldError(subjectInput, document.getElementById('subjectError'), 'Subject must be 150 characters or fewer.');
            firstInvalidInput = firstInvalidInput || subjectInput;
        }

        if (message.length < 10) {
            setFieldError(messageInput, document.getElementById('messageError'), 'Please enter a message (at least 10 characters).');
            firstInvalidInput = firstInvalidInput || messageInput;
        } else if (message.length > MAX_MESSAGE_LENGTH) {
            setFieldError(messageInput, document.getElementById('messageError'), 'Message must be 5,000 characters or fewer.');
            firstInvalidInput = firstInvalidInput || messageInput;
        }

        if (firstInvalidInput) {
            firstInvalidInput.focus();
            return;
        }

        // Validate EmailJS configuration before attempting to send
        const { serviceId, templateId, publicKey } = getEmailJSConfig();
        if (!serviceId || !templateId || !publicKey) {
            const missingKeys = [];
            if (!serviceId) missingKeys.push('VITE_EMAILJS_SERVICE_ID');
            if (!templateId) missingKeys.push('VITE_EMAILJS_TEMPLATE_ID');
            if (!publicKey) missingKeys.push('VITE_EMAILJS_PUBLIC_KEY');
            console.error('EmailJS configuration missing:', missingKeys.join(', '), '| Loaded config:', window.EMAILJS_CONFIG);
            setFormStatus(
                formStatus,
                'error',
                'fas fa-exclamation-circle',
                'The contact form is not configured yet. Please complete the EmailJS setup in emailjs-config.js and try again.'
            );
            return;
        }

        // Ensure EmailJS browser SDK loaded
        if (typeof window.emailjs === 'undefined' || typeof window.emailjs.send !== 'function') {
            console.error('EmailJS browser SDK did not load (window.emailjs is unavailable).');
            setFormStatus(
                formStatus,
                'error',
                'fas fa-exclamation-circle',
                'Unable to reach the email service right now. Please check your connection and try again.'
            );
            return;
        }

        ensureEmailJSInitialized(publicKey);

        // Enter loading state and lock form controls to prevent double submissions
        isContactSubmitting = true;
        const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
        const formControls = [nameInput, emailInput, subjectInput, messageInput, submitBtn].filter(Boolean);

        formControls.forEach(el => {
            el.disabled = true;
        });
        contactForm.setAttribute('aria-busy', 'true');

        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';
        }
        setFormStatus(formStatus, 'loading', 'fas fa-spinner fa-spin', 'Sending your message...');

        try {
            const templateParams = {
                to_email: CONTACT_RECIPIENT,
                from_name: name,
                from_email: senderEmail,
                reply_to: senderEmail,
                subject,
                message
            };

            await window.emailjs.send(serviceId, templateId, templateParams, { publicKey });

            // Success: show confirmation and clear all fields without redirecting
            setFormStatus(
                formStatus,
                'success',
                'fas fa-check-circle',
                "Thank you! Your message has been sent successfully. I'll get back to you soon."
            );

            contactForm.reset();
            updateMessageCounter();
            fieldErrorMap.forEach(({ input, error }) => setFieldError(input, error, ''));

            formStatusTimeoutId = setTimeout(() => {
                setFormStatus(formStatus, '', '', '');
            }, 8000);
        } catch (error) {
            // Failure: keep entered form data intact and show clear error feedback
            console.error('EmailJS submission failed:', error);
            setFormStatus(
                formStatus,
                'error',
                'fas fa-exclamation-circle',
                'Sorry, your message could not be sent right now. Your details have been kept—please try again in a moment.'
            );
        } finally {
            isContactSubmitting = false;
            formControls.forEach(el => {
                el.disabled = false;
            });
            contactForm.removeAttribute('aria-busy');
            if (submitBtn) {
                submitBtn.innerHTML = originalBtnHTML;
            }
        }
    });
}

// ============================================
// Copy Email Micro-Interaction
// ============================================

const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyEmailStatus = document.getElementById('copyEmailStatus');
let copyResetTimeoutId = null;

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const emailToCopy = copyEmailBtn.getAttribute('data-email') || CONTACT_RECIPIENT;
        let copied = false;

        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                await navigator.clipboard.writeText(emailToCopy);
                copied = true;
            }
        } catch (err) {
            copied = false;
        }

        if (!copied) {
            const tempInput = document.createElement('textarea');
            tempInput.value = emailToCopy;
            tempInput.setAttribute('readonly', '');
            tempInput.style.position = 'fixed';
            tempInput.style.opacity = '0';
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                copied = document.execCommand('copy');
            } catch (err) {
                copied = false;
            }
            document.body.removeChild(tempInput);
        }

        if (!copied) {
            if (copyEmailStatus) {
                copyEmailStatus.textContent = 'Could not copy email address.';
            }
            return;
        }

        copyEmailBtn.classList.add('copied');
        copyEmailBtn.setAttribute('aria-label', 'Email address copied');
        copyEmailBtn.setAttribute('title', 'Copied!');
        copyEmailBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i>';
        if (copyEmailStatus) {
            copyEmailStatus.textContent = 'Email address copied to clipboard.';
        }

        if (copyResetTimeoutId) {
            clearTimeout(copyResetTimeoutId);
        }
        copyResetTimeoutId = setTimeout(() => {
            copyEmailBtn.classList.remove('copied');
            copyEmailBtn.setAttribute('aria-label', 'Copy email address');
            copyEmailBtn.setAttribute('title', 'Copy email address');
            copyEmailBtn.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i>';
            if (copyEmailStatus) {
                copyEmailStatus.textContent = '';
            }
        }, 2000);
    });
}

// ============================================
// Scroll to Top Button (marker kept for tests)
// ============================================

// Console Greeting
console.log('%cHarsh Jethwa — Portfolio', 'font-size: 16px; font-weight: bold; color: #0F62FE;');
console.log('%chttps://github.com/jethwa76', 'font-size: 12px; color: #64748B;');
