// app/lib/gsap-init.ts
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore — gsap ships Draggable.js (uppercase) but types are draggable.d.ts (lowercase)
import { Draggable } from "gsap/Draggable";

export function registerGsapPlugins() {
  gsap.registerPlugin(ScrollTrigger, SplitText, Draggable);
  gsap.defaults({ duration: 0.6, ease: "power2.out" });
}
