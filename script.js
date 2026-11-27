const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const navHeight = () => document.querySelector(".topbar")?.offsetHeight || 0;
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

// How far through a pinned (sticky) section the user has scrolled, 0 → 1.
function pinnedProgress(section, sticky) {
  const scrollable = section.offsetHeight - sticky.offsetHeight;
  if (scrollable <= 0) return 0;
  return clamp01((navHeight() - section.getBoundingClientRect().top) / scrollable);
}

// =========================================================
// Projects carousel arrow buttons
// =========================================================
(() => {
  const track = document.querySelector(".projects__track");
  if (!track) return;
  document.querySelectorAll(".ctrl").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = track.querySelector(".record");
      const step = card ? card.getBoundingClientRect().width + 24 : 320;
      track.scrollBy({ left: step * Number(btn.dataset.dir), behavior: reduceMotion ? "auto" : "smooth" });
    });
  });
})();

// =========================================================
// 3D business card: spin on scroll
// =========================================================
(() => {
  const section = document.querySelector(".card3d-section");
  const bizcard = document.getElementById("bizcard");
  if (!section || !bizcard) return;
  const sticky = section.querySelector(".card3d-sticky");
  const TURNS = 2; // full rotations across the section

  if (reduceMotion) {
    // No scroll-driven motion: click/tap or Enter to flip instead.
    let flipped = false;
    bizcard.tabIndex = 0;
    const flip = () => {
      flipped = !flipped;
      bizcard.style.setProperty("--spin", flipped ? "180deg" : "0deg");
    };
    bizcard.addEventListener("click", flip);
    bizcard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    section.querySelector(".card3d-hint").textContent = "tap the card to flip";
    return;
  }

  function updateSpin() {
    const p = pinnedProgress(section, sticky);
    bizcard.style.setProperty("--spin", `${p * 360 * TURNS}deg`);
    bizcard.style.setProperty("--tilt", `${Math.sin(p * Math.PI * 2) * 10}deg`);
  }
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateSpin(); ticking = false; });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateSpin();
})();
