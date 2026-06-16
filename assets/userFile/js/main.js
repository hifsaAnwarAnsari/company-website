// SCroll navigation
// Add this script to handle active states
document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.getElementById('mainNavbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Function to update active state
    function setActiveLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';

        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href').split('/').pop();
            if (linkPath === currentPath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Initial call
    setActiveLink();

    // Update on navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Close offcanvas on mobile
            const offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('navbarOffcanvas'));
            if (offcanvas) {
                offcanvas.hide();
            }
        });
    });

    // Scroll behavior for navbar
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
            navbar.classList.remove('navbar-initial');
        } else {
            navbar.classList.remove('navbar-scrolled');
            navbar.classList.add('navbar-initial');
        }
    });
});
// ******************************** end

// copy right
document.getElementById("copyright-year").innerHTML = new Date().getFullYear();

// ******************************** end

// aos
AOS.init();




document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // Make all items visible
    gsap.set(".reveal__img_item", { opacity: 1 });

    gsap.registerPlugin(ScrollTrigger);
    const items = gsap.utils.toArray(".reveal__img_item");

    items.forEach((item) => {
        const imginner = item.querySelector(".reveal__img_inner");
        const imgB1 = item.querySelector(".reveal__img_b1");
        const imgimg = item.querySelector(".reveal__img_img");

        // Set initial properties based on animation type
        let initialProps = {};
        let animateProps = {};
        let clipPathEnd = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

        if (item.classList.contains("up-down")) {
            initialProps = { y: -150 };
            animateProps = { y: 0 };
        } else if (item.classList.contains("down-up")) {
            initialProps = { y: 150 };
            animateProps = { y: 0 };
        } else if (item.classList.contains("left-right")) {
            initialProps = { x: -150 };
            animateProps = { x: 0 };
        } else if (item.classList.contains("right-left")) {
            initialProps = { x: 150 };
            animateProps = { x: 0 };
        }

        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: item,
                start: "top 70%",
                toggleActions: "play none none none",
                // markers: true
            },
        });

        // Item movement
        tl.fromTo(item, initialProps, {
            ...animateProps,
            duration: 1.5,
            ease: "expo.out",
        });

        // Inner container clip-path
        tl.to(
            imginner,
            {
                clipPath: clipPathEnd,
                duration: 0.8,
                ease: "expo.out",
            },
            "-=1.2"
        );

        // Image container clip-path
        tl.to(
            imgB1,
            {
                clipPath: clipPathEnd,
                duration: 1.2,
                ease: "expo.out",
            },
            "-=0.8"
        );

        // Image animation (comes from same direction as item)
        tl.fromTo(
            imgimg,
            {
                scale: 1.5,
                opacity: 0,
                ...initialProps,
            },
            {
                scale: 1,
                opacity: 1,
                ...animateProps,
                duration: 1.5,
                ease: "expo.out",
            },
            "-=1.2"
        );
    });
});

//  // Section reveal animations
            gsap.utils.toArray('.section').forEach(section => {
                gsap.fromTo(section, 
                    { opacity: 0, y: 100 },
                    { 
                        opacity: 1, 
                        y: 0,
                        duration: 1,
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            });
            