// app/lib/animations/heading.ts
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
export function initHeadings(mm: ReturnType<typeof gsap.matchMedia>) {
  mm.add(
    {
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isMobile, reduceMotion } = context.conditions as {
        isMobile: boolean;
        reduceMotion: boolean;
      };

      const splits: ReturnType<typeof SplitText.create>[] = [];

      document.querySelectorAll('[data-animate="heading"]').forEach((el) => {
        if (reduceMotion) {
          gsap.set(el, { autoAlpha: 1 });
          return;
        }

        // On mobile, fade as a whole block (no char split)
        if (isMobile) {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 16, filter: "blur(4px)" },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
          return;
        }

        // Desktop/tablet: split into chars
        const split = SplitText.create(el, {
          type: "chars,words",
          aria: "auto",
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.chars,
              { autoAlpha: 0, y: 20 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out",
                stagger: 0.03,
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  toggleActions: "play none none none",
                },
              }
            );
          },
        });
        splits.push(split);
      });

      // Cleanup: revert SplitText DOM modifications when mm context changes
      return () => splits.forEach((s) => s.revert());
    }
  );
}
