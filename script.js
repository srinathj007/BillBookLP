document.addEventListener('DOMContentLoaded', () => {
    // SPA Router Logic
    const views = document.querySelectorAll('.view-section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    function switchView() {
        // Get current hash or default to #home
        let hash = window.location.hash || '#home';
        if (hash === '#' || hash === '') hash = '#home';

        // Check if it's a top-level view (e.g. #about -> #view-about)
        const targetView = document.querySelector(`#view-${hash.substring(1)}`);

        if (targetView) {
            // It IS a main view
            views.forEach(view => view.classList.remove('active-view'));
            targetView.classList.add('active-view');
            window.scrollTo(0, 0);
            updateNav(hash);
        } else {
            // It is NOT a main view (e.g. #features, #cta), so it must be inside Home
            // 1. Ensure Home is active
            const currentView = document.querySelector('.view-section.active-view');
            if (!currentView || currentView.id !== 'view-home') {
                views.forEach(view => view.classList.remove('active-view'));
                document.querySelector('#view-home').classList.add('active-view');
            }

            // 2. Scroll to the specific section
            const targetEl = document.querySelector(hash);
            if (targetEl) {
                // Formatting delay to ensure layout is ready
                setTimeout(() => {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }, 10);
            }
            updateNav(hash);
        }

        // Close mobile menu if open
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = mobileBtn.querySelector('ion-icon');
            if (icon) icon.setAttribute('name', 'menu-outline');
        }
    }

    function updateNav(hash) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            // Exact match
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            }
        });
    }

    // Listen for hash changes
    window.addEventListener('hashchange', switchView);

    // Initial load
    switchView();

    // Sticky Header Effect
    const header = document.querySelector('#header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileBtn.classList.toggle('active');

            const icon = mobileBtn.querySelector('ion-icon');
            if (navMenu.classList.contains('active')) {
                icon.setAttribute('name', 'close-outline');
            } else {
                icon.setAttribute('name', 'menu-outline');
            }
        });
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
});
