/* ==========================================================
   GABIEDICION PORTFOLIO
   Version: 0.1
   File: navbar.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector(".navbar");

    const links = document.querySelectorAll(".navbar__link");

    const sections = document.querySelectorAll("main section");



    /* ======================================================
       NAVBAR AL HACER SCROLL
    ====================================================== */

    function handleNavbarScroll() {

        if (window.scrollY > 40) {

            navbar.classList.add("navbar--scrolled");

        } else {

            navbar.classList.remove("navbar--scrolled");

        }

    }



    /* ======================================================
       LINK ACTIVO
    ====================================================== */

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 140;

            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection = section.getAttribute("id");

            }

        });

        links.forEach(link => {

            link.classList.remove("navbar__link--active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {

                link.classList.add("navbar__link--active");

            }

        });

    }



    /* ======================================================
       EVENTOS
    ====================================================== */

    window.addEventListener("scroll", () => {

        handleNavbarScroll();

        updateActiveLink();

    });



    /* ======================================================
       INIT
    ====================================================== */

    handleNavbarScroll();

    updateActiveLink();
    

}
);

