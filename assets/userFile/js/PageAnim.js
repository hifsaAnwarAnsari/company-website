// that animation appply all pages
function Page_Anime() {
    gsap.registerPlugin(CustomEase);
    CustomEase.create("hop", "0.9, 0, 0.1, 1");

    const t1 = gsap.timeline({
        defaults: { ease: "hop" },
    });

    t1.to(".page-divider-layer", {
        scaleY: "100%",
        duration: 1,
        onComplete: () => {
            gsap.to(".page-divider-layer", {
                opacity: 0,
                duration: 0.4,
                delay: 0.3,
            });
        },
    })
        .to(".page-block-layer:first-child", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1,
        }, "-=0.5")
        .to(".page-block-layer:last-child", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1,
        }, "-=0.8")
        .to(".pageload-layer", {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {


                gsap.set(".pageload-layer", { display: "none" });
                gsap.set(".loadPage", { display: "none" });


                gsap.to(".section-content-wrapper", {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power2.out",
                    onComplete: function () {
                        document.documentElement.classList.add("allow-scroll");
                        document.body.classList.add("allow-scroll");
                        gsap.to(".hero-text-reveal", {
                            duration: 1,
                            opacity: 1,
                            stagger: 0.1,
                            ease: "power2.out"
                        }, "-=0.5");
                      gsap.to(".nav-anime-0p", {
            opacity: 1,
            display: "block",
            duration: 1,
            delay: 1, 
            ease: "power2.out"
        });
                  // 🔧 Explicitly hide ServiceDiv, .left, contactdiv first
    gsap.set(".ServiceDiv, .left, .contactdiv", {
        opacity: 0,
        scale: 1.2,
        display: "none"
    });

    // ✅ Then animate FROM hidden to visible
    gsap.to(".ServiceDiv, .left, .contactdiv", {
        duration: 1,
        opacity:1,
        display: "block",
        scale: 1,
        stagger: 0.2,
        ease: "power4.out"
    });
     gsap.to(".right",{
   duration: 1,
     opacity:1,
        display: "block",
        scale: 1,
        stagger: 0.2,
        ease: "power4.out"
     })

                    },
                })


            },
        });
}

// Start animation when page loads
window.addEventListener('load', Page_Anime);


