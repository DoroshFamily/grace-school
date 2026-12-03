const carousel = document.querySelector(".carousel");

if (carousel) {
  const track = carousel.querySelector(".team-track");
  const controls = carousel.querySelector(".carousel-controls");

  const previous = controls.querySelector('[data-direction="-1"]');
  const next = controls.querySelector('[data-direction="1"]');

  function updateControls() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    previous.setAttribute("aria-disabled", track.scrollLeft <= 1);
    next.setAttribute("aria-disabled", track.scrollLeft >= maxScroll - 1);
  }

  carousel.classList.add("has-controls");
  controls.hidden = false;
  track.addEventListener("scroll", updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(track);
  updateControls();
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-direction]");
    if (!button || button.getAttribute("aria-disabled") === "true") return;

    const first = track.children[0];
    const second = track.children[1];
    if (!second) return;

    const step = second.offsetLeft - first.offsetLeft;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: step * Number(button.dataset.direction),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  });
}
