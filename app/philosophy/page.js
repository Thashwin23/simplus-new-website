"use client";

import React, { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation"; // Import hook
import VideoSection from "../components/philosophy/VideoSection";
import OurPhilosophy from "../components/philosophy/OurPhilosophy";
import OurPolicies from "../components/philosophy/OurPolicies";
import ResourcesAndBlogs from "../components/philosophy/ResourcesAndBlogs";
import WhoWeAre from "../components/philosophy/WhoWeAre";
import InvestmentApproach from "../components/philosophy/InvestmentApproach";
import OurCommitment from "../components/philosophy/OurCommitment";

// 1. Create a component to handle the scrolling logic
function ScrollHandler() {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Check if the 'section' param exists
    const section = searchParams.get("section");

    if (section) {
      // Find the element with that ID
      const element = document.getElementById(section);
      if (element) {
        // Scroll to it smoothly
        // Slight timeout ensures DOM is fully painted before scrolling
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [searchParams]);

  return null; // This component renders nothing
}

export default function Page() {
  return (
    <div>
      {/* 2. Wrap ScrollHandler in Suspense (Best practice for searchParams) */}
      <Suspense fallback={null}>
        <ScrollHandler />
      </Suspense>

      <VideoSection />
      <OurPhilosophy />

      {/* 3. Add the ID 'who-we-are' here */}
      <div id="who-we-are">
        <WhoWeAre />
      </div>

      <OurPolicies />
      <InvestmentApproach />
      <OurCommitment />
      <ResourcesAndBlogs />
    </div>
  );
}
