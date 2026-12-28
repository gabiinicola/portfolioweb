/* CURSOR LIGHT — initialized immediately, independent of DOMContentLoaded */
(() => {
  const init = () => {
    const glow = document.querySelector(".global-glow");
    if (!glow) return;
    const pointer = window.matchMedia("(pointer: fine)");
    if (!pointer.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.addEventListener("pointermove", (event) => {
      glow.style.setProperty("--cursor-x", event.clientX + "px");
      glow.style.setProperty("--cursor-y", event.clientY + "px");
      glow.classList.add("is-active");
    }, {passive:true});
    document.addEventListener("pointerleave", () => glow.classList.remove("is-active"));
    window.addEventListener("blur", () => glow.classList.remove("is-active"));
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();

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
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (globalGlow && finePointer) {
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


/* CHAT STORY LOOP: animations begin only when the process section enters the viewport. */
(() => {
  const section = document.getElementById("process");
  const rail = document.getElementById("process-rail");
  if (!section || !rail) return;
  const slides = Array.from(rail.querySelectorAll(".process__slide"));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sectionIsVisible = false;
  let slideObserver = null;

  slides.forEach((slide) => {
    let timer;
    let hasStarted = false;
    const visual = slide.querySelector(".process__visual");
    const animatedItems = Array.from(slide.querySelectorAll(
      ".chat-bubble, .chat-attachment, .chat-transfer, .chat-file-final, .chat-file-preview, .chat-timeline"
    ));

    const play = () => {
      if (!sectionIsVisible) return;
      if (reduced) {
        slide.classList.add("is-chat-playing");
        hasStarted = true;
        return;
      }
      window.clearTimeout(timer);
      slide.classList.remove("is-chat-fading", "is-chat-playing");
      animatedItems.forEach((item) => {
        item.style.animation = "none";
        item.style.opacity = "0";
        item.style.transform = "translateY(9px) scale(.98)";
      });
      void slide.offsetWidth;
      animatedItems.forEach((item) => {
        item.style.removeProperty("animation");
        item.style.removeProperty("opacity");
        item.style.removeProperty("transform");
      });
      void slide.offsetWidth;
      slide.classList.add("is-chat-playing");
      hasStarted = true;
      const lastDelay = Number(slide.dataset.loopEnd || 7.25);
      timer = window.setTimeout(() => {
        if (!sectionIsVisible) return;
        slide.classList.add("is-chat-fading");
        timer = window.setTimeout(play, 900);
      }, (lastDelay + 4) * 1000);
    };

    if (visual) {
      visual.addEventListener("pointerenter", () => {
        if (hasStarted && sectionIsVisible) play();
      });
      visual.addEventListener("focusin", () => {
        if (hasStarted && sectionIsVisible) play();
      });
      visual.setAttribute("tabindex", "0");
    }

    slide._startChatLoop = () => {
      if (sectionIsVisible && !hasStarted) play();
    };
  });

  const observeVisibleSlides = () => {
    if (slideObserver) slideObserver.disconnect();
    slideObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          entry.target._startChatLoop?.();
        }
      });
    }, { root: rail, threshold: [0.6] });
    slides.forEach((slide) => slideObserver.observe(slide));
  };

  if (!("IntersectionObserver" in window)) {
    sectionIsVisible = true;
    slides[0]?._startChatLoop?.();
    return;
  }

  const sectionObserver = new IntersectionObserver(([entry]) => {
    sectionIsVisible = entry.isIntersecting && entry.intersectionRatio >= 0.18;
    if (sectionIsVisible) {
      observeVisibleSlides();
    } else if (slideObserver) {
      slideObserver.disconnect();
    }
  }, { threshold: [0, 0.18] });
  sectionObserver.observe(section);
})();


/* Navbar hides while scrolling down and reappears while scrolling up. */
(() => {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  let previousY = window.scrollY;
  let ticking = false;
  const topThreshold = 36;
  const movementThreshold = 1;

  const updateNavbar = () => {
    const currentY = window.scrollY;
    const delta = currentY - previousY;

    if (currentY <= topThreshold) {
      navbar.classList.remove("navbar--hidden", "navbar--scrolled");
    } else {
      navbar.classList.add("navbar--scrolled");
      if (delta > movementThreshold) {
        navbar.classList.add("navbar--hidden");
      } else if (delta < -movementThreshold) {
        navbar.classList.remove("navbar--hidden");
      }
    }
    previousY = currentY;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });
})();
