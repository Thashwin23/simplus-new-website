import React from "react";

// Data for our cards
const cardData = [
  {
    id: 0,
    title: "Invest Early",
    content:
      "The sooner you start, the more time your money has to grow. Compound interest is a powerful force that works best over long periods.",
  },
  {
    id: 1,
    title: "Invest Regularly",
    content:
      "Consistency is key. By investing a set amount regularly (like dollar-cost averaging), you can build wealth steadily over time.",
  },
  {
    id: 2,
    title: "Invest for Long-Term",
    content:
      "Don't get swayed by short-term market noise. True wealth is built by holding quality investments for many years, allowing them to mature.",
  },
  {
    id: 3,
    title: "Keep it Simple",
    content:
      "Complexity is often the enemy of good returns. A simple, diversified portfolio of low-cost index funds is all most people need.",
  },
  {
    id: 4,
    title: "Do Less",
    content:
      "The more you trade, the more you tend to underperform. Resist the urge to constantly tinker. Often, the best action is no action.",
  },
  {
    id: 5,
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
      <p className="text-base">{content}</p>
    </div>
  );
}

export default function HowWeDo() {
  // We no longer need activeIndex, as the bento grid is static
  // and hover effects are handled by each card.

  return (
    <div className="w-full min-h-screen bg-[#F6F7F8] max-md:p-4 max-aboveIpad:p-10 pt-10 overflow-hidden relative z-10">
      {/* This container has the max-width. */}
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className="p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          How we do it?
        </div>

        {/* This is now a CSS Grid container.
          - 'grid-cols-3' creates a 3-column grid
          - 'gap-4' adds space between all grid items
          - We'll use 'grid-auto-rows' to let content define height,
            but 'row-span' will make some cells taller than others.
        */}
        <div className="w-full mt-20 grid max-lg:grid-cols-1 grid-cols-12 grid-auto-rows-min gap-4">
          {/* Here is the new 3-column bento layout:
            C0 C0 C1
            C2 C3 C3
            C4 C4 C5
          */}

          {/* Card 0: Wide card, 2x1 grid cells */}
          <Card card={cardData[0]} className=" max-lg:col-span-1 col-span-8" />

          {/* Card 1: Small card, 1x1 grid cell */}
          <Card card={cardData[1]} className=" max-lg:col-span-1 col-span-4" />

          {/* Card 2: Small card, 1x1 grid cell */}
          <Card card={cardData[2]} className=" max-lg:col-span-1 col-span-5" />

          {/* Card 3: Wide card, 2x1 grid cells */}
          <Card card={cardData[3]} className=" max-lg:col-span-1 col-span-7" />

          {/* Card 4: Wide card, 2x1 grid cells */}
          <Card card={cardData[4]} className=" max-lg:col-span-1 col-span-4" />

          {/* Card 5: Small card, 1x1 grid cell */}
          <Card card={cardData[5]} className=" max-lg:col-span-1 col-span-8" />
        </div>
      </div>
    </div>
  );
}