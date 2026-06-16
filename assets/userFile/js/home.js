// Preloader animation
const digit1 = document.querySelector(".digital-1");
const digit2 = document.querySelector(".digital-2");
const digit3 = document.querySelector(".digital-3");

if (digit1 && digit2 && digit3) {

    // Add extra numbers to digit3
    for (let i = 0; i < 10; i++) {
        const div = document.createElement("div");
        div.className = "num";
        div.textContent = i;
        digit3.appendChild(div);
    }

    const finalDigit = document.createElement("div");
    finalDigit.className = "num";
    finalDigit.textContent = "0";
    digit3.appendChild(finalDigit);

    function animate(digit, duration, delay = 1) {
        const numHeight = digit.querySelector(".num").clientHeight;
        const totalDistance = (digit.querySelectorAll(".num").length - 1) * numHeight;
        gsap.to(digit, {
            y: -totalDistance,
            duration: duration,
            delay: delay,
            ease: "power2.inOut"
        });
    }

    animate(digit3, 5);
    animate(digit2, 6);
    animate(digit1, 2, 5);
}
gsap.to(".progress-bar", {
    width: "30%",
    duration: 2,
    delay: 7,
    ease: "power4.inOut"
});

gsap.to(".progress-bar", {
    width: "100%",
    opacity: 0,
    duration: 2,
    delay: 8.5,
    ease: "power3.inOut",
    onComplete: () => {
        gsap.set(".pre-loader", {
            scale: 0,
            ease: "power4.inOut",
            delay: 7,
        });
        // Show content wrapper
        gsap.set(".content-wrapper", { display: "flex" });

        // Animate content-wrapper in from left (small scale) to center
        gsap.to(".content-wrapper", {
            x: "-50%",
            scale: 0.5,
            duration: 2,
            ease: "power4.inOut",
            onComplete: function () {
                // Then scale up to full size while centered
                gsap.to(".content-wrapper", {
                    scale: 1,
                    duration: 2,
                    ease: "power4.inOut",
                    onComplete: startContentAnimation
                });
            }
        });
    }
});


// In the startContentAnimation() function, modify the timeline like this:
function startContentAnimation() {
    console.log("Container animations started");
    gsap.registerPlugin(CustomEase);
    CustomEase.create("hop", "0.9, 0, 0.1, 1");
    gsap.set(".bg-color-hero", { backgroundSize: "110%" });

    const t1 = gsap.timeline({
        defaults: { ease: "hop" },
    });

    t1.to(".word h1", {
        y: "0%",
        duration: 1,
    }, "<")
        .to(".divider-layer", {
            scaleY: "100%",
            duration: 1,
            onComplete: () => {
                gsap.to(".divider-layer", {
                    opacity: 0,
                    duration: 0.4,
                    delay: 0.3,
                });
            },
        })
        .to("#word-1 h1", {
            y: "100%",
            duration: 1,
            delay: 0.3,
        })
        .to("#word-2 h1", {
            y: "-100%",
            duration: 1,
        }, "<")
        .to(".block-layer:first-child", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1,
        }, "-=0.5")
        .to(".block-layer:last-child", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1,
        }, "-=0.8")


        // Then continue with other animations
        .to(".loader-layer", {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                document.querySelector(".loader-layer").style.display = "none";
            }
        })
        // Modified timeline in startContentAnimation()
        .to(".bg-color-hero", {
            backgroundSize: "100%",
            duration: 1.5,
            ease: "power2.out",
            onComplete: () => {
                gsap.to(".reveal", {
                    duration: 1,
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    ease: "power2.out"
                }, "-=0.5")
            }
        })
        // First make section-content-wrapper visible and animate in
        .to(".section-content-wrapper", {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out"
        })
        // Then fade out content-wrapper
        .to(".content-wrapper", {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                document.querySelector(".content-wrapper").style.display = "none";
                document.documentElement.classList.add("allow-scroll");
                document.body.classList.add("allow-scroll");
                // Change from gsap.from() to gsap.to()
                gsap.to(".nav-anime-0p", {
                    opacity: 1,
                    display: "block",
                    duration: 1,
                    delay: 1,
                    ease: "power2.out"
                });
            }
        });
}