
/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(
    ".artifact-card, .curator-card, .timeline-item, .stat-card, .section-header"
);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (elementTop < windowHeight - 100) {

            element.classList.add("reveal");
            element.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


/* =====================================
   COUNTER ANIMATION
===================================== */

const counters =
    document.querySelectorAll(".counter");

let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

    const statsSection =
        document.querySelector(".stats-section");

    const statsTop =
        statsSection.getBoundingClientRect().top;

    if (statsTop < window.innerHeight - 150) {

        counterStarted = true;

        counters.forEach((counter) => {

            const target =
                Number(counter.innerText);

            let current = 0;

            const increment =
                target / 80;

            const updateCounter = () => {

                if (current < target) {

                    current += increment;

                    counter.innerText =
                        Math.ceil(current);

                    requestAnimationFrame(
                        updateCounter
                    );

                } else {

                    counter.innerText =
                        target;

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener(
    "scroll",
    startCounter
);


/* =====================================
   NAVBAR SCROLL EFFECT
===================================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {

            navbar.style.background =
                "rgba(8,11,20,0.85)";

            navbar.style.backdropFilter =
                "blur(25px)";

            navbar.style.boxShadow =
                "0 5px 25px rgba(0,0,0,.3)";

        } else {

            navbar.style.background =
                "rgba(8,11,20,.4)";

            navbar.style.boxShadow =
                "none";

        }

    }
);


/* =====================================
   ACTIVE MENU HIGHLIGHT
===================================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-links a");

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach((section) => {

            const sectionTop =
                section.offsetTop - 150;

            if (
                pageYOffset >= sectionTop
            ) {

                current =
                    section.getAttribute("id");

            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add("active");

            }

        });

    }
);


/* =====================================
   PARALLAX EFFECT
===================================== */

window.addEventListener(
    "scroll",
    () => {

        const scrollY =
            window.scrollY;

        document.body.style.backgroundPosition =
            `center ${scrollY * 0.2}px`;

    }
);


/* =====================================
   FLOATING ARTIFACT CARDS
===================================== */

const cards =
    document.querySelectorAll(".artifact-card");

cards.forEach((card, index) => {

    card.style.animation =
        `floating 4s ease-in-out infinite`;

    card.style.animationDelay =
        `${index * 0.3}s`;

});


/* =====================================
   CARD TILT EFFECT
===================================== */

cards.forEach((card) => {

    card.addEventListener(
        "mousemove",
        (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                ((y - centerY) / 20) * -1;

            const rotateY =
                (x - centerX) / 20;

            card.style.transform =
                `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-10px)
                `;
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                `
                perspective(1000px)
                rotateX(0deg)
                rotateY(0deg)
                translateY(0px)
                `;
        }
    );

});


/* =====================================
   SMOOTH SCROLL
===================================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            target.scrollIntoView({

                behavior:"smooth"

            });

        }
    );

});


/* =====================================
   CURSOR GLOW
===================================== */

const glow =
document.createElement("div");

glow.classList.add("cursor-glow");

document.body.appendChild(glow);

document.addEventListener(
    "mousemove",
    (e)=>{

        glow.style.left =
            e.clientX + "px";

        glow.style.top =
            e.clientY + "px";

    }
);