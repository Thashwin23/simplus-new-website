"use client";

import React, { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import VideoSection from "../components/philosophy/VideoSection";
import OurPhilosophy from "../components/philosophy/OurPhilosophy";
import OurPolicies from "../components/philosophy/OurPolicies";
import ResourcesAndBlogs from "../components/philosophy/ResourcesAndBlogs";
import WhoWeAre from "../components/philosophy/WhoWeAre";
import InvestmentApproach from "../components/philosophy/InvestmentApproach";
import OurCommitment from "../components/philosophy/OurCommitment";

// Scroll Handler
function ScrollHandler() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const section = searchParams.get("section");
    if (section) {
      const element = document.getElementById(section);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [searchParams]);

  return null;
}

export default function Page() {
  return (
    <div>
      <Suspense fallback={null}>
        <ScrollHandler />
      </Suspense>

      <VideoSection />
      <OurPhilosophy />

      {/* ID: Who We Are (from Home > IntroCard) */}
      <div id="who-we-are">
        <WhoWeAre />
      </div>

      <OurPolicies />

      {/* ID: Investment Approach (from Home > HowWeDo > Suitability, Risk, Return) */}
      <div id="investment-approach">
        <InvestmentApproach />
      </div>

      {/* ID: Our Commitment (from Home > HowWeDo > Our Agenda) */}
      <div id="our-commitment">
        <OurCommitment />
      </div>

      <ResourcesAndBlogs />
    </div>
  );
}
