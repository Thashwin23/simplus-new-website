"use client";
import React from "react";
import VideoSection from "../components/philosophy/VideoSection";
import OurPhilosophy from "../components/philosophy/OurPhilosophy";
import OurPolicies from "../components/philosophy/OurPolicies";
import ResourcesAndBlogs from "../components/philosophy/ResourcesAndBlogs";
import CTA from "../components/philosophy/CTA";
import WhoWeAre from "../components/philosophy/WhoWeAre";
import InvestmentApproach from "../components/philosophy/InvestmentApproach";
import OurCommitment from "../components/philosophy/OurCommitment";

export default function Page() {
  return (
    <div>
      <VideoSection />
      <OurPhilosophy />
      <WhoWeAre />
      <OurPolicies />

      <InvestmentApproach />
      <OurCommitment />

      <ResourcesAndBlogs />
      {/* <CTA /> */}
    </div>
  );
}
