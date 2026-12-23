export const BAG_BUTTON_ID = "bag-button";

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const getScrollBehavior = (): ScrollBehavior =>
  prefersReducedMotion() ? "instant" : "smooth";

export const focusHeading = () =>
  document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });

export function flyToBag(photo: HTMLImageElement | undefined) {
  const button = document.getElementById(BAG_BUTTON_ID);
  if (!photo || !button || prefersReducedMotion()) return;

  const from = photo.getBoundingClientRect();
  const to = button.getBoundingClientRect();
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);

  const clone = photo.cloneNode() as HTMLImageElement;
  clone.alt = "";
  clone.className = "";
  Object.assign(clone.style, {
    position: "fixed",
    zIndex: "6",
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    maxWidth: "none",
    objectFit: "cover",
    borderRadius: "18px",
    pointerEvents: "none",
  });
  document.body.append(clone);

  const flight = clone.animate(
    [
      { transform: "none", opacity: 1 },
      {
        transform: `translate(${x * 0.35}px, ${y * 0.35 + 30}px) scale(.42) rotate(-9deg)`,
        opacity: 1,
        offset: 0.45,
      },
      { transform: `translate(${x}px, ${y}px) scale(.05) rotate(8deg)`, opacity: 0.7 },
    ],
    { duration: 720, easing: "cubic-bezier(.5,0,.3,1)" },
  );
  flight.finished.finally(() => {
    clone.remove();
    button.animate(
      [
        { transform: "none" },
        { transform: "scale(1.2) rotate(-4deg)" },
        { transform: "scale(.95) rotate(2deg)" },
        { transform: "none" },
      ],
      { duration: 420 },
    );
  });
}
