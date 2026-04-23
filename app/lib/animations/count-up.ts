// app/lib/animations/count-up.ts
import { gsap } from "gsap";

function formatNumber(
  value: number,
  decimals: number,
  separator: string
): string {
  const fixed = value.toFixed(decimals);
  if (!separator) return fixed;
  const [int, dec] = fixed.split(".");
  const formatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return dec !== undefined ? `${formatted}.${dec}` : formatted;
}

export function initCountUp(mm: ReturnType<typeof gsap.matchMedia>) {
  mm.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { reduceMotion } = context.conditions as { reduceMotion: boolean };

      document.querySelectorAll('[data-animate="count-up"]').forEach((el) => {
        const htmlEl = el as HTMLElement;
        const target = parseFloat(htmlEl.dataset.value ?? "0");
        const prefix = htmlEl.dataset.prefix ?? "";
        const suffix = htmlEl.dataset.suffix ?? "";
        const decimals = parseInt(htmlEl.dataset.decimals ?? "0", 10);
        const separator = htmlEl.dataset.separator ?? "";

        if (reduceMotion) {
          htmlEl.textContent =
            prefix + formatNumber(target, decimals, separator) + suffix;
          return;
        }

        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: 2,
          ease: "power1.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          onUpdate() {
            htmlEl.textContent =
              prefix +
              formatNumber(counter.value, decimals, separator) +
              suffix;
          },
          onComplete() {
            htmlEl.textContent =
              prefix + formatNumber(target, decimals, separator) + suffix;
          },
        });
      });
    }
  );
}
