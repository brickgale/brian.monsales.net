import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from("[data-hero]", {
    autoAlpha: 0,
    y: 28,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.09,
  });

  gsap.from("[data-bar]", { scaleX: 0, duration: 1.4, delay: 0.5, ease: "power2.out" });
  // fromTo, not from: these sit inside [data-hero], which is hidden when the tween is created.
  gsap.fromTo("[data-dot]", { opacity: 0.15 }, { opacity: 1, delay: 0.5, stagger: 1.4 / 34 });
  gsap.fromTo(
    "[data-flag]",
    { opacity: 0, y: 8 },
    { opacity: 1, y: 0, duration: 0.4, delay: 0.5, stagger: 0.25 }
  );
  // The photo drifts and tilts gently, like the floating mark on TindaFind.
  gsap.fromTo(
    "[data-photo]",
    { y: 8, rotation: 1.5 },
    { y: -8, rotation: 4, duration: 2.25, ease: "sine.inOut", yoyo: true, repeat: -1 }
  );
  gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
    gsap.to(el, { y: -10, duration: 2.2 + i * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });

  gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
    gsap.from(el, { textContent: 0, snap: { textContent: 1 }, duration: 1.4, delay: 0.5 });
  });

  const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  gsap.set(items, { autoAlpha: 0, y: 32 });
  ScrollTrigger.batch(items, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }),
  });
});

// Buttons that lean toward the pointer, and cards lit where the pointer is.
mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
  const cleanups: (() => void)[] = [];
  const listen = (el: HTMLElement, type: string, handler: (e: PointerEvent) => void) => {
    el.addEventListener(type, handler as EventListener);
    cleanups.push(() => el.removeEventListener(type, handler as EventListener));
  };

  gsap.utils.toArray<HTMLElement>("[data-magnet]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    listen(el, "pointermove", (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.25);
      y((e.clientY - r.top - r.height / 2) * 0.35);
    });
    listen(el, "pointerleave", () => {
      x(0);
      y(0);
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-spotlight]").forEach((el) => {
    listen(el, "pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  });

  return () => cleanups.forEach((fn) => fn());
});

// Opening "earlier roles" changes the page height.
document
  .querySelectorAll("details")
  .forEach((el) => el.addEventListener("toggle", () => ScrollTrigger.refresh()));
