"use client";

import { useCallback, useEffect, useState } from "react";
import Button from "@/app/components/primitives/Button";
import Container from "@/app/components/primitives/Container";
import { getLenis } from "@/app/lib/lenis-setup";

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#solutions", label: "Solutions" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToHash = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
      const lenis = getLenis();
      if (!lenis || !hash.startsWith("#")) return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      setOpen(false);
      lenis.scrollTo(target as HTMLElement, { offset: -80 });
    },
    [],
  );

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : original;
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b border-navbar-line backdrop-blur-sm">
      <Container className="flex h-full items-center justify-between gap-[var(--space-md)]">
        <a
          href="#home"
          onClick={(e) => scrollToHash(e, "#home")}
          className="shrink-0 font-medium text-white [font-size:var(--fs-xl)]"
        >
          Skywashers
        </a>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center text-white lg:flex [gap:var(--space-md)] min-[1280px]:[gap:var(--space-lg)] [font-size:var(--fs-base)]"
          aria-label="Primary"
        >
          {NAV.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => scrollToHash(e, item.href)}
              className={`relative pb-1 transition hover:opacity-100 ${
                index === 0 ? "opacity-100" : "opacity-60"
              }`}
            >
              {item.label}
              {index === 0 ? (
                <span
                  className="absolute bottom-0 left-1/2 h-px w-10 -translate-x-1/2 bg-primary"
                  aria-hidden
                />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-[var(--space-sm)]">
          <Button
            variant="primaryNav"
            href="#contact"
            className="hidden shrink-0 sm:inline-flex"
            onClick={(e) => scrollToHash(e, "#contact")}
          >
            Get Started
          </Button>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-[var(--icon-btn)] items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 right-0 h-0.5 bg-white transition-all ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-white transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-0.5 bg-white transition-all ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      <div
        className={`absolute inset-x-0 top-[var(--nav-h)] origin-top bg-black/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open
            ? "pointer-events-auto scale-y-100 opacity-100"
            : "pointer-events-none scale-y-95 opacity-0"
        }`}
      >
        <Container className="flex flex-col gap-1 py-[var(--space-md)]">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => scrollToHash(e, item.href)}
              className="rounded-lg px-2 py-3 text-white/80 transition hover:bg-white/5 hover:text-white [font-size:var(--fs-lg)]"
            >
              {item.label}
            </a>
          ))}
          <Button
            variant="primary"
            href="#contact"
            className="mt-[var(--space-md)] w-full"
            onClick={(e) => scrollToHash(e, "#contact")}
          >
            Get Started
          </Button>
        </Container>
      </div>
    </header>
  );
}
