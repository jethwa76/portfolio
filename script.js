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

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileToggle.classList.toggle('active');
    mobileToggle.setAttribute(
        'aria-expanded',
        navLinks.classList.contains('active')
    );
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
    });
});

// ============================================
// Navbar Scroll Effect
// ============================================

let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Smooth Scroll
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// Typing Animation
// ============================================

const roles = [
    'Computer Engineering Student',
    'Web Developer',
    'UI/UX Enthusiast',
    'JAVA Developer',
    'PYTHON Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeRole() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before typing next
    }
    
    setTimeout(typeRole, typingSpeed);
}

// Start typing animation
typeRole();

// ============================================
// Particles Animation
// ============================================

function initParticles() {
    const canvas = particlesCanvas;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width || this.x < 0) {
                this.speedX = -this.speedX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.speedY = -this.speedY;
            }
        }
        
        draw() {
            const theme = document.documentElement.getAttribute('data-theme');
            const color = theme === 'dark' ? '230, 238, 243' : '10, 10, 10';
            
            ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    const particles = [];
    const particleCount = 80;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Connect particles
        connectParticles();
        
        requestAnimationFrame(animate);
    }
    
    function connectParticles() {
        const theme = document.documentElement.getAttribute('data-theme');
        const color = theme === 'dark' ? '230, 238, 243' : '10, 10, 10';
        
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = (1 - distance / 120) * 0.2;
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
    
    animate();
}

// Initialize particles
initParticles();

// ============================================
// Skills Progress Animation
// ============================================

function animateSkills() {
    const skillItems = document.querySelectorAll('.skill-item');
    if (!skillItems.length) return;

    const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function fillSkillBar(item, immediate = false) {
        if (item.dataset.animated === 'true') return;

        const progressBar = item.querySelector('.skill-progress');
        if (!progressBar) return;

        const rawValue =
            progressBar.getAttribute('data-progress') ||
            item.getAttribute('data-level') ||
            '0';
        const progress = Math.max(0, Math.min(100, Number(rawValue) || 0));
        const skillName = item.getAttribute('data-skill') || 'Skill';
        const barContainer = item.querySelector('.skill-bar');

        if (barContainer) {
            barContainer.setAttribute('role', 'progressbar');
            barContainer.setAttribute('aria-label', `${skillName} proficiency`);
            barContainer.setAttribute('aria-valuemin', '0');
            barContainer.setAttribute('aria-valuemax', '100');
            barContainer.setAttribute('aria-valuenow', String(progress));
        }

        item.dataset.animated = 'true';

        if (immediate || prefersReducedMotion) {
            progressBar.style.transition = 'none';
            progressBar.style.width = `${progress}%`;
            // Restore transition on the next frame for any later updates
            requestAnimationFrame(() => {
                progressBar.style.transition = '';
            });
            return;
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                progressBar.style.width = `${progress}%`;
            });
        });
    }

    function fillVisibleOrPassedSkills() {
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        skillItems.forEach(item => {
            if (item.dataset.animated === 'true') return;
            const rect = item.getBoundingClientRect();
            if (rect.top <= viewportHeight) {
                fillSkillBar(item);
            }
        });
    }

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
        skillItems.forEach(item => fillSkillBar(item, true));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                fillSkillBar(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    skillItems.forEach(item => observer.observe(item));

    // Also fill any skill bars already in view or scrolled past (e.g., hash jumps or fast scrolls)
    fillVisibleOrPassedSkills();
    window.addEventListener('scroll', fillVisibleOrPassedSkills, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(fillVisibleOrPassedSkills, 300));
    window.addEventListener('load', fillVisibleOrPassedSkills);
}

animateSkills();

// ============================================
// Project Filtering
// ============================================

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        // Filter projects
        projectCards.forEach(card => {
            const categories = card.getAttribute('data-category').toLowerCase().split(' ');
            const filterMatch = filter === 'all' || categories.includes(filter.toLowerCase());

            if (filterMatch) {
                card.classList.remove('hidden');
                card.style.display = 'block';
            } else {
                card.classList.add('hidden');
                card.style.display = 'none';
            }
        });
    });
});

