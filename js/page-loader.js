/* Full-screen intro loader: steady progress, then completion when assets load. */
(() => {
  // Temporarily disable the intro animation while the portfolio is being edited.
  // Set this to true to restore the original loader without rebuilding it.
  const ENABLE_INTRO_LOADER = false;
  const loader = document.getElementById("intro-loader");
  if (!ENABLE_INTRO_LOADER) {
    loader?.remove();
    document.body.classList.remove("page-entering");
    return;
  }
  const fill = document.getElementById("intro-loader-fill");
  const label = document.getElementById("intro-loader-percent");
  if (!loader || !fill || !label) return;
  const revealItems = [document.querySelector(".navbar"), ...document.querySelectorAll("main > section")].filter(Boolean);
  revealItems.forEach(item => item.classList.add("page-reveal-item"));
  let progress = 0;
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
      revealItems.forEach((item, index) => {
        item.style.transitionDelay = (index * 180) + "ms";
        requestAnimationFrame(() => requestAnimationFrame(() => item.classList.add("is-visible")));
      });
      window.setTimeout(() => loader.classList.add("is-hidden"), 220);
      window.setTimeout(() => loader.remove(), 950);
    }
  }, 45);
  window.addEventListener("load", () => { loaded = true; }, { once:true });
})();
