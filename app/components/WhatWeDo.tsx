import Image from "next/image";
import Container from "@/app/components/primitives/Container";
import SectionLabel from "@/app/components/primitives/SectionLabel";

export default function WhatWeDo() {
  return (
    <section className="bg-surface-panel py-[var(--section-py)]" data-animate="fade">
      <Container>
        <div className="grid grid-cols-1 items-start gap-[var(--space-xl)] md:grid-cols-[minmax(0,var(--ww-text-w))_minmax(0,1fr)] md:gap-[var(--space-lg)]">
          <div className="flex w-full min-w-0 flex-col gap-[var(--space-sm)] md:pt-[clamp(3rem,calc(48px+4.1vw),6.75rem)]">
            <SectionLabel tone="primary" className="uppercase tracking-[0.06em]">
              What We Do
            </SectionLabel>
            <h2
              data-animate="heading"
              className="font-normal leading-tight tracking-[-0.01em] text-foreground [font-size:var(--fs-3xl)]"
            >
              We revolutionize exterior cleaning with the Lucidbots Sherpa drone.
            </h2>
            <p className="max-w-[37.6875rem] text-foreground/60 [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
              Our FAA Part 107 certified pilots operate a tethered drone that
              delivers precise high-pressure washing (up to 8 GPM at 3,500 PSI)
              and gentle soft washing from the ground — reaching heights and
              angles that traditional crews can&apos;t safely access. No more
              risky climbs. Just spotless results, faster and safer.
            </p>
          </div>

          <div className="relative mx-auto aspect-[1093/509] w-full min-h-0 shrink-0 md:mx-0 md:w-[calc(100%+var(--container-pad))]">
            <Image
              src="/images/whatwedo-composite.png"
              alt="Sherpa drone against a blue sky"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-contain object-right"
              priority={false}
              unoptimized
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
