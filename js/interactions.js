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
        CUSTOM SLOW SCROLL (Cero delay, más lento)
    ====================================================== */

    window.addEventListener("wheel", (e) => {
        // Evitamos el comportamiento por defecto de la rueda
        e.preventDefault();

        // Multiplicamos el movimiento por 0.35 (puedes subirlo a 0.45 o bajarlo a 0.25)
        const velocidadLenta = e.deltaY * 0.75; 

        // Movemos la ventana de forma instantánea al movimiento pero con paso reducido
        window.scrollBy({
            top: velocidadLenta,
            behavior: 'auto' 
        });
    }, { passive: false });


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
