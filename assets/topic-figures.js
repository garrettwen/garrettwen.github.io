// Each illustration links directly to its original, looping GIF. A representative
// still works without JS and when the visitor prefers reduced motion.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

function illustration(figure) {
  const button = figure.querySelector("button");
  const link = figure.querySelector("a");
  const img = figure.querySelector("img");
  const poster = img.src;
  const label = figure.querySelector("figcaption").textContent.trim();
  let visible = false, paused = reduced.matches;

  function sync() {
    const running = visible && !paused && !document.hidden;
    const src = running ? link.href : poster;
    if (img.src !== src) img.src = src;
    const action = paused ? "Play animation" : "Show still image";
    button.title = action;
    button.setAttribute("aria-label", action + ": " + label);
    button.classList.toggle("paused", paused);
  }

  button.hidden = false;
  button.addEventListener("click", () => { paused = !paused; sync(); });
  img.addEventListener("error", () => {
    if (img.src === link.href) { paused = true; sync(); }
  });
  reduced.addEventListener("change", () => { paused = reduced.matches; sync(); });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  }).observe(figure);
  sync();
}
document.querySelectorAll(".research-topic figure:not([hidden])").forEach(illustration);
