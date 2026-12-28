/* Top progress line shown while the page loads. */
(() => {
  const loader = document.getElementById("page-loader");
  if (!loader) return;
  const finish = () => {
    loader.classList.add("is-complete");
    window.setTimeout(() => loader.remove(), 450);
  };
  if (document.readyState === "complete") {
    finish();
  } else {
    window.addEventListener("load", finish, { once:true });
  }
})();
