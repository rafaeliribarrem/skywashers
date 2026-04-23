import Image from "next/image";
import Container from "@/app/components/primitives/Container";

const CASES = [
  {
    title: "Residential",
    body: "Roof soft washing, house washing, and window cleaning for Tampa homes and HOAs.",
    image: "/images/usecase-residential.png",
  },
  {
    title: "Commercial",
    body: "Offices, retail, warehouses, and hotels needing fast, non-disruptive exterior maintenance.",
    image: "/images/usecase-commercial.png",
  },
  {
    title: "Industrial",
    body: "Large facades, solar arrays, and hard-to-reach structures.",
    image: "/images/usecase-industrial.png",
  },
  {
    title: "Before/After",
    body: "Heavy mildew on clay tile roofs, streaky high-rise windows, grimy parking garages.",
    image: "/images/usecase-before-after.png",
  },
] as const;

export default function UseCases() {
  return (
    <section className="relative z-10 bg-surface-dark py-[var(--section-py)] text-on-dark">
      <Container>
        <div className="flex flex-col gap-[var(--space-lg)] md:flex-row md:items-start md:justify-between">
          <h2
            data-animate="heading"
            className="max-w-[47.3125rem] font-medium leading-[0.95] tracking-[-0.02em] [font-size:var(--fs-4xl)]"
          >
            Use Cases
          </h2>
          <p className="max-w-[35rem] text-on-dark-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)] md:pt-[var(--space-sm)]">
            Reach Higher. Clean Smarter. Transform Properties Faster —
            Drone-Powered Exterior Cleaning That Leaves the Competition Grounded.
          </p>
        </div>

        <div
          className="mt-[var(--space-lg)] grid grid-cols-1 gap-[var(--space-sm)] md:grid-cols-2 xl:grid-cols-4"
          data-animate="fade-stagger"
        >
          {CASES.map((c) => (
            <article
              key={c.title}
              className="relative h-[var(--card-h-short)] overflow-hidden rounded-lg border border-usecase-border"
            >
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-surface-dark"
                aria-hidden
              />
              <div className="absolute bottom-[var(--space-md)] left-[var(--space-md)] right-[var(--space-md)] flex flex-col gap-[var(--space-sm)]">
                <h3 className="font-medium [font-size:var(--fs-xl)] [line-height:var(--lh-snug)]">
                  {c.title}
                </h3>
                <p className="text-on-dark-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
                  {c.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
