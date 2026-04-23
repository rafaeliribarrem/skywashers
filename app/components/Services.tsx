"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import Container from "@/app/components/primitives/Container";

import "swiper/css";

const SERVICES = [
  {
    title: "Commercial Exterior Cleaning",
    body: "Solar panels, facades, warehouses, and multi-story properties.",
    image: "/images/service-commercial-exterior.png",
  },
  {
    title: "Residential & HOA Services",
    body: "Full exterior refresh for homes in the Tampa metro area.",
    image: "/images/service-residential-hoa.png",
  },
  {
    title: "Drone Window Cleaning",
    body: "Interior & exterior windows on high-rises and homes using purified water for streak-free results.",
    image: "/images/service-drone-window.png",
  },
  {
    title: "Commercial Exterior Cleaning",
    body: "Solar panels, facades, warehouses, and multi-story properties.",
    image: "/images/service-commercial-exterior-2.png",
  },
  {
    title: "Drone Soft Washing",
    body: "Gentle, low-pressure cleaning for roofs, house exteriors, and mildew-prone surfaces (ideal for Florida homes).",
    image: "/images/service-drone-soft-wash.png",
  },
] as const;

function useFluidSwiperGap(): number {
  const [gapPx, setGapPx] = useState(16);

  useLayoutEffect(() => {
    const root = document.documentElement;

    const read = () => {
      const raw = getComputedStyle(root).getPropertyValue("--svc-gap").trim();
      const parsed = Number.parseFloat(raw);
      setGapPx(Number.isFinite(parsed) ? parsed : 16);
    };

    read();
    const ro = new ResizeObserver(read);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  return gapPx;
}

export default function Services() {
  const swiperRef = useRef<SwiperType | null>(null);
  const gapPx = useFluidSwiperGap();

  const slidePrev = useCallback(() => {
    swiperRef.current?.slidePrev();
  }, []);

  const slideNext = useCallback(() => {
    swiperRef.current?.slideNext();
  }, []);

  return (
    <section
      id="solutions"
      className="bg-surface-panel pb-[var(--section-py)] pt-[var(--space-xl)]"
    >
      <Container className="min-w-0 overflow-x-visible">
        <header className="flex w-full flex-col gap-[var(--space-md)] md:flex-row md:items-end md:justify-between">
          <h2
            data-animate="heading"
            className="max-w-[56.9375rem] font-medium leading-[0.95] tracking-[-0.02em] text-foreground [font-size:var(--fs-giant)]"
          >
            Our Services
          </h2>
          <div className="flex shrink-0 gap-[var(--space-3xs)] self-start md:self-auto">
            <button
              type="button"
              aria-label="Previous services"
              onClick={slidePrev}
              className="flex size-[var(--icon-btn)] items-center justify-center rounded-[4px] border border-primary bg-primary text-white hover:brightness-95"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label="Next services"
              onClick={slideNext}
              className="flex size-[var(--icon-btn)] items-center justify-center rounded-[4px] border border-primary bg-primary text-white hover:brightness-95"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </header>

        <Swiper
          className="services-swiper mt-[clamp(3rem,calc(48px+2.05vw),5.5rem)] w-full min-w-0 !overflow-visible !pb-2"
          onSwiper={(instance) => {
            swiperRef.current = instance;
          }}
          slidesPerView="auto"
          spaceBetween={gapPx}
          centeredSlides={false}
          grabCursor
          speed={450}
          resistanceRatio={0.85}
        >
          {SERVICES.map((s) => (
            <SwiperSlide
              key={`${s.title}-${s.image}`}
              className="!h-auto"
              style={{ width: "var(--svc-card-w)" }}
            >
              <article className="grid h-[var(--card-h-short)] w-[var(--svc-card-w)] max-w-full grid-cols-1 grid-rows-[var(--svc-card-img-h)_minmax(0,1fr)_var(--space-3xs)] overflow-hidden rounded-[8px] border border-card-border bg-surface-card">
                <div className="relative min-h-0 overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 90vw, 368px"
                    className="object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-[39%] to-surface-card to-[92%]"
                    aria-hidden
                  />
                </div>
                <div className="flex min-h-0 flex-col justify-end gap-[var(--space-sm)] overflow-hidden px-[var(--space-md)] pb-[var(--space-md)] pt-4">
                  <h3 className="font-medium text-foreground [font-size:var(--fs-xl)] [line-height:var(--lh-snug)]">
                    {s.title}
                  </h3>
                  <p className="min-h-0 shrink text-text-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
                    {s.body}
                  </p>
                </div>
                <div className="min-h-[var(--space-3xs)] bg-primary" aria-hidden />
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden>
      <path
        fill="currentColor"
        d="M6.2 0 0 6l6.2 6 1.4-1.4L3.8 7H14V5H3.8l3.8-3.6L6.2 0Z"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden>
      <path
        fill="currentColor"
        d="m7.8 0 6.2 6-6.2 6-1.4-1.4L10.2 7H0V5h10.2L6.4 1.4 7.8 0Z"
      />
    </svg>
  );
}
