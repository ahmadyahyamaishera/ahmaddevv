// script.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a, .nav-links li a');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !navLinks.classList.contains('active'));
                icon.classList.toggle('fa-xmark', navLinks.classList.contains('active'));
            }
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 2. Combined High-Performance Scroll Event (Navbar, Active Links & Back to Top)
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section, header, #hero');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Navbar styling on scroll
        if (navbar) {
            navbar.style.boxShadow = scrollPos > 50 ? '0 2px 10px rgba(0, 0, 0, 0.3)' : 'none';
        }

        // Back to top button visibility
        if (backToTopBtn) {
            if (scrollPos > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }

        // Active navigation highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPos >= (sectionTop - 200)) {
                current = section.getAttribute('id') || '';
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            if (href && current && href.includes(current)) {
                item.classList.add('active');
            }
        });
    });

    // 3. Typing Effect
    const typeTarget = document.querySelector('.typing-text');
    const textToType = "Modern Web Solutions";
    let charIndex = 0;

    function typeWriter() {
        if (typeTarget && charIndex < textToType.length) {
            typeTarget.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        }
    }
    
    if (typeTarget) {
        setTimeout(typeWriter, 500);
    }

    // 4. Scroll Reveal & Animated Skill Bars (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                
                // If it's a skill card, animate the inner progress bar width
                if (entry.target.classList.contains('skill-card')) {
                    const bar = entry.target.querySelector('.progress');
                    if (bar) {
                        const targetWidth = bar.getAttribute('data-width');
                        if (targetWidth) {
                            bar.style.width = targetWidth;
                        }
                    }
                }
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });
});