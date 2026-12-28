/* ==========================================================
   GABIEDICION PORTFOLIO
   Version: 1.1
   File: interactions.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
        GLOBAL GLOW MOUSEMOVE
    ====================================================== */

    const globalGlow = document.querySelector(".global-glow");

    if (globalGlow) {
        window.addEventListener("mousemove", (event) => {
            globalGlow.style.left = `${event.clientX}px`;
            globalGlow.style.top = `${event.clientY}px`;
            globalGlow.style.opacity = "1";
        });

        window.addEventListener("mouseleave", () => {
            globalGlow.style.opacity = "0";
        });
    }

    /* ======================================================
        HERO TOOLS — GROUP PROXIMITY 3D TILT
        The three icons react together before the cursor reaches them.
    ====================================================== */

    const toolsArea = document.querySelector(".hero__tools");
    const tools = toolsArea?.querySelectorAll(".hero__tool");

    if (toolsArea && tools?.length && window.matchMedia("(pointer: fine)").matches) {
        const resetTools = () => {
            tools.forEach((tool) => {
                tool.style.setProperty("--tilt-x", "0deg");
                tool.style.setProperty("--tilt-y", "0deg");
                tool.style.setProperty("--hover-scale", "1");
                tool.classList.remove("is-near");
            });
        };

        window.addEventListener("pointermove", (event) => {
            const rect = toolsArea.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const dx = event.clientX - centerX;
            const dy = event.clientY - centerY;
            const distance = Math.hypot(dx, dy);
            const radius = 520;

            if (distance < radius) {
                const influence = 1 - distance / radius;
                const horizontal = Math.max(-1, Math.min(1, dx / 360));
                const vertical = Math.max(-1, Math.min(1, dy / 260));

                tools.forEach((tool, index) => {
                    const stagger = (index - 1) * 1.5;
                    tool.style.setProperty("--tilt-x", `${horizontal * 19 * influence + stagger}deg`);
                    tool.style.setProperty("--tilt-y", `${-vertical * 15 * influence}deg`);
                    tool.style.setProperty("--hover-scale", `${1 + .16 * influence}`);
                    tool.classList.add("is-near");
                });
            } else {
                resetTools();
            }
        });

        window.addEventListener("blur", resetTools);
    }

    /* ======================================================
        BUTTON PRESS EFFECT
    ====================================================== */

    const interactiveElements = document.querySelectorAll(".interactive");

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
/* HORIZONTAL PROCESS NAVIGATION */
(() => {
  const rail = document.getElementById("process-rail");
  if (!rail) return;
  const slides = Array.from(rail.querySelectorAll(".process__slide"));
  const prev = document.getElementById("process-prev");
  const next = document.getElementById("process-next");
  const update = () => {
    const index = Math.round(rail.scrollLeft / (slides[0]?.getBoundingClientRect().width + 20 || 1));
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= slides.length - 1;
  };
  const go = direction => {
    const width = slides[0]?.getBoundingClientRect().width || rail.clientWidth;
    rail.scrollBy({ left: direction * (width + 20), behavior: "smooth" });
  };
  prev?.addEventListener("click", () => go(-1));
  next?.addEventListener("click", () => go(1));
  rail.addEventListener("scroll", update, { passive: true });
  rail.addEventListener("wheel", event => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX) && rail.scrollWidth > rail.clientWidth) {
      event.preventDefault();
      rail.scrollBy({ left: event.deltaY, behavior: "auto" });
    }
  }, { passive: false });
  update();
})();


/* PLAY EACH CHAT ONLY WHEN ITS SLIDE ENTERS VIEW — ONCE */
(() => {
  const rail = document.getElementById("process-rail");
  if (!rail) return;
  const slides = rail.querySelectorAll(".process__slide");
  if (!("IntersectionObserver" in window)) {
    slides[0]?.classList.add("is-chat-playing");
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
        entry.target.classList.add("is-chat-playing");
        observer.unobserve(entry.target);
      }
    });
  }, { root: rail, threshold: [0.6] });
  slides.forEach((slide) => observer.observe(slide));
})();
