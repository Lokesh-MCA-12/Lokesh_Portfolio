/* ==========================================================================
   PORTFOLIO DYNAMIC SCRIPTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCursorGlow();
    initNavbar();
    initTypewriter();
    initScrollReveal();
    initParticleNetwork();
    initContactForm();
    initCertifications();
});


/* ==========================================================================
   1. CURSOR GLOW EFFECT
   ========================================================================== */
function initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;

    // Only enable glow on non-touch devices
    if (window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', (e) => {
            glow.style.opacity = '1';
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        });

        document.addEventListener('mouseleave', () => {
            glow.style.opacity = '0';
        });
    }
}

/* ==========================================================================
   2. NAVBAR & NAVIGATION
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    // Sticky Navbar on Scroll & Show Scroll to Top
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 500) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.pointerEvents = 'all';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.pointerEvents = 'none';
        }
        
        scrollSpy();
    });

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
    });

    // Close Mobile Menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            navLinksContainer.classList.remove('open');
        });
    });

    // Scroll to Top click
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Scroll Spy: Highlight active nav link on scroll
    const sections = document.querySelectorAll('section, header');
    
    function scrollSpy() {
        let currentSectionId = 'home';
        const scrollPosition = window.scrollY + 200; // Offset for navbar height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }
}

/* ==========================================================================
   3. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter-text');
    if (!typewriterElement) return;

    const words = JSON.parse(typewriterElement.getAttribute('data-words'));
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 40; // Deleting is faster
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 80; // Typing speed
        }

        // Word completed typing
        if (!isDeleting && charIndex === currentWord.length) {
            typeDelay = 2000; // Pause at the end of the word
            isDeleting = true;
        } 
        // Word completed deleting
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeDelay = 500; // Pause before typing the next word
        }

        setTimeout(type, typeDelay);
    }

    // Start effect with delay
    setTimeout(type, 1000);
}

/* ==========================================================================
   4. SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's a skill card, trigger progress bar animation
                if (entry.target.classList.contains('skills-grid')) {
                    animateProgressBars(entry.target);
                }
                
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(element => {
        revealObserver.observe(element);
    });

    function animateProgressBars(gridElement) {
        const progressFills = gridElement.querySelectorAll('.progress-fill');
        progressFills.forEach(fill => {
            // Width is already set in inline HTML style, we trigger the transition by refreshing or applying
            const targetWidth = fill.style.width;
            fill.style.width = '0';
            setTimeout(() => {
                fill.style.width = targetWidth;
            }, 100);
        });
    }
}

/* ==========================================================================
   5. INTERACTIVE CANVAS PARTICLE NETWORK
   ========================================================================== */
function initParticleNetwork() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    const mouse = {
        x: null,
        y: null,
        radius: 120 // Interaction distance
    };

    // Resize canvas to fit window
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    window.addEventListener('resize', resizeCanvas);
    
    // Track Mouse
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            // Collision detection with canvas borders
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Move particle
            this.x += this.directionX;
            this.y += this.directionY;

            // Draw particle
            this.draw();
        }
    }

    // Initialize particles array
    function initParticles() {
        particles = [];
        // Determine density of particles based on screen size
        const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 80);
        const colors = ['rgba(0, 255, 136, 0.4)', 'rgba(0, 210, 255, 0.4)', 'rgba(255, 255, 255, 0.15)'];

        for (let i = 0; i < numberOfParticles; i++) {
            const size = (Math.random() * 2) + 1;
            const x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
            const y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
            const directionX = (Math.random() * 0.4) - 0.2;
            const directionY = (Math.random() * 0.4) - 0.2;
            const color = colors[Math.floor(Math.random() * colors.length)];

            particles.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // Connect particles near each other and mouse
    function connect() {
        let opacityValue = 1;
        const maxDist = 100;

        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDist) {
                    opacityValue = 1 - (distance / maxDist);
                    ctx.strokeStyle = `rgba(0, 210, 255, ${opacityValue * 0.08})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }

            // Connect to mouse
            if (mouse.x !== null && mouse.y !== null) {
                const dx = particles[a].x - mouse.x;
                const dy = particles[a].y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius) {
                    opacityValue = 1 - (distance / mouse.radius);
                    ctx.strokeStyle = `rgba(0, 255, 136, ${opacityValue * 0.15})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animate() {
        animationFrameId = requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
        }
        connect();
    }

    resizeCanvas();
    animate();
}

