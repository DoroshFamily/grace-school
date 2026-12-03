const carousel = document.querySelector(".carousel");

if (carousel) {
  const track = carousel.querySelector(".team-track");
  const controls = carousel.querySelector(".carousel-controls");

  controls.hidden = false;
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-direction]");
    if (!button) return;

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

const contactForm = document.querySelector("#contact-form");

if (contactForm?.getAttribute("action")?.trim()) {
  contactForm.hidden = false;
}
