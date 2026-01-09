"use client";
import React from "react";
import VideoSection from "../components/philosophy/VideoSection";
import OurPhilosophy from "../components/philosophy/OurPhilosophy";
import OurPolicies from "../components/philosophy/OurPolicies";
import ResourcesAndBlogs from "../components/philosophy/ResourcesAndBlogs";
import CTA from "../components/philosophy/CTA";

export default function Page() {
  return (
    <div>
      <VideoSection />
      <OurPhilosophy />
      <OurPolicies />
      <ResourcesAndBlogs />
      {/* <CTA /> */}
    </div>
  );
}
