```javascript
// ============================================
// DOM Elements
// ============================================

const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const scrollTop = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const typingText = document.getElementById('typingText');
const particlesCanvas = document.getElementById('particlesCanvas');
const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

// ============================================
// Theme Management
// ============================================

function updateThemeIcon(theme) {
    const icon = themeToggle?.querySelector('i');

    if (!icon) return;

    icon.className = theme === 'dark'
        ? 'fas fa-sun'
        : 'fas fa-moon';
}

function initTheme() {
    let savedTheme = 'light';

    try {
        savedTheme = localStorage.getItem('theme') || 'light';
    } catch (error) {
        console.warn('Theme preference could not be loaded.');
    }

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);

        try {
            localStorage.setItem('theme', newTheme);
        } catch (error) {
            console.warn('Theme preference could not be saved.');
        }

        updateThemeIcon(newTheme);
    });
}

// Initialize theme immediately to reduce theme flashing.
initTheme();

// ============================================
// Mobile Navigation
// ============================================

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');

        mobileToggle.classList.toggle('active', isActive);
        mobileToggle.setAttribute('aria-expanded', String(isActive));
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('click', event => {
        if (
            navLinks.classList.contains('active') &&
            !navLinks.contains(event.target) &&
            !mobileToggle.contains(event.target)
        ) {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ============================================
// Navbar Scroll Effect
// ============================================

function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle('scrolled', window.scrollY > 100);
}

window.addEventListener('scroll', updateNavbar, { passive: true });

// ============================================
// Smooth Scroll
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (event) {
        const href = this.getAttribute('href');

        if (!href || href === '#') {
            event.preventDefault();
            return;
        }

        const target = document.querySelector(href);

        if (!target) return;

        event.preventDefault();

        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;

        window.scrollTo({
            top: Math.max(0, offsetTop),
            behavior: 'smooth'
        });
    });
});

// ============================================
// Typing Animation
// ============================================

const roles = [
    'Computer Engineering Student',
    'Web Developer',
    'UI/UX Enthusiast',
    'Java Developer',
    'Python Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeRole() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
        typingText.textContent = currentRole.substring(0, charIndex);
        typingSpeed = 50;
    } else {
        charIndex++;
        typingText.textContent = currentRole.substring(0, charIndex);
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500;
    }

    setTimeout(typeRole, typingSpeed);
}

if (typingText) {
    typeRole();
}

// ============================================
// Particles Animation
// ============================================

function initParticles() {
    const canvas = particlesCanvas;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    let particles = [];
    let animationId;
    let canvasWidth = 0;
    let canvasHeight = 0;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const particleCount = isMobile ? 30 : 60;
    const connectionDistance = 120;

    class Particle {
        constructor() {
            this.x = Math.random() * canvasWidth;
            this.y = Math.random() * canvasHeight;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.8 - 0.4;
            this.speedY = Math.random() * 0.8 - 0.4;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvasWidth || this.x < 0) {
                this.speedX *= -1;
            }

            if (this.y > canvasHeight || this.y < 0) {
                this.speedY *= -1;
            }
        }

        draw() {
            const theme = document.documentElement.getAttribute('data-theme');
            const color = theme === 'dark'
                ? '230, 238, 243'
                : '10, 10, 10';

            ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvasWidth = rect.width;
        canvasHeight = rect.height;

        canvas.width = canvasWidth * dpr;
        canvas.height = canvasHeight * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = Array.from(
            { length: particleCount },
            () => new Particle()
        );
    }

    function connectParticles() {
        const theme = document.documentElement.getAttribute('data-theme');
        const color = theme === 'dark'
            ? '230, 238, 243'
            : '10, 10, 10';

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    const opacity =
                        (1 - distance / connectionDistance) * 0.2;

                    ctx.strokeStyle = `rgba(${color}, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        connectParticles();

        animationId = requestAnimationFrame(animate);
    }

    resizeCanvas();

    const resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
    });

    resizeObserver.observe(canvas);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            cancelAnimationFrame(animationId);
            animate();
        }
    });

    animate();
}

initParticles();

