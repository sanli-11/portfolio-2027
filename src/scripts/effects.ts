const TYPING_DELAY_MS = 70;
const VISIBILITY_THRESHOLD = 0.15;

const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeText(el: HTMLElement): void {
    const text = el.textContent ?? "";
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

const revealElement = (el: HTMLElement): void => el.classList.add("is-visible");

/** Runs `onVisible` once per element, the first time it scrolls into view. */
function onFirstVisible(
    selector: string,
    onVisible: (el: HTMLElement) => void,
): void {
    const targets = document.querySelectorAll<HTMLElement>(selector);
    if (!("IntersectionObserver" in window)) {
        targets.forEach(onVisible);
        return;
    }
    const observer = new IntersectionObserver(
        (entries, obs) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                onVisible(entry.target as HTMLElement);
                obs.unobserve(entry.target);
            }
        },
        {threshold: VISIBILITY_THRESHOLD},
    );
    targets.forEach((t) => observer.observe(t));
}

export function initEffects(): void {
    onFirstVisible("[data-reveal]", revealElement);
    onFirstVisible("[data-typewriter]", typeText);
}
