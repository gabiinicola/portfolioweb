const videoProjects = [
 {platform:"Instagram",url:"https://www.instagram.com/p/DfiQekhJUXK/?hl=es",display:"3 M"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/880960098342061",display:"2 M"},
 {platform:"TikTok",url:"https://www.tiktok.com/@fabriyrochiiok/video/7635343919722614034",display:"1,3 M"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/936591288703416",display:"980 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1276512727580403",display:"950 mil"},
 {platform:"TikTok",url:"https://www.tiktok.com/@gabiedicion/video/7578943813582884107",display:"650 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1964958438222788",display:"570 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1552016613308696",display:"430 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1931829874163564",display:"420 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/2150690232177893",display:"350 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/3600492336775729",display:"300 mil"},
 {platform:"TikTok",url:"",display:"260 mil",pending:true},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1530327032227866",display:"170 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1589257846043083",display:"150 mil"},
 {platform:"TikTok",url:"",display:"150 mil",pending:true},
 {platform:"TikTok",url:"https://www.tiktok.com/@gabiedicion/video/7618713523740249351",display:"100 mil"}
];
const grid = document.getElementById("video-grid");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

function makeCard(item, index) {
  const number = String(index + 1).padStart(2, "0");
  const poster = '<div class="work__poster work__poster--' + item.platform.toLowerCase() + '"><span class="work__views">' + item.display + ' views</span><span class="work__poster-index">' + number + '</span><span class="work__play" aria-hidden="true">▶</span><span class="work__poster-platform">' + item.platform + '</span><span class="work__poster-hint">' + (item.pending ? "PRÓXIMAMENTE" : "VER VIDEO ↗") + '</span></div>';
  const card = item.url
    ? '<a class="work__card" href="' + item.url + '" target="_blank" rel="noopener noreferrer" aria-label="Abrir video ' + number + '">' + poster + '</a>'
    : '<div class="work__card" aria-label="Video ' + number + ' pendiente de enlace">' + poster + '</div>';
  return '<article class="work__item">' + card + '<div class="work__item-footer"><span class="work__platform">' + item.platform + '</span><span class="work__views-label">' + item.display + ' views</span></div></article>';
}

if (grid) {
  const cards = videoProjects.map(makeCard).join("");
  grid.innerHTML = '<div class="work__track">' + cards + cards + '</div>';
  const track = grid.querySelector(".work__track");
  let offset = 0;
  let previousTime = 0;
  let halfWidth = track.scrollWidth / 2;
  let paused = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const measure = () => { halfWidth = track.scrollWidth / 2; };
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(track);
  const animate = (time) => {
    if (!previousTime) previousTime = time;
    const delta = Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;
    if (!paused && !reducedMotion && halfWidth > 0) {
      offset = (offset + 28 * delta) % halfWidth;
      track.style.transform = "translate3d(" + (-offset) + "px,0,0)";
    }
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
  grid.addEventListener("mouseenter", () => { paused = true; });
  grid.addEventListener("mouseleave", () => { paused = false; });
  grid.addEventListener("focusin", () => { paused = true; });
  grid.addEventListener("focusout", (event) => {
    if (!grid.contains(event.relatedTarget)) paused = false;
  });
  document.addEventListener("visibilitychange", () => { previousTime = 0; });
}