// ============================================
// Skills Progress Animation
// ============================================

function animateSkills() {
    const skillItems = document.querySelectorAll('.skill-item');

    if (!skillItems.length) return;

    if (!('IntersectionObserver' in window)) {
        skillItems.forEach(item => {
            const progressBar = item.querySelector('.skill-progress');

            if (progressBar) {
                progressBar.style.width =
                    `${getValidProgress(progressBar)}%`;
            }
        });

        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const progressBar = entry.target.querySelector('.skill-progress');

            if (progressBar) {
                const progress = getValidProgress(progressBar);

                setTimeout(() => {
                    progressBar.style.width = `${progress}%`;
                }, 200);
            }

            observer.unobserve(entry.target);
        });
    }, { threshold: 0.5 });

    skillItems.forEach(item => observer.observe(item));
}

function getValidProgress(progressBar) {
    const value = Number(progressBar.getAttribute('data-progress'));

    if (!Number.isFinite(value)) return 0;

    return Math.min(100, Math.max(0, value));
}

animateSkills();

// ============================================
// Project Filtering
// ============================================

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(button => {
            button.classList.remove('active');
            button.setAttribute('aria-pressed', 'false');
        });

        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        const filter = (btn.getAttribute('data-filter') || 'all').toLowerCase();

        projectCards.forEach(card => {
            const categories = (card.getAttribute('data-category') || '')
                .toLowerCase()
                .split(/\s+/)
                .filter(Boolean);

            const isVisible =
                filter === 'all' || categories.includes(filter);

            card.classList.toggle('hidden', !isVisible);
            card.style.display = isVisible ? '' : 'none';
        });
    });
});

// ============================================
// Project Details
// ============================================

