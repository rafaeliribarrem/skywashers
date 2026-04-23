// app/providers/AnimationProvider.tsx
"use client";

import { useEffect } from "react";
import { registerGsapPlugins } from "@/app/lib/gsap-init";
import { initLenis, destroyLenis } from "@/app/lib/lenis-setup";
import { initAnimations } from "@/app/lib/animations";

export default function AnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    registerGsapPlugins();
    initLenis();
    const cleanup = initAnimations();

    return () => {
      cleanup();
      destroyLenis();
    };
  }, []);

  return <>{children}</>;
}
