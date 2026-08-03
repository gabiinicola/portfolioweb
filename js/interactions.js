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
const lenis = new Lenis({
  duration: 1.2,       // Tiempo que tarda en llegar al destino (puedes subirlo a 1.5 o 2 para que sea más lento)
  easing: (t) => 1 - Math.pow(1 - t, 3), // Una curva suave de frenado
  direction: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 0.7, // Controla cu         // <--- Cuánto más bajo (ej. 0.04), más lento y pesado se siente el scroll
});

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
