// Native <details> handles pointer and keyboard input even without scripting.
function revealPaper() {
  const paper = document.getElementById(location.hash.slice(1));
  const group = paper?.closest("details.paper-group");
  if (!group) return;
  group.open = true;
  paper.scrollIntoView({ block: "start", behavior: "instant" });
}
window.addEventListener("hashchange", revealPaper);
window.addEventListener("load", revealPaper);

let closed = [];
window.addEventListener("beforeprint", () => {
  closed = [...document.querySelectorAll(".paper-group:not([open])")];
  for (const group of closed) group.open = true;
});
window.addEventListener("afterprint", () => {
  for (const group of closed) group.open = false;
  closed = [];
});
