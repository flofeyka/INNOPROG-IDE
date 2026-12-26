// Escape dismisses a layer without changing how its trigger was reached.
// Tab can cross an iframe boundary between keydown and keyup.
if (typeof document !== "undefined") {
  const root = document.documentElement;
  const keyboard = () => root.removeAttribute("data-pointer-focus");
  document.addEventListener("pointerdown", () => root.setAttribute("data-pointer-focus", ""), {
    capture: true, passive: true,
  });
  document.addEventListener("keydown", event => {
    if (["Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      keyboard();
    }
  }, true);
  document.addEventListener("keyup", event => {
    if (event.key === "Tab") keyboard();
  }, true);
}
