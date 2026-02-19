"use client";
import Count from "../components/Count";
import HowWeDo from "../components/HowWeDo";
import Process from "../components/Process";
import IntroCard from "../components/Intro/IntroCard";
import ExpectedReturns from "../components/ExpectedReturn";
import ProcessForMobile from "../components/ProcessForMobile";
import HowWeWork from "../components/HowWeWork";
import PartnerSlider from "../components/LogoPartners";

export default function Home() {
  return (
    <div className="scroll-smooth">
      {/* 1. Intro Section */}
      <section id="intro">
        <IntroCard />
      </section>

      {/* 2. How We Do (Linked from "Back to Home" buttons) */}
      <section id="how-we-do">
        <HowWeDo />
      </section>

      <Count />

      <section id="how-we-work">
        <HowWeWork />
      </section>

      <section id="process">
        <Process />
        <ProcessForMobile />
      </section>

      {/* <PartnerSlider /> */}
    </div>
  );
}