const projectDetails = {
    'qr-project': {
        title: 'QR Code Scanner & Generator',
        description: 'A Java-based application that allows users to scan existing QR codes and generate new ones. It features a graphical interface built with Java Swing and uses the ZXing library for QR code processing.',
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

    'snake game': {
        title: 'Snake Game',
        description: 'An interactive and responsive Snake Game built to provide an enjoyable gaming experience. Players control the snake to collect food, grow in length, and achieve a high score while avoiding collisions.',
        image: 'snake game.png',
        features: [
            'Smooth and responsive snake movement',
            'Dynamic food generation system',
            'Real-time score tracking',
            'Game over and restart functionality',
            'Keyboard controls for intuitive gameplay',
            'Clean and user-friendly game interface'
        ],
        techStack: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/jethwa76/Snake-game',
        demo: 'https://jethwa76.github.io/Snake-game/'
    },

    // The HTML calls openProjectModal('tasknest').
    // This key intentionally matches that existing HTML ID.
    'tasknest': {
        title: 'Taskflow',
        description: 'Taskflow is a modern and responsive To-Do productivity web application designed to help students and professionals organize, track, and manage daily tasks. It features task management, priority handling, and a clean interface.',
        image: 'taskflow.png',
        features: [
            'Add, edit, and delete tasks',
            'Priority levels for task management',
            'Task status updates',
            'Search and filter functionality',
            'LocalStorage data persistence',
            'Responsive UI/UX design',
            'Dark mode ready interface',
            'Smooth interactions and animations'
        ],
        techStack: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/jethwa76/Taskflow',
        demo: 'https://taskflow-2-jikw.onrender.com'
    },

    'calcxpert': {
        title: 'CalcXpert - Advanced Calculator',
        description: 'A modern and responsive calculator web application designed for fast and accurate mathematical calculations. It features real-time evaluation and a clean user interface.',
        image: 'calcxpert.png',
        features: [
            'Basic arithmetic operations',
            'Real-time calculation updates',
            'Keyboard input support',
            'Clear and delete functionality',
            'Error handling for invalid expressions',
            'Responsive UI/UX design',
            'Dark mode ready interface',
            'Smooth button animations'
        ],
        techStack: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/jethwa76/CalcXpert',
        demo: 'https://jethwa76.github.io/CalcXpert/'
    },

    'travelloop': {
        title: 'TravelLoop Web App',
        description: 'TravelLoop is a full-stack travel management web application designed to help users explore destinations, plan trips, manage itineraries, and organize travel experiences.',
        image: 'travelloop.png',
        features: [
            'User registration and authentication',
            'Destination search and exploration',
            'Personalized trip planning',
            'Travel package and booking management',
            'Hotel and transportation booking modules',
            'Favorite destinations and trip history',
            'Reviews and rating system',
            'Responsive UI/UX design',
            'Secure authentication and data handling'
        ],
        techStack: [
            'React.js',
            'Node.js',
            'Express.js',
            'MongoDB',
            'JWT',
            'Google Maps API',
            'Cloudinary'
        ],
        github: 'https://github.com/jethwa76/travelloop',
        demo: 'https://traveloop-one.vercel.app/'
    }
};

// ============================================
// Project Modal
// ============================================

let previousFocusedElement = null;

function openProjectModal(projectId) {
    if (!projectModal || !modalBody) return;

    const project = projectDetails[projectId];

    if (!project) {
        console.error(`Project details not found: ${projectId}`);
        return;
    }

    previousFocusedElement = document.activeElement;

    const safeImage = encodeURI(project.image);

    modalBody.innerHTML = `
        <img
            src="${safeImage}"
            alt="${project.title}"
            loading="lazy"
            style="width: 100%; border-radius: 1rem; margin-bottom: 2rem;"
        >

        <h2 style="font-size: 2rem; margin-bottom: 1rem; color: var(--text-primary);">
            ${project.title}
        </h2>

        <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
            ${project.description}
        </p>

        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
            Key Features
        </h3>

        <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
            ${project.features.map(feature => `
                <li style="padding: 0.5rem 0; color: var(--text-secondary); display: flex; align-items: start; gap: 0.75rem;">
                    <i class="fas fa-check-circle" style="color: var(--accent-color); margin-top: 0.25rem; flex-shrink: 0;"></i>
                    <span>${feature}</span>
                </li>
            `).join('')}
        </ul>

        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
            Tech Stack
        </h3>

        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem;">
            ${project.techStack.map(tech => `
                <span class="tag">${tech}</span>
            `).join('')}
        </div>

        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <a
                href="${project.demo}"
                class="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i class="fas fa-external-link-alt"></i> Live Demo
            </a>

            <a
                href="${project.github}"
                class="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i class="fab fa-github"></i> View Code
            </a>
        </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeButton = projectModal.querySelector('.modal-close');

    if (closeButton) {
        closeButton.focus();
    }
}

function closeProjectModal() {
    if (!projectModal) return;

    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (previousFocusedElement) {
        previousFocusedElement.focus();
        previousFocusedElement = null;
    }
}

if (projectModal) {
    projectModal.addEventListener('click', event => {
        if (event.target === projectModal) {
            closeProjectModal();
        }
    });

    projectModal.addEventListener('keydown', event => {
        if (!projectModal.classList.contains('active')) return;

        if (event.key !== 'Tab') return;

        const focusableElements = projectModal.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    });
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        if (projectModal?.classList.contains('active')) {
            closeProjectModal();
        }

        if (navLinks?.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileToggle?.classList.remove('active');
            mobileToggle?.setAttribute('aria-expanded', 'false');
        }
    }
});

// ============================================
// Contact Form Validation & Submission
// ============================================

if (contactForm) {
    contactForm.addEventListener('submit', async event => {
        event.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const formStatus = document.getElementById('formStatus');

        if (
            !nameInput ||
            !emailInput ||
            !subjectInput ||
            !messageInput ||
            !formStatus
        ) {
            console.error('Contact form elements are missing.');
            return;
        }

        const name = nameInput.value.trim();
        const senderEmail = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        const honeypot = contactForm.querySelector('[name="honeypot"]');

        // Clear previous errors.
        document.querySelectorAll('.error-message').forEach(element => {
            element.textContent = '';
        });

        formStatus.textContent = '';
        formStatus.className = 'form-status';

        let isValid = true;

        if (name.length < 2) {
            document.getElementById('nameError').textContent =
                'Please enter a valid name (at least 2 characters).';

            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(senderEmail)) {
            document.getElementById('emailError').textContent =
                'Please enter a valid email address.';

            isValid = false;
        }

        if (subject.length < 3) {
            document.getElementById('subjectError').textContent =
                'Please enter a subject (at least 3 characters).';

            isValid = false;
        }

        if (message.length < 10) {
            document.getElementById('messageError').textContent =
                'Please enter a message (at least 10 characters).';

            isValid = false;
        }

        if (honeypot && honeypot.value.trim() !== '') {
            return;
        }

        if (!isValid) return;

        const submitBtn = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!submitBtn) return;

        const originalBtnText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Opening Email...';

        try {
            // Build a normal text email body.
            const emailBody =
                `Hello Harsh,\n\n` +
                `From: ${name}\n` +
                `Email: ${senderEmail}\n\n` +
                `Subject: ${subject}\n\n` +
                `Message:\n${message}\n\n` +
                `Sent from your portfolio website.`;

            // Encode the body exactly once.
            const mailtoLink =
                `mailto:harshyjethwa2020@gmail.com` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(emailBody)}`;

            // Open the visitor's default email application.
            window.location.href = mailtoLink;

            formStatus.textContent =
                'Your email application should open with your message. ' +
                'Please send the email from your email application.';

            formStatus.className = 'form-status success';

            // Do not reset the form automatically.
            // This lets the visitor retry if their email application does not open.

        } catch (error) {
            console.error('Contact form error:', error);

            formStatus.textContent =
                'Unable to open your email application. ' +
                'Please email harshyjethwa2020@gmail.com directly.';

            formStatus.className = 'form-status error';

        } finally {
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// ============================================
// Scroll to Top Button
// ============================================

function updateScrollTop() {
    if (!scrollTop) return;

    scrollTop.classList.toggle('visible', window.scrollY > 300);
}

window.addEventListener('scroll', updateScrollTop, { passive: true });

if (scrollTop) {
    scrollTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// Intersection Observer for Section Animations
// ============================================

function initSectionAnimations() {
    const sections = document.querySelectorAll('.section');

    if (!sections.length) return;

    if (
        !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition =
            'opacity 0.6s ease, transform 0.6s ease';

        observer.observe(section);
    });
}

initSectionAnimations();

// ============================================
// Active Navigation Link on Scroll
// ============================================

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 120;

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionBottom
        ) {
            currentSection = section.id;
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        const isActive =
            link.getAttribute('href') === `#${currentSection}`;

        link.classList.toggle('active', isActive);
    });
}

