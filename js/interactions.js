/* Cursor-following halo: one pointer listener, one source of position. */
(() => {
  const initHalo = () => {
    const halo = document.querySelector(".global-glow");
    if (!halo || !window.matchMedia("(pointer: fine)").matches) return;
    const cursor = document.createElement("span");
    cursor.className = "custom-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.append(cursor);
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    const move = event => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        halo.style.setProperty("--cursor-x", x + "px");
        halo.style.setProperty("--cursor-y", y + "px");
        cursor.style.setProperty("--cursor-x", x + "px");
        cursor.style.setProperty("--cursor-y", y + "px");
        halo.classList.add("is-active");
        cursor.classList.add("is-active");
        raf = 0;
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => {
      halo.classList.remove("is-active");
      cursor.classList.remove("is-active");
    });
    window.addEventListener("blur", () => {
      halo.classList.remove("is-active");
      cursor.classList.remove("is-active");
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHalo, { once: true });
  } else {
    initHalo();
  }
})();

/* HERO TOOLS — group proximity tilt. */
document.addEventListener("DOMContentLoaded", () => {
  const toolsArea = document.querySelector(".hero__tools");
  const tools = toolsArea?.querySelectorAll(".hero__tool");
  if (toolsArea && tools?.length && window.matchMedia("(pointer: fine)").matches) {
    const resetTools = () => tools.forEach(tool => {
      tool.style.setProperty("--tilt-x", "0deg");
      tool.style.setProperty("--tilt-y", "0deg");
      tool.style.setProperty("--hover-scale", "1");
      tool.classList.remove("is-near");
    });
    window.addEventListener("pointermove", event => {
      const rect = toolsArea.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);
      const radius = 520;
      if (distance < radius) {
        const influence = 1 - distance / radius;
        const horizontal = Math.max(-1, Math.min(1, dx / 360));
        const vertical = Math.max(-1, Math.min(1, dy / 260));
        tools.forEach((tool, index) => {
          tool.style.setProperty("--tilt-x", (horizontal * 19 * influence + (index - 1) * 1.5) + "deg");
          tool.style.setProperty("--tilt-y", (-vertical * 15 * influence) + "deg");
          tool.style.setProperty("--hover-scale", String(1 + .16 * influence));
          tool.classList.add("is-near");
        });
      } else resetTools();
    }, { passive: true });
    window.addEventListener("blur", resetTools);
  }

  document.querySelectorAll(".interactive").forEach(element => {
    element.addEventListener("mousedown", () => { element.style.transform = "translateY(-2px) scale(.98)"; });
    element.addEventListener("mouseup", () => { element.style.transform = ""; });
    element.addEventListener("mouseleave", () => { element.style.transform = ""; });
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
    const width = slides[0]?.getBoundingClientRect().width || rail.clientWidth;
    const index = Math.round(rail.scrollLeft / (width + 20));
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

/* CHAT STORY LOOP — preserved. */
(() => {
  const section = document.getElementById("process");
  const rail = document.getElementById("process-rail");
  if (!section || !rail) return;
  const slides = Array.from(rail.querySelectorAll(".process__slide"));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sectionIsVisible = false;
  let slideObserver = null;
  slides.forEach(slide => {
    let timer;
    let hasStarted = false;
    const visual = slide.querySelector(".process__visual");
    const animatedItems = Array.from(slide.querySelectorAll(".chat-bubble, .chat-attachment, .chat-transfer, .chat-file-final, .chat-file-preview, .chat-timeline"));
    const play = () => {
      if (!sectionIsVisible) return;
      if (reduced) { slide.classList.add("is-chat-playing"); hasStarted = true; return; }
      window.clearTimeout(timer);
      slide.classList.remove("is-chat-fading", "is-chat-playing");
      animatedItems.forEach(item => {
        item.style.animation = "none";
        item.style.opacity = "0";
        item.style.transform = "translateY(9px) scale(.98)";
      });
      void slide.offsetWidth;
      animatedItems.forEach(item => {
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
      visual.addEventListener("pointerenter", () => { if (hasStarted && sectionIsVisible) play(); });
      visual.addEventListener("focusin", () => { if (hasStarted && sectionIsVisible) play(); });
      visual.setAttribute("tabindex", "0");
    }
    slide._startChatLoop = () => { if (sectionIsVisible && !hasStarted) play(); };
  });
  const observeVisibleSlides = () => {
    if (slideObserver) slideObserver.disconnect();
    slideObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= .6) entry.target._startChatLoop?.();
      });
    }, { root: rail, threshold: [.6] });
    slides.forEach(slide => slideObserver.observe(slide));
  };
  if (!("IntersectionObserver" in window)) {
    sectionIsVisible = true;
    slides[0]?._startChatLoop?.();
    return;
  }
  const sectionObserver = new IntersectionObserver(([entry]) => {
    sectionIsVisible = entry.isIntersecting && entry.intersectionRatio >= .18;
    if (sectionIsVisible) observeVisibleSlides();
    else if (slideObserver) slideObserver.disconnect();
  }, { threshold: [0, .18] });
  sectionObserver.observe(section);
})();

/* Navbar direction behavior — preserved. */
(() => {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  let previousY = window.scrollY;
  let ticking = false;
  const updateNavbar = () => {
    const currentY = window.scrollY;
    const delta = currentY - previousY;
    if (currentY <= 36) navbar.classList.remove("navbar--hidden", "navbar--scrolled");
    else {
      navbar.classList.add("navbar--scrolled");
      if (delta > 1) navbar.classList.add("navbar--hidden");
      else if (delta < -1) navbar.classList.remove("navbar--hidden");
    }
    previousY = currentY;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(updateNavbar); ticking = true; }
  }, { passive: true });
})();

/* CONTACTO: carrusel automático en pantallas pequeñas. */
(() => {
  const initContactCarousel = () => {
    const buttons = document.querySelector(".contact__buttons");
    if (!buttons || buttons.dataset.carouselReady === "true") return;
    const mobile = window.matchMedia("(max-width: 760px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mobile.matches || reduced.matches) return;

    const originalLinks = Array.from(buttons.children);
    if (originalLinks.length < 2) return;
    const track = document.createElement("div");
    track.className = "contact__track";
    const group = document.createElement("div");
    group.className = "contact__group";
    originalLinks.forEach(link => group.appendChild(link));
    const clone = group.cloneNode(true);
    clone.classList.add("contact__group--clone");
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("a").forEach(link => link.setAttribute("tabindex", "-1"));
    track.append(group, clone);
    buttons.replaceChildren(track);
    buttons.dataset.carouselReady = "true";
    buttons.addEventListener("focusin", () => track.classList.add("is-paused"));
    buttons.addEventListener("focusout", event => {
      if (!buttons.contains(event.relatedTarget)) track.classList.remove("is-paused");
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactCarousel, { once: true });
  } else {
    initContactCarousel();
  }
})();
