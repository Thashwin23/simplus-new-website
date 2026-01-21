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
        // Short timeout ensures the DOM is fully ready before scrolling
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

      {/* <VideoSection /> */}
      <OurPhilosophy />

      {/* ID: Who We Are */}
      <div id="who-we-are">
        <WhoWeAre />
      </div>

      <OurPolicies />

      {/* ID: Investment Approach */}
      <div id="investment-approach">
        <InvestmentApproach />
      </div>

      {/* ID: Our Commitment */}
      <div id="our-commitment">
        <OurCommitment />
      </div>

      {/* --- ADDED ID HERE --- */}
      <div id="resources">
        <ResourcesAndBlogs />
      </div>
    </div>
  );
}
