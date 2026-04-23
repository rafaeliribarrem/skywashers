import Image from "next/image";
import Button from "@/app/components/primitives/Button";
import Container from "@/app/components/primitives/Container";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[min(var(--hero-h),100svh)] min-h-[var(--hero-min-h)] w-full overflow-hidden bg-[#151515]"
    >
      <Image
        src="/images/hero-drone-building-v2.png"
        alt="Tethered cleaning drone spraying water on a commercial building facade"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70"
        aria-hidden
      />

      <div className="absolute inset-x-0 bottom-0 h-[var(--hero-gradient-h)] bg-gradient-to-b from-transparent to-black/70" />

      <div className="relative z-10 flex h-full flex-col justify-end pb-[var(--hero-pb)] pt-[var(--hero-pt)]">
        <Container>
          <div className="max-w-[59.5625rem]">
            <h1
              data-animate="heading"
              className="font-medium leading-[1.1] tracking-[-0.02em] text-white [font-size:var(--fs-hero)]"
            >
              Clean Smarter. Safer. Higher.
            </h1>
            <p className="mt-[var(--space-md)] max-w-[var(--hero-lead-w)] leading-[1.2] text-white/60 [font-size:var(--fs-lg)]">
              Skywashers uses advanced drone technology to clean roofs, windows,
              siding, and commercial buildings — without ladders, scaffolding,
              or risk. Faster results, lower costs, and zero damage to your
              property.
            </p>
            <div className="mt-[var(--space-lg)]">
              <Button variant="primary" href="#contact">
                Get Started
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
