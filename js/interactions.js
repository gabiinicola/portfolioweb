/* ==========================================================
   GABIEDICION PORTFOLIO
   Version: 1.0
   File: interactions.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
        SELECT ALL INTERACTIVE ELEMENTS
    ====================================================== */

    const interactiveElements = document.querySelectorAll(".interactive");

    /* ======================================================
        GLOW FOLLOW
    ====================================================== */

    interactiveElements.forEach(element => {

        element.addEventListener("mousemove", (event) => {

            const rect = element.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            element.style.setProperty("--mouse-x", `${x}px`);
            element.style.setProperty("--mouse-y", `${y}px`);

        });

        element.addEventListener("mouseleave", () => {

            element.style.setProperty("--mouse-x", "50%");
            element.style.setProperty("--mouse-y", "50%");

        });

    });

    /* ======================================================
        BUTTON PRESS EFFECT
    ====================================================== */

    interactiveElements.forEach(element => {

        element.addEventListener("mousedown", () => {

            element.style.transform = "translateY(-2px) scale(.98)";

        });

        element.addEventListener("mouseup", () => {

            element.style.transform = "";

        });

        element.addEventListener("mouseleave", () => {

            element.style.transform = "";

        });

    });

});
