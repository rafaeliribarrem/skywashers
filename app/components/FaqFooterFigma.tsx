"use client";

import { Fragment, useCallback } from "react";
import type { MouseEvent } from "react";
import Button from "@/app/components/primitives/Button";
import Container from "@/app/components/primitives/Container";
import { getLenis } from "@/app/lib/lenis-setup";

/** Figma node `26:185` — MCP asset URLs (expire ~7 days; refresh from Figma if needed). */
const FIGMA = {
  iconMinus:
    "https://www.figma.com/api/mcp/asset/f3f2a31e-6bc2-44c2-a763-6163ddf90c67",
  iconPlus:
    "https://www.figma.com/api/mcp/asset/75ecb4d4-3611-4f2c-baff-26dc2ffa96f0",
  selectChevron:
    "https://www.figma.com/api/mcp/asset/5ef93e40-25ea-4660-992a-b6933bc837dc",
} as const;

const FAQS = [
  {
    q: "Adipiscing at euismod quisque netus. Urna malesuada faucibus donec.",
    a: "Enim dolor viverra lorem eget rhoncus facilisis dignissim ut. Lacus morbi ipsum amet gravida cras netus enim aliquam facilisi. Tellus scelerisque nisl ornare sit. Sed eget felis imperdiet sit condimentum at quam. Integer nam nisl at amet quis nec. Vitae sit in lectus maecenas magna. Tempor fringilla eget semper viverra elit mattis sit purus amet. Senectus sit turpis congue sed convallis vivamus pretium.",
  },
  {
    q: "Vestibulum fermentum mi nullam aenean a volutpat leo. Nisl enim ornare sit.",
    a: "Enim dolor viverra lorem eget rhoncus facilisis dignissim ut. Lacus morbi ipsum amet gravida cras netus enim aliquam facilisi. Tellus scelerisque nisl ornare sit. Sed eget felis imperdiet sit condimentum at quam. Integer nam nisl at amet quis nec. Vitae sit in lectus maecenas magna. Tempor fringilla eget semper viverra elit mattis sit purus amet. Senectus sit turpis congue sed convallis vivamus pretium.",
  },
  {
    q: "Risus tempor morbi facilisis porttitor donec. Ultricies ipsum est in parturient.",
    a: "Enim dolor viverra lorem eget rhoncus facilisis dignissim ut. Lacus morbi ipsum amet gravida cras netus enim aliquam facilisi. Tellus scelerisque nisl ornare sit. Sed eget felis imperdiet sit condimentum at quam. Integer nam nisl at amet quis nec. Vitae sit in lectus maecenas magna. Tempor fringilla eget semper viverra elit mattis sit purus amet. Senectus sit turpis congue sed convallis vivamus pretium.",
  },
  {
    q: "Consectetur elit a magna adipiscing ornare. Parturient nulla duis proin lobortis.",
    a: "Enim dolor viverra lorem eget rhoncus facilisis dignissim ut. Lacus morbi ipsum amet gravida cras netus enim aliquam facilisi. Tellus scelerisque nisl ornare sit. Sed eget felis imperdiet sit condimentum at quam. Integer nam nisl at amet quis nec. Vitae sit in lectus maecenas magna. Tempor fringilla eget semper viverra elit mattis sit purus amet. Senectus sit turpis congue sed convallis vivamus pretium.",
  },
  {
    q: "Sed mattis maecenas netus vel tortor sit. Cras id lectus vel amet ac eu. Mi.",
    a: "Enim dolor viverra lorem eget rhoncus facilisis dignissim ut. Lacus morbi ipsum amet gravida cras netus enim aliquam facilisi. Tellus scelerisque nisl ornare sit. Sed eget felis imperdiet sit condimentum at quam. Integer nam nisl at amet quis nec. Vitae sit in lectus maecenas magna. Tempor fringilla eget semper viverra elit mattis sit purus amet. Senectus sit turpis congue sed convallis vivamus pretium.",
  },
  {
    q: "Suspendisse sagittis et cras integer aenean eu leo. Bibendum dui nunc massa.",
    a: "Enim dolor viverra lorem eget rhoncus facilisis dignissim ut. Lacus morbi ipsum amet gravida cras netus enim aliquam facilisi. Tellus scelerisque nisl ornare sit. Sed eget felis imperdiet sit condimentum at quam. Integer nam nisl at amet quis nec. Vitae sit in lectus maecenas magna. Tempor fringilla eget semper viverra elit mattis sit purus amet. Senectus sit turpis congue sed convallis vivamus pretium.",
  },
] as const;

