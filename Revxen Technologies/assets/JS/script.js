/* ===================================
   REVXEN TECHNOLOGIES
   SCRIPT.JS
=================================== */

/* ==============================
   EMAILJS INITIALIZATION
============================== */

if (typeof emailjs !== "undefined") {

    emailjs.init({
        publicKey: "aC5ZFv9MeK0IJF29C",
    });

}

/* ==============================
   NAVBAR SCROLL EFFECT
============================== */

const navbar = document.querySelector(".navbar");

if (navbar) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            navbar.style.background = "rgba(5,8,22,.95)";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

        } else {

            navbar.style.background = "rgba(5,8,22,.85)";
            navbar.style.boxShadow = "none";

        }

    });

}

/* ==============================
   FLOATING HERO CARD
============================== */

const heroCard = document.querySelector(".hero-card");

if (heroCard) {

    let angle = 0;

    function floatHero() {

        angle += 0.02;

        heroCard.style.transform =
            `translateY(${Math.sin(angle) * 10}px)`;

        requestAnimationFrame(floatHero);

    }

    floatHero();

}

/* ==============================
   PAGE LOADER
============================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

        }, 1500);

    }

});

/* ==============================
   FADE-IN ANIMATION
============================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll("section").forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all .8s ease";

    observer.observe(section);

});
/* ==============================
   PARTICLE BACKGROUND
============================== */

const canvas = document.getElementById("particles");

if (canvas) {

    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();

    let particles = [];

    function createParticles() {

        particles = [];

        for (let i = 0; i < 80; i++) {

            particles.push({

                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                size: 2 + Math.random() * 2

            });

        }

    }

    createParticles();

    function animateParticles() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {

            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = "#46B2FF";
            ctx.fill();

        });

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 130) {

                    ctx.beginPath();

                    ctx.moveTo(particles[i].x, particles[i].y);

                    ctx.lineTo(particles[j].x, particles[j].y);

                    ctx.strokeStyle = `rgba(70,178,255,${1 - distance / 130})`;

                    ctx.lineWidth = 1;

                    ctx.stroke();

                }

            }

        }

        requestAnimationFrame(animateParticles);

    }

    animateParticles();

    window.addEventListener("resize", () => {

        resizeCanvas();

        createParticles();

    });

}

/* ==============================
   CURSOR GLOW
============================== */

const glow = document.querySelector(".cursor-glow");

if (glow) {

    document.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    });

}

/* ==============================
   MOBILE MENU
============================== */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });

}

/* ==============================
   CARD HOVER EFFECT
============================== */

const cards = document.querySelectorAll(

".service-card, .portfolio-card, .why-card, .team-card, .testimonial-card"

);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

/* ==============================
   PROCESS STEP GLOW
============================== */

const circles = document.querySelectorAll(".circle");

circles.forEach(circle => {

    circle.addEventListener("mouseenter", () => {

        circle.style.boxShadow = "0 0 25px #46B2FF";

    });

    circle.addEventListener("mouseleave", () => {

        circle.style.boxShadow = "none";

    });

});

/* ==============================
   FOOTER FADE
============================== */

const footer = document.querySelector(".footer");

if (footer) {

    footer.style.opacity = "0";

    const footerObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                footer.style.transition = "opacity 1s ease";

                footer.style.opacity = "1";

            }

        });

    });

    footerObserver.observe(footer);

}
/* ==============================
   TYPING EFFECT
============================== */

const typing = document.getElementById("typing");

if (typing) {

    const words = [
        "AI Solutions",
        "Business Websites",
        "Web Applications",
        "Digital Innovation"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeWriter() {

        const current = words[wordIndex];

        if (!deleting) {

            typing.textContent = current.substring(0, charIndex);
            charIndex++;

            if (charIndex > current.length) {

                deleting = true;

                setTimeout(typeWriter, 1200);

                return;

            }

        } else {

            typing.textContent = current.substring(0, charIndex);
            charIndex--;

            if (charIndex < 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(typeWriter, deleting ? 60 : 120);

    }

    typeWriter();

}

/* ==============================
   ACTIVE NAVIGATION
============================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ==============================
   STATS COUNTER
============================== */

const counters = document.querySelectorAll(".counter");

if (counters.length > 0) {

    const counterObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = parseInt(counter.dataset.target);

            let count = 0;

            const speed = target / 80;

            function updateCounter() {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target;

                }

            }

            updateCounter();

            counterObserver.unobserve(counter);

        });

    });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

}

/* ==============================
   SCROLL PROGRESS BAR
============================== */

const progressBar = document.getElementById("progress-bar");

if (progressBar) {

    window.addEventListener("scroll", () => {

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            (window.scrollY / totalHeight) * 100;

        progressBar.style.width = progress + "%";

    });

}

/* ==============================
   BACK TO TOP
============================== */

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}
/* ==============================
   CONTACT FORM - EMAILJS
============================== */

const form = document.querySelector(".contact-form");

if (form && typeof emailjs !== "undefined") {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const submitBtn = form.querySelector("button");

        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = "Sending...";

        emailjs.sendForm(

            "service_ho2s4gb",
            "template_m15a79w",
            this

        
        )
        

        .then(() => {

            // Send auto reply
    emailjs.send(
        "service_ho2s4gb",
        "template_a1behg2",
        templateParams

            alert("✅ Message sent successfully!");

            form.reset();
        

        })

        

        .catch((error) => {

            console.error(error);

            alert("❌ Failed to send message.");

        })

        .finally(() => {

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

        });

    });

}

/* ==============================
   FAQ ACCORDION
============================== */

const faqCards = document.querySelectorAll(".faq-card");

faqCards.forEach(card => {

    const answer = card.querySelector("p");

    if (!answer) return;

    answer.style.display = "none";

    const question = card.querySelector("h3");

    if (!question) return;

    question.style.cursor = "pointer";

    question.addEventListener("click", () => {

        const opened = answer.style.display === "block";

        document.querySelectorAll(".faq-card p").forEach(p => {

            p.style.display = "none";

        });

        if (!opened) {

            answer.style.display = "block";

        }

    });

});

/* ==============================
   CLOSE MOBILE MENU AFTER CLICK
============================== */

const mobileLinks = document.querySelectorAll(".nav-links a");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navMenu) {

            navMenu.classList.remove("active");

        }

    });

});

/* ==============================
   SMOOTH SCROLL
============================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

       

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/* ==============================
   CONSOLE MESSAGE
============================== */

console.log("%cREVXEN TECHNOLOGIES",
"color:#46B2FF;font-size:24px;font-weight:bold;");

console.log("%cWebsite Loaded Successfully 🚀",
"color:#ffffff;font-size:14px;");