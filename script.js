// ================================
// MOBILE MENU
// ================================

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {

    nav.classList.toggle("active");

});


// Close mobile menu after clicking

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


// ================================
// CONTACT FORM
// ================================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();

    const status =
        document.getElementById("status");


    if (name.length < 2) {

        status.textContent =
            "Please enter your name.";

        return;

    }


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        status.textContent =
            "Please enter a valid email.";

        return;

    }


    if (message.length < 10) {

        status.textContent =
            "Please write a longer message.";

        return;

    }


    status.textContent =
        "Opening your email client...";


    const subject =
        encodeURIComponent(
            "Portfolio Contact - " + name
        );


    const body =
        encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" +
            message
        );


    window.location.href =
        "mailto:shravyareddygavva@gmail.com" +
        "?subject=" +
        subject +
        "&body=" +
        body;

});


// ================================
// SCROLL REVEAL
// ================================

const revealElements =
    document.querySelectorAll(
        ".section, .project-card, .skill-card, .timeline-item"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});