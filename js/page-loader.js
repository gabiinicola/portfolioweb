/* Full-screen intro loader: steady progress, then completion when assets load. */
(() => {
  const loader = document.getElementById("intro-loader");
  const fill = document.getElementById("intro-loader-fill");
  const label = document.getElementById("intro-loader-percent");
  if (!loader || !fill || !label) return;
  const revealItems = [document.querySelector(".navbar"), ...document.querySelectorAll("main > section")].filter(Boolean);\n  revealItems.forEach(item => item.classList.add("page-reveal-item"));\n  let progress = 0;
  let loaded = document.readyState === "complete";
  const paint = value => {
    progress = Math.min(100, Math.max(progress, value));
    fill.style.width = progress + "%";
    label.textContent = Math.round(progress) + "%";
  };
  const timer = window.setInterval(() => {
    if (progress < 90) paint(progress + Math.max(0.25, (90 - progress) * 0.035));
    else if (loaded && progress < 100) paint(progress + 2.5);
    if (progress >= 100) {
      window.clearInterval(timer);
      revealItems.forEach((item, index) => {\n        item.style.transitionDelay = (index * 180) + "ms";\n        requestAnimationFrame(() => requestAnimationFrame(() => item.classList.add("is-visible")));\n      });
      window.setTimeout(() => loader.classList.add("is-hidden"), 220);
      window.setTimeout(() => loader.remove(), 950);
    }
  }, 45);
  window.addEventListener("load", () => { loaded = true; }, { once:true });
})();
