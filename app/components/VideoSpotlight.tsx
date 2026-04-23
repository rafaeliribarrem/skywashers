import Image from "next/image";
import Container from "@/app/components/primitives/Container";

export default function VideoSpotlight() {
  return (
    <section
      className="relative z-20 bg-surface-dark py-[clamp(3rem,10vw,8rem)]"
      data-animate="fade"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1/2 bg-background rounded-b-[2rem] md:rounded-b-[3rem]"
      />
      <Container className="relative">
        <div className="relative aspect-[16/9] w-full max-md:aspect-[4/3]">
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#d9d9d9] shadow-[0_20px_60px_rgb(0_0_0_/0.2)]">
            <Image
              src="/images/video-spotlight.png"
              alt="Drone cleaning tall building windows"
              fill
              sizes="(min-width: 1280px) 1520px, 100vw"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-black/15"
              aria-hidden
            />
            <button
              type="button"
              className="absolute top-1/2 left-1/2 flex size-[var(--video-play-btn)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-lg transition hover:brightness-95"
              aria-label="Play video"
            >
              <svg
                width="28"
                height="32"
                viewBox="0 0 28 32"
                className="ml-1"
                aria-hidden
              >
                <path fill="currentColor" d="M0 0v32l28-16L0 0Z" />
              </svg>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
