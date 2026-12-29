const videoProjects = [
  { platform: "Facebook", views: "2 millones", link: "https://www.facebook.com/reel/880960098342061", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499235/7-2m.mp4" },
  { platform: "TikTok", views: "1,3 millones", link: "https://www.tiktok.com/@fabrilemustreams/video/7635343919722614034", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499023/12-1.3m.mp4" },
  { platform: "Instagram", views: "3 millones", link: "https://www.instagram.com/p/DfiQekhJUXK/?hl=es", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499236/1-_3M.mp4" },
  { platform: "Facebook", views: "980 mil", link: "https://www.facebook.com/reel/936591288703416", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499229/4-980k.mp4" },
  { platform: "Facebook", views: "950 mil", link: "https://www.facebook.com/reel/1276512727580403", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499241/9-950k.mp4" },
  { platform: "TikTok", views: "650 mil", link: "https://www.tiktok.com/@gabiedicion/video/7578943813582884107", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798498003/13-650k.mp4" },
  { platform: "Facebook", views: "570 mil", link: "https://www.facebook.com/reel/1964958438222788", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499234/2-570k.mp4" },
  { platform: "Facebook", views: "430 mil", link: "https://www.facebook.com/reel/1552016613308696", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499228/8-430k.mp4" },
  { platform: "Facebook", views: "420 mil", link: "https://www.facebook.com/reel/1931829874163564", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499234/5-420k.mp4" },
  { platform: "Facebook", views: "350 mil", link: "https://www.facebook.com/reel/2150690232177893", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499234/3-_350k.mp4" },
  { platform: "Facebook", views: "300 mil", link: "https://www.facebook.com/reel/3600492336775729", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499239/6-300k.mp4" },
  { platform: "TikTok", views: "260 mil", link: "https://www.tiktok.com/@fabriyrochiok/video/7701459409460792594", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798497656/15-260k.mp4" },
  { platform: "Facebook", views: "170 mil", link: "https://www.facebook.com/reel/1530327032227866", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499226/10-170k.mp4" },
  { platform: "Facebook", views: "150 mil", link: "https://www.facebook.com/reel/1589257846043083", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798499236/11-150k.mp4" },
  { platform: "TikTok", views: "150 mil", link: "https://www.tiktok.com/@fabriyrochiok/video/7702626266989464850", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798497641/16-150k.mp4" },
  { platform: "TikTok", views: "100 mil", link: "https://www.tiktok.com/@gabiedicion/video/7618713523740249351", src: "https://res.cloudinary.com/lixo2sgy/video/upload/v1798497673/14-100k.mp4" }
];


// Visor propio: amplía el video sin usar el fullscreen del navegador.
const videoViewer = document.createElement("dialog");
videoViewer.className = "work-viewer";
videoViewer.setAttribute("aria-label", "Video ampliado");
videoViewer.innerHTML = `
  <button class="work-viewer__close" type="button" aria-label="Cerrar video">×</button>
  <div class="work-viewer__stage"></div>
  <a class="work-viewer__app-link" target="_blank" rel="noopener noreferrer" hidden>Ver en la app</a>
`;
document.body.appendChild(videoViewer);
const viewerStage = videoViewer.querySelector(".work-viewer__stage");
let viewerPlaceholder = null;
let viewerTrigger = null;

function closeVideoViewer() {
  if (!viewerPlaceholder) return;
  const video = viewerPlaceholder.video;
  video.pause();
  video.controls = false;
  video.pause();
  video.preload = "auto";
  viewerPlaceholder.parentNode.insertBefore(video, viewerPlaceholder);
  viewerPlaceholder.remove();
  viewerPlaceholder = null;
  if (videoViewer.open) videoViewer.close();
  document.body.classList.remove("work-viewer-open");
  if (viewerTrigger?.isConnected) viewerTrigger.focus();
  viewerTrigger = null;
}

function openVideoViewer(video, trigger, item) {
  if (viewerPlaceholder) closeVideoViewer();
  document.querySelectorAll(".work__video").forEach(otherVideo => otherVideo.pause());
  const placeholder = document.createComment("work-video-position");
  placeholder.video = video;
  video.parentNode.insertBefore(placeholder, video);
  viewerPlaceholder = placeholder;
  viewerTrigger = trigger;
  viewerStage.replaceChildren(video);
  const appLink = videoViewer.querySelector(".work-viewer__app-link");
  if (item?.link) {
    appLink.href = item.link;
    appLink.hidden = false;
  } else {
    appLink.removeAttribute("href");
    appLink.hidden = true;
  }
  video.controls = false;
  video.setAttribute("controlsList", "nodownload nofullscreen noremoteplayback");
  video.disablePictureInPicture = true;
  video.muted = false;
  video.preload = "auto";
  document.body.classList.add("work-viewer-open");
  videoViewer.showModal();
  videoViewer.querySelector(".work-viewer__close").focus();
  const playback = video.play();
  if (playback?.catch) playback.catch(() => {
    // Si el navegador bloquea el autoplay, los controles quedan disponibles.
  });
}

videoViewer.querySelector(".work-viewer__close").addEventListener("click", closeVideoViewer);
videoViewer.addEventListener("click", event => {
  if (event.target === videoViewer) closeVideoViewer();
});
videoViewer.addEventListener("cancel", event => {
  event.preventDefault();
  closeVideoViewer();
});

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
  const mobilePreview = window.matchMedia("(max-width: 760px)").matches;
  video.src = item.src;
  video.controls = false;
  video.preload = duplicate ? "none" : mobilePreview ? "metadata" : "auto";
  video.playsInline = true;
  if (mobilePreview) {
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
  }
  video.setAttribute("aria-label", "Video " + number + " · " + item.views + " visualizaciones");
  if (duplicate) {
    video.tabIndex = -1;
    video.muted = true;
    video.controls = false;
  }
  media.appendChild(video);

  if (!duplicate) {
    video.tabIndex = 0;
    video.setAttribute("role", "button");
    video.setAttribute("aria-label", "Abrir video " + number + " con sonido");

    if (mobilePreview) {
      const soundToggle = document.createElement("button");
      soundToggle.className = "work__sound-toggle";
      soundToggle.type = "button";
      soundToggle.textContent = "TAP PARA ACTIVAR SONIDO";
      soundToggle.setAttribute("aria-pressed", "false");
      soundToggle.setAttribute("aria-label", "Activar sonido del video");
      const toggleSound = () => {
        const enableSound = video.muted;
        document.querySelectorAll(".work__video").forEach(otherVideo => {
          if (otherVideo !== video) otherVideo.pause();
        });
        video.muted = !enableSound;
        video.dataset.soundEnabled = enableSound ? "true" : "false";
        soundToggle.textContent = enableSound ? "SONIDO ACTIVADO" : "TAP PARA ACTIVAR SONIDO";
        soundToggle.setAttribute("aria-pressed", String(enableSound));
        soundToggle.setAttribute("aria-label", enableSound ? "Silenciar video" : "Activar sonido del video");
        video.play().catch(() => {});
      };
      soundToggle.addEventListener("click", event => {
        event.stopPropagation();
        toggleSound();
      });
      video.addEventListener("click", toggleSound);
      video.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleSound();
        }
      });
      media.appendChild(soundToggle);
    } else {
      video.addEventListener("click", () => openVideoViewer(video, video, item));
      video.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openVideoViewer(video, video, item);
        }
      });
    }
  }

  if (!duplicate) {
    const actions = document.createElement("div");
    actions.className = "work__actions";
    const enlarge = document.createElement("button");
    enlarge.className = "work__enlarge";
    enlarge.type = "button";
    enlarge.textContent = "Ampliar";
    enlarge.setAttribute("aria-label", "Ampliar video " + number);
    enlarge.addEventListener("click", () => openVideoViewer(video, enlarge, item));
    actions.appendChild(enlarge);
    article.appendChild(media);
    article.appendChild(actions);
  }

  const footer = document.createElement("div");
  footer.className = "work__item-footer";
  const views = document.createElement("div");
  views.className = "work__views-label";
  const viewsNumber = document.createElement("strong");
  viewsNumber.className = "work__views-number";
  viewsNumber.textContent = item.views;
  const viewsCaption = document.createElement("span");
  viewsCaption.className = "work__views-caption";
  viewsCaption.textContent = item.views.includes("millones") ? "de visualizaciones" : "visualizaciones";
  views.append(viewsNumber, viewsCaption);

  if (item.link && !duplicate) {
    const appLink = document.createElement("a");
    appLink.className = "work__app-link";
    appLink.href = item.link;
    appLink.target = "_blank";
    appLink.rel = "noopener noreferrer";
    appLink.innerHTML = '<span class="work__app-link-label">Ver en la app</span><span class="work__app-link-icon" aria-hidden="true">↗</span>';
    footer.append(views, appLink);
  } else {
    footer.append(views);
  }
  if (duplicate) article.append(media, footer);
  else article.append(footer);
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

  // En celular, reproducir en silencio solo las tarjetas que están realmente a la vista.
  if (window.matchMedia("(max-width: 760px)").matches && "IntersectionObserver" in window) {
    const mobileVideos = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target;
        if (video.closest(".work-viewer")) return;
        if (entry.isIntersecting && entry.intersectionRatio >= .72) {
          if (video.dataset.soundEnabled !== "true") video.muted = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: [.0, .72] });
    primary.querySelectorAll(".work__video").forEach(video => mobileVideos.observe(video));
  }
}
