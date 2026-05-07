  
const toggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
 //home page 
 const text = "Building intelligent solutions and automating the future, one line of code at a time.";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.querySelector(".typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 40);
    }
}


//about me section
document.querySelector(".typing").innerHTML = "";
typeEffect();


const cards = document.querySelectorAll(".main-card, .small-card, .about-right");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (top < screenHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

/* Initial state */
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s ease";
});


document.querySelectorAll(".main-card, .small-card, .about-right")
.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transition = "0.3s";
    });
});

//education section 
const eduCards = document.querySelectorAll(".edu-card");

window.addEventListener("scroll", () => {
    eduCards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

/* Initial */
eduCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";
});




//educationn section 
const expCards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    expCards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

/* Initial */
expCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.5s";
});


// project section

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});




//skills sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});


//contact page

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_6fwcd3m", "template_wo2yrg7", this)
    .then(function() {
        alert("Message Sent Successfully ✅");
    }, function(error) {
        alert("Failed to send ❌");
    });
});