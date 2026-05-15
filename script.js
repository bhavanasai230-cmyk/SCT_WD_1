// ================= NAVBAR COLOR CHANGE =================

const navbar = document.getElementById("navbar");

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 100;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");
        }

    });

    // Remove old classes

    navbar.classList.remove(
        "home-color",
        "about-color",
        "services-color",
        "projects-color",
        "contact-color"
    );

    // Add current section color

    if(current === "home"){

        navbar.classList.add("home-color");
    }

    else if(current === "about"){

        navbar.classList.add("about-color");
    }

    else if(current === "services"){

        navbar.classList.add("services-color");
    }

    else if(current === "projects"){

        navbar.classList.add("projects-color");
    }

    else if(current === "contact"){

        navbar.classList.add("contact-color");
    }

});


// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});