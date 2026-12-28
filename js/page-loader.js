/* Full-screen intro loader with a short simulated progress sequence. */
(() => {
  const loader = document.getElementById("intro-loader");
  const fill = document.getElementById("intro-loader-fill");
  const label = document.getElementById("intro-loader-percent");
  if (!loader || !fill || !label) return;
  let progress = 0;
  let loaded = document.readyState === "complete";
  const paint = value => {
    progress = Math.min(100, Math.max(progress, value));
    fill.style.width = progress + "%";
    label.textContent = Math.round(progress) + "%";
  };
  const timer = window.setInterval(() => {
    if (progress < 88) paint(progress + (progress < 45 ? 4 : 1.8));
    else if (loaded && progress < 100) paint(progress + 4);
    if (progress >= 100) {
      window.clearInterval(timer);
      window.setTimeout(() => loader.classList.add("is-hidden"), 220);
      window.setTimeout(() => loader.remove(), 950);
    }
  }, 45);
  window.addEventListener("load", () => { loaded = true; }, { once:true });
})();
