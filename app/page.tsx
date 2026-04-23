import Benefits from "@/app/components/Benefits";
import FaqFooterFigma from "@/app/components/FaqFooterFigma";
import Hero from "@/app/components/Hero";
import Navbar from "@/app/components/Navbar";
import OldWay from "@/app/components/OldWay";
import Services from "@/app/components/Services";
import Testimonials from "@/app/components/Testimonials";
import UseCases from "@/app/components/UseCases";
import VideoSpotlight from "@/app/components/VideoSpotlight";
import WhatWeDo from "@/app/components/WhatWeDo";

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <Navbar />
      <Hero />
      <div className="relative z-10 -mt-[var(--panel-overlap)] overflow-x-clip rounded-t-[36px] bg-surface-panel">
        <OldWay />
        <WhatWeDo />
      </div>
      <Services />
      <Benefits />
      <VideoSpotlight />
      <UseCases />
      <Testimonials />
      <FaqFooterFigma />
    </main>
  );
}
