"use client";
import React from "react";
import { notFound, useParams } from "next/navigation";
import { philosophyData, philosophySlugs } from "../../lib/phlosophy-content"; // Make sure this path is 100% correct
import Link from "next/link";

// This tells Next.js which slugs to pre-render at build time
// export function generateStaticParams() {
//   return philosophySlugs.map((slug) => ({
//     slug: slug,
//   }));
// }

// This is the page component
// 👇 --- THIS IS THE FIX ---
export default function PhilosophyDetailPage() {
  const { slug } = useParams();
  const philosophy = philosophyData[slug];

  // If the slug doesn't match any data, show a 404 page
  if (!philosophy) {
    notFound();
  }

  const { title, Component } = philosophy;

  return (
    <div className="w-full bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/philosophy" // Link back to the main philosophy page
          className="text-[#324CEA] font-medium hover:underline mb-8 inline-block"
        >
          &larr; Back to Our Philosophy
        </Link>

        <article className="bg-gray-50 rounded-xl p-6 sm:p-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-300">
            {title}
          </h1>

          {/* Render the full, un-truncated content component */}
          <Component />
        </article>
      </div>
    </div>
  );
}

// Optional: Add metadata (like the page title)
// export async function generateMetadata({ params }) {
//   // This function should now receive the correct params
//   const { slug } = params;
//   const philosophy = philosophyData[slug];

//   if (!philosophy) {
//     return { title: "Not Found" };
//   }

//   return {
//     title: `${philosophy.title} | Our Philosophy`,
//   };
// }
