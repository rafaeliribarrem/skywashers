import type { ReactNode } from "react";
import Container from "@/app/components/primitives/Container";
import SectionLabel from "@/app/components/primitives/SectionLabel";

const STROKE = "#00ABE9";

const HardHatIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g clipPath="url(#hh-clip)">
      <path d="M28 20H4C3.44772 20 3 20.4477 3 21V24C3 24.5523 3.44772 25 4 25H28C28.5523 25 29 24.5523 29 24V21C29 20.4477 28.5523 20 28 20Z" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 20V5C13 4.73478 13.1054 4.48043 13.2929 4.29289C13.4804 4.10536 13.7348 4 14 4H18C18.2652 4 18.5196 4.10536 18.7071 4.29289C18.8946 4.48043 19 4.73478 19 5V20" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 20.0001V17.0001C27.0007 14.6052 26.2198 12.2755 24.7759 10.3649C23.3321 8.45421 21.3041 7.06696 19 6.41382" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 20.0001V17.0001C4.99929 14.6052 5.78018 12.2755 7.22406 10.3649C8.66794 8.45421 10.6959 7.06696 13 6.41382" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="hh-clip"><rect width="32" height="32" fill="white" /></clipPath>
    </defs>
  </svg>
);

const TimerIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g clipPath="url(#timer-clip)">
      <path d="M16 28C22.0751 28 27 23.0751 27 17C27 10.9249 22.0751 6 16 6C9.92487 6 5 10.9249 5 17C5 23.0751 9.92487 28 16 28Z" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 17L21 12" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 2H19" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="timer-clip"><rect width="32" height="32" fill="white" /></clipPath>
    </defs>
  </svg>
);

const MoneyWavyIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g clipPath="url(#money-clip)">
      <path d="M30 23.3489C18.545 28.9451 13.455 18.0551 2 23.6514V8.65137C13.455 3.05512 18.545 13.9451 30 8.34887V23.3489Z" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 19C17.6569 19 19 17.6569 19 16C19 14.3431 17.6569 13 16 13C14.3431 13 13 14.3431 13 16C13 17.6569 14.3431 19 16 19Z" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 12V18" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 14V20" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="money-clip"><rect width="32" height="32" fill="white" /></clipPath>
    </defs>
  </svg>
);

const BuildingIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g clipPath="url(#building-clip)">
      <path d="M3 29H29" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 3V29" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 29V3" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8H14" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 8H20" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 13H14" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 13H20" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 18H14" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 18H20" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 29V23H19V29" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 3H27" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="building-clip"><rect width="32" height="32" fill="white" /></clipPath>
    </defs>
  </svg>
);

const BroomIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g clipPath="url(#broom-clip)">
      <path d="M14 28C12.2166 26.4093 10.9535 24.3186 10.375 22" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 19.0001C24 22.9588 25.6638 26.3751 29 28.0001H7.62501C5.29657 25.5828 3.99701 22.3564 4.00001 19.0001C4.00001 15.4738 5.40376 12.6388 7.68376 10.2951C7.82204 10.1548 7.99866 10.0585 8.19146 10.0183C8.38426 9.97804 8.58466 9.99563 8.76751 10.0688L11.94 11.3538C12.1847 11.4515 12.4463 11.4999 12.7097 11.4961C12.9731 11.4924 13.2332 11.4367 13.475 11.3322C13.7169 11.2276 13.9357 11.0763 14.1189 10.887C14.302 10.6977 14.446 10.474 14.5425 10.2288L17.1675 3.59008C17.6863 2.34008 19.1013 1.67508 20.3713 2.14883C20.6863 2.26591 20.9744 2.44529 21.2185 2.67625C21.4626 2.90722 21.6576 3.18503 21.7919 3.49307C21.9262 3.80112 21.9971 4.13308 22.0002 4.46911C22.0033 4.80515 21.9386 5.13836 21.81 5.44883L19.1413 12.0863C18.9458 12.5785 18.9536 13.1281 19.1629 13.6146C19.3721 14.1011 19.7658 14.4847 20.2575 14.6813L23.375 15.9113C23.5599 15.9861 23.7183 16.1145 23.8296 16.2801C23.941 16.4456 24.0003 16.6406 24 16.8401V19.0001Z" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.49126 13.1963L24.1 20.64" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="broom-clip"><rect width="32" height="32" fill="white" /></clipPath>
    </defs>
  </svg>
);

const LeafIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g clipPath="url(#leaf-clip)">
      <path d="M7.97626 24.0238C1.99001 14.0476 9.97626 4.07133 26.9313 5.06883C27.9288 22.0288 17.9525 30.0101 7.97626 24.0238Z" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 12L5 27" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="leaf-clip"><rect width="32" height="32" fill="white" /></clipPath>
    </defs>
  </svg>
);

const HardHatAltIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M2.20247 9.91176C2.16136 10.3824 2.06064 11.3294 1.98664 11.3529L5.56321 10.4118L7.50565 10.7353L9.66393 11.6471L10.0031 12.4118L10.5272 12.5882L11.5447 12.2059L13.3638 10.4118L14.258 10.1765C14.6999 10.3529 15.6084 10.7118 15.7071 10.7353C15.8058 10.7588 17.4748 12.2353 18.297 12.9706H19.2528L20.0545 14.0294L19.8386 16.6176L20.0545 18.1176L21.3186 18.3529L20.7636 19.4118L23.261 22.9412L24.371 22.8235L25.2652 24.6176L26.6835 24.7647L27.5468 25.8824L27.7934 27H28.8417L30.63 26.1471L31 21.9706L30.63 19.6176L27.3926 15L27.5468 13.7941L22.7369 6.26471L21.0719 6L20.7636 6.70588L21.0719 7.85294L20.5478 7.97059L20.2086 7.26471L10.8047 8.38235L10.2806 7.26471L1.43165 8.38235V8.88235L1 9.26471L2.20247 9.91176Z" stroke={STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Benefit = {
  icon: ReactNode;
  title: string;
  body: string;
  wide?: boolean;
};

const ROW1: Benefit[] = [
  { icon: <HardHatIcon />, title: "Safer", body: "Eliminates falls and ladder accidents for workers and your property." },
  { icon: <TimerIcon />, title: "Faster", body: "Complete jobs in a fraction of the time compared to traditional methods." },
  { icon: <MoneyWavyIcon />, title: "More Affordable", body: "Lower labor and equipment costs mean competitive pricing with premium results." },
  { icon: <BuildingIcon />, title: "Better Access", body: "Reaches high roofs, tall buildings, and tight spaces without scaffolding." },
];

const ROW2: Benefit[] = [
  { icon: <BroomIcon />, title: "Gentler on Surfaces", body: "Soft wash options prevent damage to roofs, siding, and windows.", wide: true },
  { icon: <LeafIcon />, title: "Eco-Friendly", body: "Precise application reduces chemical and water waste.", wide: true },
  { icon: <HardHatAltIcon />, title: "Tampa-Tough", body: "Designed for our humid, coastal environment — removing salt, pollen, and algae effectively.", wide: true },
];

function BenefitTile({ icon, title, body, wide }: Benefit) {
  return (
    <article
      className={`flex min-h-[clamp(12.1875rem,calc(156px+2.05vw),14.5rem)] flex-col justify-between rounded-lg border border-card-border bg-surface-card p-[clamp(1.25rem,calc(20px+1.79vw),1.75rem)] ${
        wide ? "md:col-span-4" : ""
      }`}
    >
      <div className="mb-[clamp(3rem,calc(48px+4.1vw),6.75rem)] shrink-0">{icon}</div>
      <div className="flex flex-col gap-[var(--space-sm)]">
        <h3 className="font-medium text-foreground [font-size:var(--fs-xl)] [line-height:var(--lh-snug)]">
          {title}
        </h3>
        <p className="text-text-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)]">{body}</p>
      </div>
    </article>
  );
}

export default function Benefits() {
  return (
    <section id="pricing" className="bg-background py-[var(--section-py)]">
      <Container>
        <div
          className="mx-auto flex max-w-[37.6875rem] flex-col items-center gap-[var(--space-sm)] text-center"
          data-animate="fade"
        >
          <SectionLabel tone="primary">Benefits</SectionLabel>
          <h2
            data-animate="heading"
            className="font-medium leading-tight text-foreground [font-size:var(--fs-3xl)]"
          >
            The Skywashers Difference
          </h2>
          <p className="text-text-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
            Lorem ipsum dolor sit amet consectetur. Felis sem proin sagittis
            consectetur aliquet hendrerit et. Nibh neque integer dictum aliquet
            morbi ullamcorper odio.
          </p>
        </div>

        <div
          className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--space-sm)] md:grid-cols-2 xl:grid-cols-4"
          data-animate="fade-stagger"
        >
          {ROW1.map((b) => (
            <BenefitTile key={b.title} {...b} />
          ))}
        </div>

        <div
          className="mt-[var(--space-sm)] grid grid-cols-1 gap-[var(--space-sm)] md:grid-cols-12"
          data-animate="fade-stagger"
        >
          {ROW2.map((b) => (
            <BenefitTile key={b.title} {...b} />
          ))}
        </div>
      </Container>
    </section>
  );
}