// ============================================
// Project Modal
// ============================================

const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

const projectDetails = {
    'qr-project': {
        title: 'QR Code Scanner & Generator',
        description: 'A comprehensive Java-based application that allows users to scan existing QR codes and generate new ones. The application features a modern GUI built with Java Swing and uses the ZXing library for QR code processing.',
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
    description: 'An interactive and visually engaging Snake Game built to provide an enjoyable and responsive gaming experience. Players control the snake to collect food, grow in length, and achieve the highest possible score while avoiding collisions.',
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
    'taskflow': {
    title: 'Taskflow',
    description: 'Taskflow is a modern and responsive To-Do productivity web application designed to help students and professionals efficiently organize, track, and manage daily tasks. It features smart task management, priority handling, and a clean UI/UX that enhances focus and workflow.',
    image: 'taskflow.png',
    features: [
        'Add, edit, and delete tasks seamlessly',
        'Priority levels for better task management',
        'Real-time task status updates',
        'Search and filter functionality',
        'LocalStorage data persistence',
        'Responsive and modern UI/UX design',
        'Dark mode ready interface',
        'Smooth micro-interactions and animations'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/jethwa76/Taskflow',
    demo: 'https://taskflow-2-jikw.onrender.com'
},
'calcxpert': {
    title: 'Advanced Calculator',
    description: 'Advanced Calculator is a modern and responsive web application designed to help students and professionals perform fast and accurate mathematical calculations. It features real-time evaluation and a clean UI/UX that ensures smooth and efficient usage.',
    image: 'calcxpert.png',
    features: [
        'Perform basic arithmetic operations seamlessly',
        'Real-time calculation updates',
        'Keyboard input support for faster usage',
        'Clear and delete functionality',
        'Error handling for invalid expressions',
        'Responsive and modern UI/UX design',
        'Dark mode ready interface',
        'Smooth button animations and interactions'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/jethwa76/CalcXpert',
    demo: 'https://jethwa76.github.io/CalcXpert/'
},
'certificate-showcase': {
    title: 'Certificate Showcase Website',
    description: 'Certificate Showcase Website is a modern and responsive portfolio platform designed to display and organize professional certificates and achievements. It provides an elegant interface with interactive certificate cards, category-based filtering, and a premium UI/UX experience.',
    image: 'certificate-showcase.png',
    features: [
        'Display certificates in a modern card-based layout',
        'Category-based certificate filtering',
        'Interactive certificate preview system',
        'Responsive design for desktop, tablet, and mobile',
        'Premium glassmorphism UI design',
        'Smooth animations and hover effects',
        'Organized achievement showcase',
        'Easy navigation and user-friendly interface'
    ],
    techStack: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'UI/UX',
        'Responsive Design'
    ],
    github: 'YOUR_GITHUB_LINK',
    demo: 'YOUR_LIVE_DEMO_LINK'
},
'travelloop': {
    title: 'TravelLoop Web App',
    description: 'TravelLoop is a full-stack travel management web application designed to help users explore destinations, plan trips, manage bookings, and create personalized travel experiences. It provides an interactive interface with modern features for seamless travel planning.',
    image: 'travelloop.png',
    features: [
        'User registration and secure authentication',
        'Destination search and exploration',
        'Personalized trip planning',
        'Travel package and booking management',
        'Hotel and transportation booking modules',
        'Favorite destinations and trip history',
        'Reviews and rating system',
        'Responsive and modern UI/UX design',
        'Secure data handling with authentication'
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
    github: 'https://github.com/jethwa76/travelloop.git',
    demo: 'https://traveloop-one.vercel.app/'
}
};

function openProjectModal(projectId) {
    const project = projectDetails[projectId];
    
    modalBody.innerHTML = `
        <img src="${project.image}" alt="${project.title}" style="width: 100%; border-radius: 1rem; margin-bottom: 2rem;">
        <h2 style="font-size: 2rem; margin-bottom: 1rem; color: var(--text-primary);">${project.title}</h2>
        <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">${project.description}</p>
        
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">Key Features</h3>
        <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
            ${project.features.map(feature => `
                <li style="padding: 0.5rem 0; color: var(--text-secondary); display: flex; align-items: start; gap: 0.75rem;">
                    <i class="fas fa-check-circle" style="color: var(--accent-color); margin-top: 0.25rem; flex-shrink: 0;"></i>
                    <span>${feature}</span>
                </li>
            `).join('')}
        </ul>
        
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">Tech Stack</h3>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem;">
            ${project.techStack.map(tech => `
                <span class="tag">${tech}</span>
            `).join('')}
        </div>
        
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <a href="${project.demo}" class="btn btn-primary">
                <i class="fas fa-external-link-alt"></i> Live Demo
            </a>
            <a href="${project.github}" class="btn btn-outline">
                <i class="fab fa-github"></i> View Code
            </a>
        </div>
    `;
    
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        closeProjectModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeProjectModal();
    }
});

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
    const initialEmailJSConfig = getEmailJSConfig();
    if (
        initialEmailJSConfig.publicKey &&
        typeof window.emailjs !== 'undefined' &&
        typeof window.emailjs.init === 'function'
    ) {
        window.emailjs.init({ publicKey: initialEmailJSConfig.publicKey });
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
        } else if (message.length > 5000) {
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
            setFormStatus(
                formStatus,
                'error',
                'fas fa-exclamation-circle',
                'Unable to reach the email service right now. Please check your connection and try again.'
            );
            return;
        }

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
            // Fallback for non-secure contexts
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
// Scroll to Top Button
// ============================================

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
});

scrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Intersection Observer for Animations
// ============================================

const sections = document.querySelectorAll('.section');
const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealSection(section) {
    section.style.opacity = '1';
    section.style.transform = 'translateY(0)';
}

if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    sections.forEach(revealSection);
} else {
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealSection(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    function revealVisibleOrPassedSections() {
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= viewportHeight) {
                revealSection(section);
                observer.unobserve(section);
            }
        });
    }

    // Observe all sections for fade-in animation
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Ensure sections already visible or jumped to via hash never stay hidden
    revealVisibleOrPassedSections();
    window.addEventListener('scroll', revealVisibleOrPassedSections, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisibleOrPassedSections, 100));
    window.addEventListener('load', revealVisibleOrPassedSections);
}

// ============================================
// Active Navigation Link on Scroll
// ============================================

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            navLink.classList.add('active');
        }
    });
});

// ============================================
// Timeline Progress Animation
// ============================================

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.timeline-progress');
            if (progressBar) {
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 200);
            }
            timelineObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const progressTimeline = document.querySelector('.progress-timeline');
if (progressTimeline) {
    timelineObserver.observe(progressTimeline);
}

// ============================================
// Prevent Default on Hash Links
// ============================================

document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
    });
});

// ============================================
// Initialize Everything on Load
// ============================================

window.addEventListener('load', () => {
    initTheme();
    
    // Add loaded class to body for animations
    document.body.classList.add('loaded');
    
    // Preload images for better UX
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
    });
});

// ============================================
// Accessibility: Focus Management
// ============================================

// Trap focus in modal
projectModal.addEventListener('keydown', (e) => {
    if (!projectModal.classList.contains('active')) return;
    
    if (e.key === 'Tab') {
        const focusableElements = projectModal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

// ============================================
// Performance: Debounce Resize Events
// ============================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

window.addEventListener('resize', debounce(() => {
    // Handle any resize-specific logic here
    console.log('Window resized');
}, 250));

// ============================================
// Console Message
// ============================================

console.log('%c👋 Hello there!', 'font-size: 20px; font-weight: bold; color: #0F62FE;');
console.log('%cInterested in the code? Check out my GitHub!', 'font-size: 14px; color: #00BFA6;');
console.log('%chttps://github.com/yourusername', 'font-size: 12px; color: #5A5A5A;');
