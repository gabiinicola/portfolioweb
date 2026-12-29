const videoProjects = [
  { platform: "Instagram", views: "3 millones", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499236/1-_3M.mp4" },
  { platform: "Facebook", views: "2 millones", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499235/7-2m.mp4" },
  { platform: "TikTok", views: "1,3 millones", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499023/12-1.3m.mp4" },
  { platform: "Facebook", views: "980 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499229/4-980k.mp4" },
  { platform: "Facebook", views: "950 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499241/9-950k.mp4" },
  { platform: "TikTok", views: "650 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798498003/13-650k.mp4" },
  { platform: "Facebook", views: "570 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499234/2-570k.mp4" },
  { platform: "Facebook", views: "430 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499228/8-430k.mp4" },
  { platform: "Facebook", views: "420 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499234/5-420k.mp4" },
  { platform: "Facebook", views: "350 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499234/3-_350k.mp4" },
  { platform: "Facebook", views: "300 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499239/6-300k.mp4" },
  { platform: "TikTok", views: "260 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798497656/15-260k.mp4" },
  { platform: "Facebook", views: "170 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499226/10-170k.mp4" },
  { platform: "Facebook", views: "150 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499236/11-150k.mp4" },
  { platform: "TikTok", views: "150 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798497641/16-150k.mp4" },
  { platform: "TikTok", views: "100 mil", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798497673/14-100k.mp4" }
];

const grid = document.getElementById("video-grid");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

function makeCard(item, index, duplicate = false) {
  const number = String(index + 1).padStart(2, "0");
  const article = document.createElement("article");
  article.className = "work__item";
  if (duplicate) article.setAttribute("aria-hidden", "true");

  const media = document.createElement("div");
  media.className = "work__media";

  const video = document.createElement("video");
  video.className = "work__video";
  video.src = item.src;
  video.controls = !duplicate;
  video.preload = duplicate ? "none" : "auto";
  video.playsInline = true;
  video.setAttribute("aria-label", "Video " + number + " · " + item.views + " reproducciones");
  if (duplicate) {
    video.tabIndex = -1;
    video.muted = true;
    video.controls = false;
  }
  media.appendChild(video);

  const footer = document.createElement("div");
  footer.className = "work__item-footer";
  const platform = document.createElement("span");
  platform.className = "work__platform";
  platform.textContent = item.platform;

  const views = document.createElement("span");
  views.className = "work__views-label";
  const amount = document.createElement("strong");
  amount.className = "work__views-amount";
  amount.textContent = item.views;
  const caption = document.createElement("span");
  caption.className = "work__views-caption";
  caption.textContent = " visualizaciones";
  views.append(amount, caption);

  footer.append(platform, views);
  article.append(media, footer);
  return article;
}

if (grid) {
  const track = document.createElement("div");
  track.className = "work__track";
  const primary = document.createElement("div");
  primary.className = "work__track-group";
  primary.setAttribute("aria-label", "Selección de 16 videos");
  videoProjects.forEach((item, index) => primary.appendChild(makeCard(item, index)));
  const clone = document.createElement("div");
  clone.className = "work__track-group";
  clone.setAttribute("aria-hidden", "true");
  videoProjects.forEach((item, index) => clone.appendChild(makeCard(item, index, true)));
  track.append(primary, clone);
  grid.replaceChildren(track);

  const pause = () => grid.classList.add("is-paused");
  const resume = () => grid.classList.remove("is-paused");
  grid.addEventListener("mouseenter", pause);
  grid.addEventListener("mouseleave", resume);
  grid.addEventListener("focusin", pause);
  grid.addEventListener("focusout", event => {
    if (!grid.contains(event.relatedTarget)) resume();
  });
}
