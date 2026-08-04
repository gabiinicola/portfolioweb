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

   /* ==========================================================
   GABIEDICION PORTFOLIO - GLOBAL GLOW MOUSEMOVE
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const globalGlow = document.querySelector(".global-glow");

    if (globalGlow) {
        window.addEventListener("mousemove", (event) => {
            const x = event.clientX;
            const y = event.clientY;

            // Movemos el brillo global a la posición exacta del mouse
            globalGlow.style.left = `${x}px`;
            globalGlow.style.top = `${y}px`;
            
            // Hacemos visible el brillo al mover el mouse
            globalGlow.style.opacity = "1";
        });

        // Si el mouse sale de la ventana, desvanece el brillo
        window.addEventListener("mouseleave", () => {
            globalGlow.style.opacity = "0";
        });
    }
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
