// ... existing code ...

// Initialisation de GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Animation de l'image de fond
function initializeHeroBackground() {
    gsap.to('.hero-bg', {
        scale: 1.1,
        duration: 20,
        ease: "none",
        repeat: -1,
        yoyo: true
    });
}

// Animation du slider des noms
function initializeNameSlider() {
    const names = gsap.utils.toArray('.slider-name');
    let currentIndex = 0;

    // Masquer tous les noms sauf le premier
    gsap.set(names, { opacity: 0, y: 20 });
    gsap.set(names[0], { opacity: 1, y: 0 });

    // Timeline pour l'animation de transition
    const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1
    });

    // Ajouter chaque nom à la timeline
    names.forEach((name, index) => {
        const nextIndex = (index + 1) % names.length;
        
        tl.to(name, {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: "power2.in"
        })
        .set(names[nextIndex], { y: 20 })
        .to(names[nextIndex], {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out"
        })
        .to({}, { duration: 2 }); // Pause entre chaque transition
    });
}

// Effet de cercles d'énergie
function createEnergyCircles() {
    const container = document.querySelector('.energy-circles');
    
    function createCircle() {
        const circle = document.createElement('div');
        circle.className = 'energy-circle';
        container.appendChild(circle);

        gsap.set(circle, {
            left: '50%',
            top: '50%',
            xPercent: -50,
            yPercent: -50,
            scale: 0,
            border: '2px solid rgba(230, 0, 115, 0.5)'
        });

        gsap.to(circle, {
            scale: 2,
            opacity: 0,
            duration: gsap.utils.random(2, 3),
            ease: "power1.out",
            onComplete: () => {
                circle.remove();
                createCircle();
            }
        });
    }

    // Créer plusieurs cercles avec des délais différents
    for (let i = 0; i < 3; i++) {
        setTimeout(createCircle, i * 1000);
    }
}

// Effet d'éclair
function createLightningEffect() {
    const lightning = document.querySelector('.lightning-effect');
    
    function flash() {
        gsap.to(lightning, {
            opacity: gsap.utils.random(0.2, 0.4),
            duration: 0.1,
            repeat: 3,
            yoyo: true,
            ease: "power1.inOut",
            onComplete: () => {
                gsap.set(lightning, { opacity: 0 });
                gsap.delayedCall(gsap.utils.random(3, 6), flash);
            }
        });
    }

    flash();
}

// Création des particules
function createParticles() {
    const container = document.createElement('div');
    container.className = 'particles';
    document.body.appendChild(container);

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        container.appendChild(particle);

        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;

        gsap.set(particle, {
            x: x,
            y: y,
            scale: gsap.utils.random(0.5, 1)
        });

        gsap.to(particle, {
            duration: gsap.utils.random(2, 4),
            x: x + gsap.utils.random(-100, 100),
            y: y + gsap.utils.random(-100, 100),
            repeat: -1,
            yoyo: true,
            ease: "none"
        });
    }
}

// Animation des sections au scroll
function initializeSectionAnimations() {
    gsap.utils.toArray('section').forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 30,
            duration: 1,
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "top 20%",
                toggleActions: "play none none none"
            }
        });
    });
}

// Animation des cartes de chansons
function initializeSongCardsAnimation() {
    const songCards = gsap.utils.toArray('.song-card');
    
    songCards.forEach((card, index) => {
        gsap.set(card, {
            opacity: 0,
            y: 50
        });

        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top bottom-=100",
                end: "bottom center",
                toggleActions: "play none none reverse"
            },
            delay: index * 0.1 // Effet cascade
        });
    });
}

