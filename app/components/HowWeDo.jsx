import React from "react";

// Data for our cards
// "Problem vs Solution" is now the first item (id: 0).
const cardData = [
  {
    id: 0,
    title: "Problem vs Solution",
    content:
      "Problem: Today, the world’s personal financial services industry suffers from a frightening complexity, dangerous lack of ethics, high-pressure selling and grave disregard for investor interest.\n\nSolution: Common investors require ethical quality investment advice that is simple, effective, easily understood and easily remembered.",
  },
  {
    id: 1,
    title: "Invest Early",
    content:
      "The sooner you start, the more time your money has to grow. Compound interest is a powerful force that works best over long periods.",
  },
  {
    id: 2,
    title: "Invest Regularly",
    content:
      "Consistency is key. By investing a set amount regularly (like dollar-cost averaging), you can build wealth steadily over time.",
  },
  {
    id: 3,
    title: "Invest for Long-Term",
    content:
      "Don't get swayed by short-term market noise. True wealth is built by holding quality investments for many years, allowing them to mature.",
  },
  {
    id: 4,
    title: "Keep it Simple",
    content:
      "Complexity is often the enemy of good returns. A simple, diversified portfolio of low-cost index funds is all most people need.",
  },
  {
    id: 5,
    title: "Do Less",
    content:
      "The more you trade, the more you tend to underperform. Resist the urge to constantly tinker. Often, the best action is no action.",
  },
  {
    id: 6,
    title: "Manage your Stupidity",
    content:
      "We are all prone to emotional decisions. Create a solid plan and stick to it to protect yourself from your own worst instincts in panic or greed.",
  },
];

/**
 * Reusable Card Component for the Bento Grid
 * @param {object} card - The card data object
 * @param {string} className - Additional classes for grid layout (e.g., col-span, row-span)
 */
function Card({ card, className = "" }) {
  const { title, content } = card;

  return (
    // The card now fills the height of its grid cell
    // and applies hover animations locally.
    <div
      className={`
        bg-[#C5C6C6] p-6 text-black rounded-xl 
        cursor-pointer
        transition-all duration-300 ease-in-out
        hover:scale-[1.02] hover:shadow-xl
        flex flex-col gap-3 h-full
        ${className} 
      `}
    >
      {/* Title (always visible) */}
      <h3 className="text-xl font-semibold">{title}</h3>

      {/* Content (always visible) */}
      {/* I've added 'whitespace-pre-line' to respect the \n\n in the new card content */}
      <p className="text-base whitespace-pre-line">{content}</p>
    </div>
  );
}

export default function HowWeDo() {
  return (
    <div className="w-full min-h-screen bg-[#F6F7F8] max-md:p-4 max-aboveIpad:p-10 pt-10 overflow-hidden relative z-10">
      {/* This container has the max-width. */}
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className="p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          How we do it?
        </div>

        {/* This is now a 12-column CSS Grid container.
        */}
        <div className="w-full mt-20 grid max-lg:grid-cols-1 grid-cols-12 grid-auto-rows-min gap-4">
          {/* New 7-card layout (layout definitions unchanged, data source is)
            C0 (8) C1 (4)
            C2 (5) C3 (7)
            C4 (4) C5 (4) C6 (4)
          */}

          {/* Card 0: "Problem vs Solution" */}
          <Card card={cardData[0]} className=" max-lg:col-span-1 col-span-8" />

          {/* Card 1: "Invest Early" */}
          <Card card={cardData[1]} className=" max-lg:col-span-1 col-span-4" />

          {/* Card 2: "Invest Regularly" */}
          <Card card={cardData[2]} className=" max-lg:col-span-1 col-span-5" />

          {/* Card 3: "Invest for Long-Term" */}
          <Card card={cardData[3]} className=" max-lg:col-span-1 col-span-7" />

          {/* Card 4: "Keep it Simple" */}
          <Card card={cardData[4]} className=" max-lg:col-span-1 col-span-4" />

          {/* Card 5: "Do Less" */}
          <Card card={cardData[5]} className=" max-lg:col-span-1 col-span-4" />

          {/* Card 6: "Manage your Stupidity" */}
          <Card card={cardData[6]} className=" max-lg:col-span-1 col-span-4" />
        </div>
      </div>
    </div>
  );
}