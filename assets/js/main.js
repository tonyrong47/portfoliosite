// main.js

// Wait for DOM to load
window.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initNavigation();
    initThemeToggle();
    initHeroTypingEffect();
    initStatsCounter();
    initMatrixRain();
    initScrollSpy();
});

function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 2000); // Simulate loading
}

function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const htmlElem = document.documentElement;
    
    toggleBtn.addEventListener('click', () => {
        if (htmlElem.getAttribute('data-theme') === 'dark') {
            htmlElem.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        } else {
            htmlElem.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Apply saved theme
    const savedTheme = localStorage.getItem('theme');
    if(savedTheme) {
        htmlElem.setAttribute('data-theme', savedTheme);
    }
}

function scrollToSection(id) {
    const elem = document.getElementById(id);
    if(elem) {
        elem.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
}

function initHeroTypingEffect() {
    const typingText = document.querySelector('.typing-text');
    if(!typingText) return;

    const fullText = typingText.getAttribute('data-text');
    let idx = 0;

    function type() {
        if (idx <= fullText.length) {
            typingText.textContent = fullText.substring(0, idx);
            idx++;
            setTimeout(type, 150);
        } else {
            typingText.textContent = fullText;
        }
    }

    setTimeout(type, 1000);
}

function initStatsCounter() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        let count = 0;
        const increment = target > 1000 ? Math.floor(target / 200) : 1;

        const updateCounter = () => {
            if(count < target) {
                count += increment;
                if(count > target) count = target;
                counter.textContent = count.toLocaleString();
                setTimeout(updateCounter, 20);
            }
        };

        updateCounter();
    });
}

function initMatrixRain() {
    const matrix = document.getElementById('matrix-rain');
    if(!matrix) return;

    const canvas = document.createElement('canvas');
    matrix.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let width, height;
    let columns;
    let drops = [];

    function resize() {
        width = matrix.clientWidth;
        height = matrix.clientHeight;
        canvas.width = width;
        canvas.height = height;
        columns = Math.floor(width / 20);
        drops = Array(columns).fill(1);
    }

    function draw() {
        ctx.fillStyle = 'rgba(10,14,20,0.05)';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#64ffda';
        ctx.font = '20px monospace';

        drops.forEach((y, i) => {
            const text = String.fromCharCode(12448 + Math.floor(Math.random() * 50));
            ctx.fillText(text, i * 20, y * 20);

            if(y * 20 > height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        });
    }

    resize();
    window.addEventListener('resize', resize);

    setInterval(draw, 50);
}

function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    function onScroll() {
        let current = '';
        const scrollY = window.pageYOffset + 80;

        sections.forEach(section => {
            if(scrollY >= section.offsetTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', onScroll);
    onScroll();
}
// Add to your main.js file

// Initialize skill bar animations when section comes into view
function initSkillAnimations() {
    const skillBars = document.querySelectorAll('.level-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const level = progressBar.getAttribute('data-level');
                
                // Animate the progress bar
                setTimeout(() => {
                    progressBar.style.width = level + '%';
                }, 200);
                
                // Unobserve after animation
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initSkillAnimations();
});

// Expose scrollToSection globally
window.scrollToSection = scrollToSection;
