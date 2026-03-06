import './index.css';

// Initialize Lucide icons
declare const lucide: any;
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    if (mobileMenuBtn && mobileMenu && menuIcon) {
        let isOpen = false;

        mobileMenuBtn.addEventListener('click', () => {
            isOpen = !isOpen;

            if (isOpen) {
                mobileMenu.classList.remove('hidden');
                // Small delay to allow display block to apply before animating opacity/transform
                setTimeout(() => {
                    mobileMenu.classList.remove('opacity-0', '-translate-y-2');
                    mobileMenu.classList.add('opacity-100', 'translate-y-0');
                }, 10);
                menuIcon.setAttribute('data-lucide', 'x');
            } else {
                mobileMenu.classList.remove('opacity-100', 'translate-y-0');
                mobileMenu.classList.add('opacity-0', '-translate-y-2');
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 300); // match duration-300
                menuIcon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons(); // re-init icon
        });

        // Close menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                isOpen = false;
                mobileMenu.classList.remove('opacity-100', 'translate-y-0');
                mobileMenu.classList.add('opacity-0', '-translate-y-2');
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 300);
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // Intersection Observer for scroll animations (replaces framer-motion)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add absolute classes to end animation state
                if (entry.target.classList.contains('fade-in-up')) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-8');
                } else if (entry.target.classList.contains('fade-in')) {
                    entry.target.classList.add('opacity-100', 'scale-100');
                    entry.target.classList.remove('opacity-0', 'scale-95');
                }
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Initial setup for animation classes
    document.querySelectorAll('.fade-in-up').forEach(el => {
        el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700', 'ease-out');
        observer.observe(el);
    });

    document.querySelectorAll('.fade-in').forEach(el => {
        el.classList.add('opacity-0', 'scale-95', 'transition-all', 'duration-700', 'ease-out');
        observer.observe(el);
    });
});
