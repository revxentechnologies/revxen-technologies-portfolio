// ===================================
// NOXAVE
// SCRIPT.JS
// ===================================

// ===============================
// Navbar Background on Scroll
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 40){

        navbar.style.background = "rgba(9,11,24,.98)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    }else{

        navbar.style.background = "rgba(9,11,24,.92)";
        navbar.style.boxShadow = "none";

    }

});

// ===============================
// Fade In Sections
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.15
});

sections.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(60px)";
    section.style.transition="all .8s ease";

    observer.observe(section);

});

// ===============================
// Hero Floating Animation
// ===============================

const heroImage = document.querySelector(".hero-image");

if(heroImage){

let angle = 0;

function floating(){

    angle += 0.02;

    heroImage.style.transform =
    `translateY(${Math.sin(angle)*10}px)`;

    requestAnimationFrame(floating);

}

floating();

}

// ===============================
// Pricing Card Highlight
// ===============================

const pricingCards = document.querySelectorAll(".pricing-card");

pricingCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.02)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});

// ===============================
// Dashboard Counter Animation
// ===============================

const stats = document.querySelectorAll(".dashboard-card h1");

stats.forEach(stat=>{

const text = stat.innerText;

if(text.includes("$")) return;
if(text.includes("%")) return;

const target = parseInt(text.replace(/,/g,""));

if(isNaN(target)) return;

let count = 0;

const increment = Math.ceil(target/80);

function update(){

if(count<target){

count+=increment;

if(count>target) count=target;

stat.innerText=count.toLocaleString();

requestAnimationFrame(update);

}

}

update();

});

// ===============================
// Contact Form Demo
// ===============================

const contactForm=document.querySelector(".contact-form");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been received.");

contactForm.reset();

});

}

// ===============================
// Login Button Demo
// ===============================

const loginBtn=document.querySelector(".auth .btn");

if(loginBtn){

loginBtn.addEventListener("click",(e)=>{

e.preventDefault();

alert("Demo Login Successful!");

});

}

// ===============================
// Smooth Button Effect
// ===============================

const buttons=document.querySelectorAll(".btn,.btn-outline");

buttons.forEach(button=>{

button.addEventListener("mouseenter",()=>{

button.style.transition=".3s";

});

});

// ===============================
// Page Fade In
// ===============================

window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition="opacity 1s";

document.body.style.opacity="1";

},150);

});