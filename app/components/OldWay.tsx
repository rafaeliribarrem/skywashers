import Container from "@/app/components/primitives/Container";
import SectionLabel from "@/app/components/primitives/SectionLabel";

const CARDS = [
  {
    title: "Dangerous for Workers and Property",
    body: "Workers on tall ladders and unstable scaffolding face high fall risk, injury liability, and frequent damage to roofs and siding.",
  },
  {
    title: "Slow and Inefficient",
    body: "Multi-day jobs on high or complex structures require constant equip ent setup and teardown with limited reach.",
  },
  {
    title: "Expensive in the Long Run",
    body: "Large crews drive up labor costs, poor results lead to repeated visits, and insurance and workers' comp add significant overhead.",
  },
  {
    title: "Harsh on Surfaces and the Environment",
    body: "High-pressure blasting damages roofs and stucco, pollutes Tampa waterways, and can't keep up with Florida mildew long-term.",
  },
] as const;

export default function OldWay() {
  return (
    <section
      id="about"
      className="bg-surface-panel pb-[var(--section-py)] pt-[var(--section-py)]"
      data-animate="fade"
    >
      <Container>
        <div className="mx-auto flex max-w-[66.5625rem] flex-col items-center gap-[var(--space-sm)] text-center">
          <SectionLabel tone="orange">Old Way of Doing Things</SectionLabel>
          <h2 className="font-medium leading-[1.2] text-foreground [font-size:var(--fs-3xl)]">
            <span className="text-text-mid">
              Traditional pressure washing and window cleaning is
            </span>{" "}
            slow, dangerous, and expensive.
          </h2>
        </div>

        <div
          className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--space-sm)] md:grid-cols-2 xl:grid-cols-4"
          data-animate="fade-stagger"
        >
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="flex h-[var(--card-h-short)] flex-col justify-between rounded-lg border border-card-border bg-surface-card p-[var(--space-md)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                viewBox="0 0 35 35"
                fill="none"
                aria-hidden
                className="shrink-0"
              >
                <path
                  d="M33.5 17.5C33.5 26.3366 26.3366 33.5 17.5 33.5C8.66344 33.5 1.5 26.3366 1.5 17.5C1.5 8.66344 8.66344 1.5 17.5 1.5C26.3366 1.5 33.5 8.66344 33.5 17.5Z"
                  stroke="#FF2A05"
                  strokeWidth="3"
                />
                <path d="M23.7415 11.2582L11.2574 23.7423" stroke="#FF2A05" strokeWidth="3" />
                <path d="M11.2585 11.2582L23.7426 23.7423" stroke="#FF2A05" strokeWidth="3" />
              </svg>
              <div className="flex flex-col gap-[var(--space-sm)] text-left">
                <h3 className="font-medium text-foreground [font-size:var(--fs-xl)] [line-height:var(--lh-snug)]">
                  {card.title}
                </h3>
                <p className="text-text-muted [font-size:var(--fs-base)] [line-height:1.25rem]">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
