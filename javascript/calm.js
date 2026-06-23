/* ======================================
   MOBILE MENU
====================================== */

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");
if (hamburger) {
    hamburger.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
}

mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

/* ======================================
   COUNTER ANIMATION
====================================== */

const counters = document.querySelectorAll(".counter");
const startCounter = () => {
    counters.forEach(counter => {
        const target = Number(counter.dataset.target);
        const updateCounter = () => {
            const current = Number(counter.innerText);
            const increment = target / 100;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
                if (target === 95) {
                    counter.innerText = target + "%";
                }
                if (target === 500) {
                    counter.innerText = target + "+";
                }
            }
        };
        updateCounter();
    });
};

let counterStarted = false;
window.addEventListener("scroll", () => {
    const statsSection = document.querySelector(".stats");
    if (!statsSection) return;
    const sectionTop = statsSection.offsetTop - 500;
    if (window.scrollY > sectionTop && !counterStarted) {
        startCounter();
        counterStarted = true;
    }
});

/* ======================================
   TESTIMONIAL SLIDER
====================================== */

const testimonials = document.querySelectorAll(".testimonial");
let testimonialIndex = 0;
function showTestimonial() {
    testimonials.forEach(item => {
        item.classList.remove("active");
    });

    testimonials[testimonialIndex].classList.add("active");
    testimonialIndex++;
    if (testimonialIndex >= testimonials.length) {
        testimonialIndex = 0;
    }
}
if (testimonials.length > 0) {
    setInterval(showTestimonial, 5000);
}

/* ======================================
   FAQ ACCORDION
====================================== */

const faqButtons = document.querySelectorAll(".faq-btn");
faqButtons.forEach(button => {
    button.addEventListener("click", () => {
        const content = button.nextElementSibling;
        const isOpen = content.style.display === "block";
        document.querySelectorAll(".faq-content").forEach(item => {
            item.style.display = "none";
        });
        if (!isOpen) {
            content.style.display = "block";
        }
    });
});

/* ======================================
   SCROLL REVEAL
====================================== */

const revealElements = document.querySelectorAll(".reveal");
function revealOnScroll() {
    const windowHeight = window.innerHeight;
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 120;
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ======================================
   ACTIVE NAVIGATION
====================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active-link");
        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active-link");
        }
    });
});


/* ======================================
   FLOATING BUTTON VISIBILITY
====================================== */

const floatingButton = document.querySelector(".floating-book");
window.addEventListener("scroll", () => {
    if (!floatingButton) return;
    if (window.scrollY > 300) {
        floatingButton.style.opacity = "1";
        floatingButton.style.visibility = "visible";
    } else {
        floatingButton.style.opacity = "0";
        floatingButton.style.visibility = "hidden";
    }
});


/* ======================================
   HERO CARD FLOAT EFFECT
====================================== */

const heroCard = document.querySelector(".hero-card");
if (heroCard) {
    window.addEventListener("mousemove", (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;
        heroCard.style.transform =
            `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    window.addEventListener("mouseleave", () => {
        heroCard.style.transform =
            "rotateY(0deg) rotateX(0deg)";
    });
}

/* ======================================
   CONTACT FORM DEMO
====================================== */

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert(
            "Thank you for reaching out to Calm-Mind Therapy Network. We will contact you shortly."
        );
        contactForm.reset();
    });
}

/* ======================================
   FLOATING SHAPES PARALLAX
====================================== */

const shapeOne = document.querySelector(".shape-one");
const shapeTwo = document.querySelector(".shape-two");
const shapeThree = document.querySelector(".shape-three");

window.addEventListener("scroll", () => {
    const scroll = window.pageYOffset;
    if (shapeOne) {
        shapeOne.style.transform =
            `translateY(${scroll * 0.08}px)`;
    }
    if (shapeTwo) {
        shapeTwo.style.transform =
            `translateY(${scroll * -0.06}px)`;
    }

    if (shapeThree) {
        shapeThree.style.transform =
            `translateY(${scroll * 0.04}px)`;
    }
});

/* ======================================
   PAGE LOADED
====================================== */

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    console.log(
        "Calm-Mind Therapy Network loaded successfully."
    );
});

//progress Bar
window.onscroll=()=>{
let win=
document.documentElement.scrollTop;
let height=
document.documentElement.scrollHeight-
document.documentElement.clientHeight;
progress.style.width=
(win/height)*100+'%';
};

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    themeBtn.textContent =
    document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";

});

/* Booking Modal */

document.addEventListener("DOMContentLoaded", () => {

    const bookBtn = document.getElementById("bookBtn");
    const bookingModal = document.getElementById("bookingModal");
    const closeModal = document.querySelector(".close-modal");
    const bookingForm = document.getElementById("bookingForm");

    console.log(bookBtn);
    console.log(bookingModal);
    console.log(closeModal);
    console.log(bookingForm);

    if(bookBtn){

        bookBtn.addEventListener("click", () => {

            bookingModal.style.display = "flex";

        });

    }

    if(closeModal){

        closeModal.addEventListener("click", () => {

            bookingModal.style.display = "none";

        });

    }

    window.addEventListener("click", (e) => {

        if(e.target === bookingModal){

            bookingModal.style.display = "none";

        }

    });

    if(bookingForm){

        bookingForm.addEventListener("submit",(e)=>{

            e.preventDefault();

            alert(
                "Thank you. Your booking request has been received."
            );

            bookingModal.style.display = "none";

        });

    }

});

bookBtn.addEventListener("click", () => {

    bookingModal.style.display = "flex";

    document.body.style.overflow = "hidden";

});

closeModal.addEventListener("click", () => {

    bookingModal.style.display = "none";

    document.body.style.overflow = "auto";

});

window.addEventListener("click", (e) => {

    if(e.target === bookingModal){

        bookingModal.style.display = "none";

        document.body.style.overflow = "auto";

    }

});