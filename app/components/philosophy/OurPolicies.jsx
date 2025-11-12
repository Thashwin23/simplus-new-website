"use client";
// 1. Fixed typo: TuncatedConent -> TruncatedContent
import TruncatedContent from "../TuncatedConent";
import React from "react";
import {
  philosophyData,
  philosophySlugs,
  // 2. Fixed typo: phlosophy-content -> philosophy-content
} from "../../lib/phlosophy-content";

/**
 * A helper component to avoid repeating the card JSX.
 * 4. Added 'fillHeight' prop to conditionally grow the card's content.
 */
const PhilosophyCard = ({
  slug,
  title,
  Component,
  fillHeight = false,
  className,
}) => (
  <div key={slug} className="bg-[#D9D9D9] rounded-xl p-6 h-full flex flex-col">
    <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
    <TruncatedContent
      // 5. Conditionally add classes to make TruncatedContent grow
      //    This assumes TruncatedContent is built to be a flex container
      //    internally, which will push its "Read More" to the bottom.
      className={fillHeight ? "flex-grow flex flex-col" : ""}
      // 3. Changed height back to 'max-h-50' as requested
      clampedHeight={className ? className : "max-h-50"}
      href={`/philosophy/${slug}`} // Link to the dynamic page
    >
      {/* Render the content component inside */}
      <Component />
    </TruncatedContent>
  </div>
);

export default function OurPhilosophyPage() {
  // Since the layout is static (1 card, then 2), we get the data manually
  // instead of using .map().
  const card1Slug = philosophySlugs[0];
  const card2Slug = philosophySlugs[1];
  const card3Slug = philosophySlugs[2];

  const card1Data = card1Slug ? philosophyData[card1Slug] : null;
  const card2Data = card2Slug ? philosophyData[card2Slug] : null;
  const card3Data = card3Slug ? philosophyData[card3Slug] : null;

  // Fallback if there aren't 3 philosophies
  if (!card1Data || !card2Data || !card3Data) {
    return (
      <div className="p-10 text-center">
        Error: This layout requires exactly 3 philosophy items.
      </div>
    );
  }

  return (
    <div className="w-full bg-white max-md:p-4 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mb-10">
          Our Philosophy
        </div>

        {/* --- Philosophy Grid Container --- */}
        <div className="w-full mt-16">
          {/* 1. MOBILE LAYOUT (Default) */}
          <div className="grid grid-cols-1 gap-8 md:hidden">
            <PhilosophyCard
              slug={card1Slug}
              title={card1Data.title}
              Component={card1Data.Component}
            />
            <PhilosophyCard
              slug={card2Slug}
              title={card2Data.title}
              Component={card2Data.Component}
            />
            <PhilosophyCard
              slug={card3Slug}
              title={card3Data.title}
              Component={card3Data.Component}
            />
          </div>

          {/* 2. TABLET LAYOUT (md:grid-cols-2) */}
          <div className="hidden md:grid md:grid-cols-2 gap-8 lg:hidden">
            <PhilosophyCard
              slug={card1Slug}
              title={card1Data.title}
              Component={card1Data.Component}
              className="max-h-100"
            />
            <PhilosophyCard
              slug={card2Slug}
              title={card2Data.title}
              Component={card2Data.Component}
            />
            <PhilosophyCard
              slug={card3Slug}
              title={card3Data.title}
              Component={card3Data.Component}
            />
          </div>

          {/* 3. LARGE LAYOUT (Your new 1-column + 2-column request) */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-8">
            {/* Column 1 */}
            <div>
              <PhilosophyCard
                slug={card1Slug}
                title={card1Data.title}
                Component={card1Data.Component}
                // 6. Pass 'fillHeight={true}' ONLY to the first card
                fillHeight={true}
                className="max-h-150"
              />
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-8">
              <PhilosophyCard
                slug={card2Slug}
                title={card2Data.title}
                Component={card2Data.Component}
                // (fillHeight defaults to false)
              />
              <PhilosophyCard
                slug={card3Slug}
                title={card3Data.title}
                Component={card3Data.Component}
                // (fillHeight defaults to false)
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
