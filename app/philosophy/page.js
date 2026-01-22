import React, { Suspense } from "react";
import { client } from "../lib/sanity";
import VideoSection from "../components/philosophy/VideoSection";
import OurPhilosophy from "../components/philosophy/OurPhilosophy";
import OurPolicies from "../components/philosophy/OurPolicies";
import ResourcesAndBlogs from "../components/philosophy/ResourcesAndBlogs";
import WhoWeAre from "../components/philosophy/WhoWeAre";
import InvestmentApproach from "../components/philosophy/InvestmentApproach";
import OurCommitment from "../components/philosophy/OurCommitment";
import ScrollHandler from "../components/philosophy/ScrollHandler";

// Date Formatter
const formatDate = (dateString) => {
  if (!dateString) return { day: "", month: "", year: "" };
  const date = new Date(dateString);
  return {
    day: date.getDate().toString(),
    month: date.toLocaleString("default", { month: "short" }).toUpperCase(),
    year: date.getFullYear().toString(),
  };
};

// Query
const query = `
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    excerpt,
    "slug": slug.current,
    publishedAt,
    mainImage,
    "comments": 0 
  }
`;

export default async function Page() {
  const data = await client.fetch(query, { next: { revalidate: 60 } });

  const formattedResources = data.map((post) => ({
    id: post._id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    comments: post.comments,
    date: formatDate(post.publishedAt),
    image: post.mainImage,
  }));

  return (
    <div>
      <Suspense fallback={null}>
        <ScrollHandler />
      </Suspense>

      {/* <VideoSection /> */}
      <OurPhilosophy />

      <div id="who-we-are">
        <WhoWeAre />
      </div>

      <OurPolicies />

      <div id="investment-approach">
        <InvestmentApproach />
      </div>

      <div id="our-commitment">
        <OurCommitment />
      </div>

      <div id="resources">
        {/* Pass data to component */}
        <ResourcesAndBlogs resources={formattedResources} />
      </div>
    </div>
  );
}