// Hero Slider Animation
function initializeHeroSlider() {
    const slides = gsap.utils.toArray('.slide-image');
    const slideDuration = 2;
    const slideDelay = 3;

    // Set initial state
    gsap.set(slides, {
        yPercent: 100,
        opacity: 0
    });
    gsap.set(slides[0], {
        yPercent: 0,
        opacity: 1
    });
    slides[0].classList.add('active');

    // Create the timeline
    const tl = gsap.timeline({
        repeat: -1
    });

    slides.forEach((slide, i) => {
        const nextSlide = slides[(i + 1) % slides.length];

        tl.to(slide, {
            yPercent: -100,
            opacity: 0,
            duration: slideDuration,
            ease: "power2.inOut",
            onStart: () => {
                slide.classList.remove('active');
            }
        })
        .fromTo(nextSlide, 
            {
                yPercent: 100,
                opacity: 0
            },
            {
                yPercent: 0,
                opacity: 1,
                duration: slideDuration,
                ease: "power2.inOut",
                onStart: () => {
                    nextSlide.classList.add('active');
                }
            },
            "-=" + slideDuration
        )
        .to({}, {
            duration: slideDelay
        });
    });

    // Add scale animation to current slide
    slides.forEach((slide) => {
        gsap.to(slide.querySelector('img'), {
            scale: 1.1,
            duration: slideDuration + slideDelay,
            ease: "none",
            repeat: -1,
            yoyo: true,
            paused: true
        });
    });

    // Control scale animation based on slide visibility
    tl.eventCallback("onUpdate", () => {
        slides.forEach((slide) => {
            const scaleAnim = gsap.getTweensOf(slide.querySelector('img'))[0];
            if (gsap.getProperty(slide, "opacity") > 0.5) {
                scaleAnim?.play();
            } else {
                scaleAnim?.pause(0);
            }
        });
    });
}

// Awards Carousel
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.award-slide');
    const prevButton = document.querySelector('.prev-award');
    const nextButton = document.querySelector('.next-award');
    let currentSlide = 0;

    // Initialize first slide
    slides[0].classList.add('active');

    function updateSlides(direction) {
        // Remove all classes
        slides[currentSlide].classList.remove('active');
        
        // Update current slide index
        if (direction === 'next') {
            currentSlide = (currentSlide + 1) % slides.length;
        } else {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        }

        // Add appropriate classes
        slides[currentSlide].classList.add('active');

        // Add animation classes
        if (direction === 'next') {
            slides[currentSlide].style.transform = 'translateX(0)';
        } else {
            slides[currentSlide].style.transform = 'translateX(0)';
        }
    }

    // Event listeners for buttons
    nextButton.addEventListener('click', () => updateSlides('next'));
    prevButton.addEventListener('click', () => updateSlides('prev'));

    // Auto-advance carousel every 5 seconds
    setInterval(() => updateSlides('next'), 5000);
});

// Theme Toggle Functionality
function initializeThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Check for saved theme preference, otherwise use system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.classList.toggle('dark', savedTheme === 'dark');
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        html.classList.toggle('dark', prefersDark);
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        html.classList.toggle('dark');
        localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');

        // Trigger GSAP animations refresh
        ScrollTrigger.refresh();
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            html.classList.toggle('dark', e.matches);
            ScrollTrigger.refresh();
        }
    });
}

// Loader Animation
function initializeLoader() {
    const loader = document.getElementById('loader');
    const messages = document.querySelectorAll('.message-slide');
    let currentMessage = 0;

    // Show first message immediately
    messages[0].classList.add('active');

    // Switch messages every 2.5 seconds
    const messageInterval = setInterval(() => {
        messages[currentMessage].classList.remove('active');
        currentMessage = (currentMessage + 1) % messages.length;
        messages[currentMessage].classList.add('active');
    }, 2500);

    // Hide loader after 10 seconds
    setTimeout(() => {
        clearInterval(messageInterval);
        loader.classList.add('hidden');
        
        // Remove loader from DOM after transition
        setTimeout(() => {
            loader.remove();
        }, 500);
    }, 10000);

    // Prevent scrolling while loader is visible
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        document.body.style.overflow = '';
    }, 10000);
}

// Initialisation au chargement de la page
window.addEventListener('load', () => {
    initializeLoader();
    initializeThemeToggle();
    initializeHeroSlider();
    initializeNameSlider();
    createEnergyCircles();
    createLightningEffect();
    createParticles();
    initializeSectionAnimations();
    initializeSongCardsAnimation();
});