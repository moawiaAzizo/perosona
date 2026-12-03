// Replace the sample cards and contact address below with your own work.
const projects = [
  { title: "AFTER THE RAIN", type: "SHORT FILM", year: "2025", note: "A quiet story with a storm at its center.", art: "art-1", stamp: "01 / STORY" },
  { title: "GREEN LIGHT", type: "MUSIC VIDEO", year: "2024", note: "Color, rhythm, and a little late-night magic.", art: "art-2", stamp: "02 / RHYTHM" },
  { title: "THE LONG WAY", type: "BRAND FILM", year: "2024", note: "A journey told one small moment at a time.", art: "art-3", stamp: "03 / JOURNEY" }
];

const grid = document.querySelector("#project-grid");
grid.innerHTML = projects.map((project, index) => `
  <article class="project-card">
    <div class="project-art ${project.art}" role="img" aria-label="Pixel art placeholder for ${project.title}">
      <span class="art-stamp">${project.stamp}</span>
    </div>
    <div class="project-info">
      <div class="project-meta"><span>${project.type}</span><span>${project.year}</span></div>
      <h3>${project.title}</h3><p>${project.note}</p>
      <span class="project-open" aria-hidden="true">↗</span>
    </div>
  </article>`).join("");

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false");
}));

// A short arcade-style loading screen. Reduced-motion users get a brief, static entrance.
const loader = document.querySelector(".game-loader");
const loaderValue = document.querySelector(".loader-percent span");
const progressBar = document.querySelector(".loader-track");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loadingTime = reduceMotion ? 180 : 1200;
const loadingStarted = performance.now();
const pageContent = [document.querySelector(".skip-link"), document.querySelector(".topbar"), document.querySelector("main"), document.querySelector("footer")];
pageContent.forEach(element => { element.inert = true; });

function updateLoading(now) {
  const progress = Math.min((now - loadingStarted) / loadingTime, 1);
  const percent = Math.round(progress * 100);
  loaderValue.textContent = `${String(percent).padStart(2, "0")}%`;
  progressBar.setAttribute("aria-valuenow", String(percent));
  if (progress < 1) requestAnimationFrame(updateLoading);
  else window.setTimeout(() => {
    loader.classList.add("is-done");
    pageContent.forEach(element => { element.inert = false; });
  }, 130);
}
requestAnimationFrame(updateLoading);

// Let the illustrated canopy follow the pointer by just a few pixels.
const scene = document.querySelector(".scene-wrap");
if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  scene.addEventListener("pointermove", event => {
    const bounds = scene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.style.setProperty("--tree-x", `${(x * 10).toFixed(1)}px`);
    scene.style.setProperty("--tree-y", `${(y * 8).toFixed(1)}px`);
  });
  scene.addEventListener("pointerleave", () => {
    scene.style.setProperty("--tree-x", "0px");
    scene.style.setProperty("--tree-y", "0px");
  });
}
