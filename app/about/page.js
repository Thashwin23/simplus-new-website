"use client";
import React from "react";
import IntroAbout from "../components/about/IntroAbout";
import WhoAreWe from "../components/about/WhoAreWe";
import MissionVision from "../components/about/MisionVision";
import OurTeam from "../components/about/OurTeam";
import FAQ from "../components/about/FAQ";
import CustomerSatisfactionPolicy from "../components/about/CustomerSatisfactionPolicy";

export default function Page() {
  return (
    <div>
      <IntroAbout />
      <WhoAreWe />
      <MissionVision />
      <OurTeam />
      <CustomerSatisfactionPolicy/>
      <FAQ />
    </div>
  );
}
