// app/lib/animations/fade.ts
import { gsap } from "gsap";

interface FadeConfig {
  y: number;
  blur: number;
}

function buildFromVars(config: FadeConfig) {
  return {
    autoAlpha: 0,
    y: config.y,
    filter: `blur(${config.blur}px)`,
  };
}

function buildToVars(config: FadeConfig, extra: Record<string, unknown> = {}) {
  return {
    autoAlpha: 1,
    y: 0,
    filter: "blur(0px)",
    ease: "power2.out",
    ...extra,
  };
}

export function initFade(mm: ReturnType<typeof gsap.matchMedia>) {
  mm.add(
    {
      isDesktop: "(min-width: 1024px)",
      isTablet: "(min-width: 768px) and (max-width: 1023px)",
      isMobile: "(max-width: 767px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isMobile, reduceMotion } = context.conditions as {
        isMobile: boolean;
        reduceMotion: boolean;
      };

      const config: FadeConfig = reduceMotion
        ? { y: 0, blur: 0 }
        : isMobile
        ? { y: 16, blur: 4 }
        : { y: 30, blur: 8 };

      // Single fade elements
      document.querySelectorAll('[data-animate="fade"]').forEach((el) => {
        gsap.fromTo(
          el,
          buildFromVars(config),
          {
            ...buildToVars(config),
            duration: reduceMotion ? 0 : 0.6,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Stagger groups — animate children
      document
        .querySelectorAll('[data-animate="fade-stagger"]')
        .forEach((parent) => {
          const children = Array.from(parent.children);
          if (!children.length) return;

          gsap.fromTo(
            children,
            buildFromVars(config),
            {
              ...buildToVars(config),
              duration: reduceMotion ? 0 : 0.6,
              stagger: reduceMotion ? 0 : 0.2,
              scrollTrigger: {
                trigger: parent,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        });
    }
  );
}
