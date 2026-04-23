"use client";

import Container from "@/app/components/primitives/Container";
import SectionLabel from "@/app/components/primitives/SectionLabel";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState, type KeyboardEvent } from "react";

const QUOTE =
  "“Lorem ipsum dolor sit amet consectetur. Pellentesque ornare nibh augue arcu eleifend non. Lectus velit consequat tincidunt sit. Faucibus tortor augue enim pretium facilisi cursus diam velit. Viverra in pretium ut porta nibh id elit tristique.”";

const TESTIMONIALS = [
  { quote: QUOTE, name: "Christian C.", role: "Founder, Odyssey" },
  { quote: QUOTE, name: "Christian C.", role: "Founder, Odyssey" },
  { quote: QUOTE, name: "Christian C.", role: "Founder, Odyssey" },
  { quote: QUOTE, name: "Christian C.", role: "Founder, Odyssey" },
  { quote: QUOTE, name: "Christian C.", role: "Founder, Odyssey" },
] as const;

function Stars({ active }: { active: boolean }) {
  const h = active ? 14.5 : 12;
  const w = active ? 15 : 12.5;
  return (
    <div className="flex gap-[3px] text-primary" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={w}
          height={h}
          viewBox="0 0 16 15"
          className="shrink-0 transition-[width,height] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]"
        >
          <path
            fill="currentColor"
            d="m8 0 2.2 4.5 5 .7-3.6 3.5.9 5L8 11.9 3.5 13.6l.9-5L.8 5.2l5-.7L8 0Z"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: false,
    skipSnaps: false,
    dragFree: false,
    duration: 35,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const tick = requestAnimationFrame(() => {
      onSelect();
    });
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
    return () => {
      cancelAnimationFrame(tick);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const onCarouselKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        emblaApi?.scrollPrev();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        emblaApi?.scrollNext();
      }
    },
    [emblaApi],
  );

  return (
    <section
      className="bg-[#151515] py-[var(--section-py)]"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
    >
      <Container>
        <div className="text-center" data-animate="fade">
          <SectionLabel tone="primary">Customer Reviews</SectionLabel>
          <h2
            data-animate="heading"
            className="mt-[var(--space-sm)] font-normal leading-[1.17] tracking-[-0.01em] text-on-dark [font-size:var(--fs-3xl)]"
          >
            Don&apos;t Take Our Word For It
          </h2>
        </div>
      </Container>

      <div className="mx-auto mt-[var(--space-xl)] w-full">
        <div
          className="testimonials-embla overflow-hidden py-[var(--space-md)] outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] min-[768px]:py-[var(--space-lg)]"
          ref={emblaRef}
          tabIndex={0}
          role="group"
          aria-label="Review slides"
          onKeyDown={onCarouselKeyDown}
        >
          <div className="testimonials-embla__container flex items-center">
            {TESTIMONIALS.map((item, index) => {
              const active = selectedIndex === index;
              return (
                <div
                  key={`${item.name}-${index}`}
                  className="testimonials-embla__slide flex min-w-0 shrink-0 items-center justify-center"
                >
                  <figure
                    className="testimonial-card w-full max-w-full text-left"
                    data-active={active ? "true" : "false"}
                  >
                    <div className="testimonial-card-content">
                      <Stars active={active} />
                      <blockquote className="testimonial-quote">{item.quote}</blockquote>
                      <figcaption className="testimonial-figcap mt-auto flex items-center">
                        <div
                          className="testimonial-avatar shrink-0 rounded-full bg-white/80"
                          aria-hidden
                        />
                        <div>
                          <p className="testimonial-name text-on-dark">{item.name}</p>
                          <p className="testimonial-role text-on-dark">{item.role}</p>
                        </div>
                      </figcaption>
                    </div>
                  </figure>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