/* ==========================================================================
   6. CONTACT FORM SUBMISSION (SIMULATION)
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const responseMsg = document.getElementById('form-response-msg');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // UI Feedback - Disable button & show sending state
        submitBtn.disabled = true;
        const btnText = submitBtn.querySelector('span');
        const btnIcon = submitBtn.querySelector('i');
        const originalText = btnText.textContent;
        
        btnText.textContent = 'Sending...';
        btnIcon.className = 'fa-solid fa-spinner fa-spin';

        responseMsg.className = 'form-response-msg';
        responseMsg.style.display = 'none';

        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Success State
                responseMsg.className = 'form-response-msg success';
                responseMsg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully.';
                responseMsg.style.display = 'block';
                form.reset();
            } else {
                // Server Error
                responseMsg.className = 'form-response-msg error';
                responseMsg.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Oops! Something went wrong. Please try again later.';
                responseMsg.style.display = 'block';
            }
        } catch (error) {
            // Network Error
            responseMsg.className = 'form-response-msg error';
            responseMsg.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Network error. Please check your connection and try again.';
            responseMsg.style.display = 'block';
        } finally {
            // Restore button state
            submitBtn.disabled = false;
            btnText.textContent = originalText;
            btnIcon.className = 'fa-solid fa-paper-plane';

            // Clear response message after 8 seconds
            setTimeout(() => {
                responseMsg.style.display = 'none';
            }, 8000);
        }
    });
}

/* ==========================================================================
   7. CERTIFICATIONS — FILTER & LIGHTBOX
   ========================================================================== */
function initCertifications() {
    const filterBtns = document.querySelectorAll('.cert-filter-btn');
    const certCards  = document.querySelectorAll('.cert-card');

    if (!filterBtns.length || !certCards.length) return;

    /* ---- Filter Logic ---- */
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            certCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ---- Lightbox Logic ---- */
    const lightbox     = document.getElementById('cert-lightbox');
    const lbImg        = document.getElementById('lightbox-img');
    const lbTitle      = document.getElementById('lightbox-title');
    const lbClose      = document.getElementById('lightbox-close');
    const lbPrev       = document.getElementById('lightbox-prev');
    const lbNext       = document.getElementById('lightbox-next');
    const lbBackdrop   = document.getElementById('lightbox-backdrop');

    if (!lightbox) return;

    let currentIndex = 0;
    let visibleCards = [];

    function getVisibleCards() {
        return [...certCards].filter(c => !c.classList.contains('hidden'));
    }

    function openLightbox(index) {
        visibleCards = getVisibleCards();
        currentIndex = index;
        showSlide(currentIndex);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showSlide(index) {
        const card = visibleCards[index];
        if (!card) return;
        const img = card.querySelector('img');
        lbImg.src   = img.src;
        lbImg.alt   = img.alt;
        lbTitle.textContent = card.dataset.title || img.alt;
        // Re-trigger animation
        lbImg.style.animation = 'none';
        lbImg.offsetHeight; // reflow
        lbImg.style.animation = '';
    }

    // Open on card click
    certCards.forEach((card) => {
        card.addEventListener('click', () => {
            visibleCards = getVisibleCards();
            const idx = visibleCards.indexOf(card);
            if (idx !== -1) openLightbox(idx);
        });
    });

    // Close
    lbClose.addEventListener('click', closeLightbox);
    lbBackdrop.addEventListener('click', closeLightbox);

    // Prev / Next
    lbPrev.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
        showSlide(currentIndex);
    });
    lbNext.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % visibleCards.length;
        showSlide(currentIndex);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape')      closeLightbox();
        if (e.key === 'ArrowLeft')   { currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length; showSlide(currentIndex); }
        if (e.key === 'ArrowRight')  { currentIndex = (currentIndex + 1) % visibleCards.length; showSlide(currentIndex); }
    });
}
