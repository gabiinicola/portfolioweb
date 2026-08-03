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
  duration: 1.2,     // Duración de la animación
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de aceleración
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothWheel: true,
  wheelMultiplier: 0.5, // <--- AQUÍ CONTROLAS LA VELOCIDAD DE LA RUEDA (bájamelo a 0.5 para que vaya muy lento)
  lerp: 0.08,          // <--- Cuánto más bajo (ej. 0.04), más lento y pesado se siente el scroll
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
