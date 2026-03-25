/**
 * NORIGAMI - JavaScript
 * Sushi & Tortas Ahogadas - Guadalajara
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // NAVBAR SCROLL EFFECT
    // ==========================================
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            updateMobileMenuIcon();
        });

        // Close mobile menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                updateMobileMenuIcon();
            });
        });

        function updateMobileMenuIcon() {
            const isOpen = mobileMenu.classList.contains('open');
            mobileMenuBtn.innerHTML = isOpen 
                ? `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                   </svg>`
                : `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                   </svg>`;
        }
    }

    // ==========================================
    // MENU TABS FUNCTIONALITY
    // ==========================================
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuContents = document.querySelectorAll('.menu-content');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            menuTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Hide all content
            menuContents.forEach(content => content.classList.remove('active'));
            
            // Show corresponding content
            const category = tab.dataset.category;
            const targetContent = document.getElementById(`menu-${category}`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // ==========================================
    // SCROLL TO CATEGORY FUNCTION
    // ==========================================
    window.scrollToCategory = (category) => {
        const menuSection = document.getElementById('menu');
        if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
            
            // Activate the corresponding tab
            setTimeout(() => {
                const tab = document.querySelector(`[data-category="${category}"]`);
                if (tab) {
                    tab.click();
                }
            }, 500);
        }
    };

    // ==========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ==========================================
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

    // Observe all cards
    document.querySelectorAll('.category-card, .product-card, .contact-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // ==========================================
    // THEME TOGGLE
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            const isLight = body.classList.contains('light-theme');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    }

    // ==========================================
    // SOCIAL FLOATING MENU
    // ==========================================
    const socialFloatBtn = document.getElementById('socialFloatBtn');
    const socialMenu = document.getElementById('socialMenu');

    if (socialFloatBtn && socialMenu) {
        socialFloatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            socialMenu.classList.toggle('open');
        });

        // Close social menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!socialFloatBtn.contains(e.target) && !socialMenu.contains(e.target)) {
                socialMenu.classList.remove('open');
            }
        });
    }
});
