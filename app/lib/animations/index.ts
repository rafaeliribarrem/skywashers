// app/lib/animations/index.ts
import { gsap } from "gsap";
import { initFade } from "./fade";
import { initHeadings } from "./heading";
import { initCountUp } from "./count-up";

export function initAnimations() {
  const mm = gsap.matchMedia();
  initFade(mm);
  initHeadings(mm);
  initCountUp(mm);
  return () => mm.revert();
}