window.addEventListener('scroll', updateActiveNavigation, {
    passive: true
});

// ============================================
// Timeline Progress Animation
// ============================================

function initTimelineAnimation() {
    const progressTimeline = document.querySelector('.progress-timeline');

    if (!progressTimeline) return;

    const progressBar = progressTimeline.querySelector('.timeline-progress');

    if (!progressBar) return;

    const targetWidth = progressBar.style.width || '75%';

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            progressBar.style.width = '0%';

            requestAnimationFrame(() => {
                progressBar.style.width = targetWidth;
            });

            observer.unobserve(entry.target);
        });
    }, { threshold: 0.5 });

    observer.observe(progressTimeline);
}

initTimelineAnimation();

// ============================================
// Image Loading
// ============================================

function initLazyImages() {
    const images = document.querySelectorAll('img[data-src]');

    images.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
    });
}

// ============================================
// Initialize on Page Load
// ============================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    initLazyImages();

    updateNavbar();
    updateScrollTop();
    updateActiveNavigation();
});

// ============================================
// Console Message
// ============================================

console.log(
    '%cHello there!',
    'font-size: 20px; font-weight: bold; color: #0F62FE;'
);

console.log(
    '%cInterested in the code? Check out my GitHub!',
    'font-size: 14px; color: #00BFA6;'
);

console.log(
    '%chttps://github.com/jethwa76',
    'font-size: 12px; color: #5A5A5A;'
);
```
