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
        HERO TOOL 3D PROXIMITY TILT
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

        toolsArea.addEventListener("pointermove", (event) => {
            tools.forEach((tool) => {
                const rect = tool.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const dx = event.clientX - centerX;
                const dy = event.clientY - centerY;
                const distance = Math.hypot(dx, dy);
                const radius = 190;

                if (distance < radius) {
                    const influence = 1 - distance / radius;
                    const localX = Math.max(-1, Math.min(1, dx / (rect.width / 2)));
                    const localY = Math.max(-1, Math.min(1, dy / (rect.height / 2)));

                    tool.style.setProperty("--tilt-x", `${localX * 17 * influence}deg`);
                    tool.style.setProperty("--tilt-y", `${-localY * 13 * influence}deg`);
                    tool.style.setProperty("--hover-scale", `${1 + .12 * influence}`);
                    tool.classList.add("is-near");
                } else {
                    tool.style.setProperty("--tilt-x", "0deg");
                    tool.style.setProperty("--tilt-y", "0deg");
                    tool.style.setProperty("--hover-scale", "1");
                    tool.classList.remove("is-near");
                }
            });
        });

        toolsArea.addEventListener("pointerleave", resetTools);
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