function AccordionIcon() {
  return (
    <span className="relative mt-2 inline-block size-3.5 shrink-0" aria-hidden>
      <img
        src={FIGMA.iconPlus}
        alt=""
        width={14}
        height={14}
        decoding="async"
        className="absolute inset-0 max-h-none max-w-none group-open:hidden"
      />
      <img
        src={FIGMA.iconMinus}
        alt=""
        width={14}
        height={14}
        decoding="async"
        className="absolute inset-0 hidden max-h-none max-w-none group-open:block"
      />
    </span>
  );
}

const inputClass =
  "w-full bg-transparent text-foreground placeholder:text-text-muted focus:outline-none [font-size:var(--fs-base)]";

export default function FaqFooterFigma() {
  const scrollToHash = useCallback((e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    const lenis = getLenis();
    if (!lenis || !hash.startsWith("#")) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target as HTMLElement, { offset: -80 });
  }, []);

  return (
    <section
      id="faq"
      className="relative bg-[#151515]"
      aria-label="FAQ and contact (Figma reference)"
    >
      <div className="pb-[var(--faq-pb)] pt-[var(--faq-pt)]">
        <Container>
          <div className="grid grid-cols-1 gap-[var(--space-xl)] md:grid-cols-12 md:gap-[var(--space-lg)]">
            <div className="md:col-span-5" data-animate="fade">
              <h2 className="font-medium leading-[0.95] tracking-[-0.02em] text-on-dark [font-size:var(--fs-display)]">
                Frequently
                <br />
                Asked
                <br />
                Questions
              </h2>
            </div>

            <div className="flex w-full max-w-[53rem] flex-col gap-[var(--space-lg)] md:col-span-7 md:ml-auto md:justify-self-end">
              {FAQS.map((item, index) => (
                <Fragment key={item.q}>
                  <details className="group" open={index === 0} data-animate="fade">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-[var(--space-sm)] text-on-dark marker:hidden [&::-webkit-details-marker]:hidden">
                      <span className="max-w-[49.8125rem] font-medium [font-size:var(--fs-xl)] [line-height:var(--lh-snug)]">
                        {item.q}
                      </span>
                      <AccordionIcon />
                    </summary>
                    <p className="mt-[var(--space-md)] text-on-dark opacity-60 [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
                      {item.a}
                    </p>
                  </details>
                  {index < FAQS.length - 1 ? (
                    <div className="h-px w-full shrink-0 bg-white/15" aria-hidden />
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Container id="contact" className="relative z-[25] pb-[var(--space-xl)] max-2xl:pb-[var(--section-py)]">
        <div className="isolate grid auto-rows-auto grid-cols-1 gap-[var(--space-xl)] max-[760px]:gap-[clamp(0.75rem,2.5vw,1.5rem)] 2xl:grid-cols-12 2xl:gap-[var(--space-lg)]">
          <div className="order-2 mx-auto flex w-full max-w-[39.5rem] min-w-0 flex-col max-[1024px]:-mt-[325px] max-[760px]:relative max-[760px]:z-30 max-[760px]:translate-y-1/2 2xl:order-none 2xl:col-span-6 2xl:col-start-7 2xl:row-start-1 2xl:justify-center">
            <div className="relative w-full 2xl:z-30">
              <div className="overflow-hidden rounded-[36px] bg-surface-panel p-[var(--form-p)] text-foreground shadow-xl">
                <div className="flex flex-col gap-[var(--space-sm)]">
                  <h3 className="font-medium text-foreground [font-size:var(--fs-xl)] [line-height:var(--lh-snug)]">
                    Sign up for ittis et cras integer.
                  </h3>
                  <p className="text-text-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
                    Scelerisque duis consectetur quam donec sed integer adipiscing est
                    ullamcorper. Purus dolor et risus nec mollis. Feugiat feugiat
                    tincidunt lorem.
                  </p>
                </div>

                <form
                  className="mt-[var(--space-lg)] flex flex-col gap-[var(--space-md)]"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <label className="flex items-center overflow-hidden border-b border-primary px-[var(--space-sm)] py-[var(--space-md)]">
                    <span className="sr-only">Name</span>
                    <input name="name" placeholder="Name" className={inputClass} />
                  </label>
                  <label className="flex items-center overflow-hidden border-b border-primary px-[var(--space-sm)] py-[var(--space-md)]">
                    <span className="sr-only">Company</span>
                    <input name="company" placeholder="Company" className={inputClass} />
                  </label>
                  <div className="grid grid-cols-1 gap-[var(--space-md)] md:grid-cols-2">
                    <label className="flex items-center overflow-hidden border-b border-primary px-[var(--space-sm)] py-[var(--space-md)]">
                      <span className="sr-only">Email</span>
                      <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        className={inputClass}
                      />
                    </label>
                    <label className="flex items-center gap-2.5 overflow-hidden border-b border-primary px-[var(--space-sm)] py-[var(--space-md)] font-[inherit] whitespace-nowrap text-foreground [font-size:var(--fs-base)]">
                      <span className="sr-only">Phone</span>
                      <span className="shrink-0 text-text-muted">+1</span>
                      <input
                        name="phone"
                        type="tel"
                        placeholder="Phone Number"
                        className="min-w-0 flex-1 bg-transparent text-foreground placeholder:text-text-muted focus:outline-none [font-size:var(--fs-base)]"
                      />
                    </label>
                  </div>
                  <label className="relative flex cursor-pointer items-center justify-between overflow-hidden border-b border-primary px-[var(--space-sm)] py-[var(--space-md)]">
                    <span className="text-text-muted [font-size:var(--fs-base)]">Services you would like</span>
                    <select
                      name="services"
                      className="max-w-[55%] cursor-pointer appearance-none bg-transparent pr-8 text-right text-foreground focus:outline-none [font-size:var(--fs-base)]"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      <option>Exterior cleaning</option>
                      <option>Window cleaning</option>
                      <option>Soft wash</option>
                    </select>
                    <img
                      src={FIGMA.selectChevron}
                      alt=""
                      width={12}
                      height={12}
                      decoding="async"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    />
                  </label>
                  <label className="flex cursor-pointer items-center gap-2.5 py-[var(--space-md)] text-text-muted [font-size:var(--fs-base)]">
                    <input type="checkbox" name="news" className="size-3 accent-primary" />
                    Sign up for news and offers from Skywashers
                  </label>
                  <p className="mt-2 text-text-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
                    Scelerisque duis consectetur quam donec sed integer adipiscing est
                    ullamcorper. Purus dolor et risus nec mollis. Feugiat feugiat tincidunt
                    lorem.
                  </p>
                  <Button
                    variant="primary"
                    type="submit"
                    className="flex w-full min-w-0 items-center justify-center rounded-[4px] hover:brightness-95 [height:var(--btn-h-lg)] [font-size:var(--fs-base)] font-medium"
                  >
                    Contact Us
                  </Button>
                </form>
              </div>
            </div>
          </div>

          <div className="order-1 flex min-w-0 flex-col gap-[var(--space-md)] max-2xl:gap-[var(--space-lg)] 2xl:order-none 2xl:col-span-6 2xl:col-start-1 2xl:row-start-1 2xl:gap-0">
            <h2 className="relative mb-0 max-w-full text-balance text-pretty font-medium tracking-[-0.02em] text-on-dark leading-[1.05] [font-size:var(--fs-display)]">
              <span className="block max-w-full [overflow-wrap:anywhere] min-[1536px]:inline">
                The <span className="text-primary">next-gen</span>
              </span>
              <span className="mt-1 block max-w-full [overflow-wrap:anywhere] min-[1536px]:mt-0 min-[1536px]:inline">
                of power washing
              </span>
            </h2>
          </div>
        </div>
      </Container>

      <footer className="relative z-10 mt-[var(--footer-overlap)] min-[1025px]:mt-[calc(var(--footer-overlap)+64px)] max-[760px]:mt-0 text-on-dark">
        <div className="pointer-events-none absolute left-[clamp(1.5rem,calc(8px+10.42vw),12.5rem)] top-0 z-20 w-[clamp(22rem,calc(300px+42.24vw),50.6875rem)] -translate-x-[3%] -translate-y-[30.42%] [scale:clamp(0.88,0.82+0.22vw,1)] max-[760px]:hidden">
          <img
            src="/images/contact-drone.png"
            alt="Sherpa cleaning drone"
            decoding="async"
            className="block h-auto w-full object-contain mix-blend-plus-lighter"
          />
        </div>

        <div className="relative min-h-[var(--footer-band-min-h)] overflow-hidden rounded-t-[36px] bg-black">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[36px]">
            <img
              src="/images/contact-cityscape.png"
              alt=""
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[85%_100%] max-md:object-center"
            />
            {/* Figma `38:44` — legible type over cityscape + subtle brand glow */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-black from-[32%] via-black/75 via-[48%] to-black/35"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 from-0% via-transparent via-[42%] to-transparent"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_115%_75%_at_72%_100%,rgb(0_171_233_/0.2),transparent_58%)]"
              aria-hidden
            />
          </div>

          <Container className="relative z-10 pt-[var(--footer-content-pt)] pb-[var(--footer-content-pb)] max-[760px]:pt-[clamp(15rem,52vw,22rem)]">
            <div className="mb-[clamp(1.5rem,6vw,2.5rem)] hidden w-full max-[760px]:block">
              <img
                src="/images/contact-drone.png"
                alt="Sherpa cleaning drone"
                decoding="async"
                className="block h-auto w-full object-contain mix-blend-plus-lighter"
              />
            </div>
            <nav
              aria-label="Footer navigation"
              className="flex w-full max-w-[25.75rem] flex-col text-left"
            >
              <p className="m-0 font-medium leading-[1.1] text-on-dark [font-size:var(--fs-xl)]">
                Skywashers
              </p>
              <p className="mt-[clamp(0.75rem,calc(8px+1.03vw),2.0625rem)] max-w-[19.875rem] text-on-dark-muted [font-size:var(--fs-base)] [line-height:var(--lh-body)]">
                Enim dolor viverra lorem eget rhoncus facilisis dignissim ut. Lacus morbi.
              </p>
              <div className="mt-[clamp(2.5rem,calc(40px+2.82vw),5.125rem)] grid w-full grid-cols-[minmax(0,11.75rem)_minmax(0,11.75rem)] gap-x-7 gap-y-0 leading-5 text-on-dark-muted [font-size:var(--fs-base)]">
                <div className="flex flex-col gap-4">
                  <a
                    href="#contact"
                    className="opacity-60 hover:opacity-100"
                    onClick={(e) => scrollToHash(e, "#contact")}
                  >
                    Terms of Service
                  </a>
                  <a
                    href="#contact"
                    className="opacity-60 hover:opacity-100"
                    onClick={(e) => scrollToHash(e, "#contact")}
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="#about"
                    className="opacity-60 hover:opacity-100"
                    onClick={(e) => scrollToHash(e, "#about")}
                  >
                    About
                  </a>
                  <a
                    href="#contact"
                    className="opacity-60 hover:opacity-100"
                    onClick={(e) => scrollToHash(e, "#contact")}
                  >
                    Team
                  </a>
                </div>
                <div className="flex flex-col gap-4">
                  <a
                    href="#solutions"
                    className="opacity-60 hover:opacity-100"
                    onClick={(e) => scrollToHash(e, "#solutions")}
                  >
                    Features
                  </a>
                  <a
                    href="#pricing"
                    className="opacity-60 hover:opacity-100"
                    onClick={(e) => scrollToHash(e, "#pricing")}
                  >
                    Pricing
                  </a>
                  <a
                    href="#contact"
                    className="opacity-60 hover:opacity-100"
                    onClick={(e) => scrollToHash(e, "#contact")}
                  >
                    Comparison
                  </a>
                </div>
              </div>
            </nav>
          </Container>
        </div>
      </footer>
    </section>
  );
}
