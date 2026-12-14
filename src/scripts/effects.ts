const TYPING_DELAY_MS = 70;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeText(el: HTMLElement): void {
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  el.classList.add("is-typing");
  if (prefersReducedMotion()) return;

  el.textContent = "";
  el.classList.add("cursor");
  let count = 0;
  const step = () => {
    el.textContent = text.slice(0, ++count);
    if (count < text.length) setTimeout(step, TYPING_DELAY_MS);
  };
  step();
}

function revealOnScroll(): void {
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((t) => t.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );
  targets.forEach((t) => observer.observe(t));
}

export function initEffects(): void {
  document.querySelectorAll<HTMLElement>("[data-typewriter]").forEach(typeText);
  revealOnScroll();
}
