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


// Inicializar Lenis
window.addEventListener("wheel", (e) => {
    // Evitamos el comportamiento por defecto
    e.preventDefault();

    // Multiplicamos el movimiento de la rueda por un número menor a 1 (ej: 0.3 o 0.4)
    // Cuanto más bajo sea el número, más lento se moverá.
    const velocidadLenta = e.deltaY * 0.35; 

    // Movemos la ventana de forma instantánea pero con el paso reducido
    window.scrollBy({
        top: velocidadLenta,
        behavior: 'auto' // 'auto' hace que sea instantáneo al movimiento de tu mano
    });
}, { passive: false });// Controla cu         // <--- Cuánto más bajo (ej. 0.04), más lento y pesado se siente el scroll


// Bucle de animación necesario para que funcione
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);



   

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
