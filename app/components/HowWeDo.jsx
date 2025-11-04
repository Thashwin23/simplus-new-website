import React, { useState } from "react";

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
 * Reusable Card Component
 * @param {object} card - The card data object
 * @param {boolean} isActive - Whether this card is the currently active one
 * @param {function} onHover - Function to call when this card is hovered
 */
function Card({ card, isActive, onHover }) {
  const { title, content } = card;

  return (
    <div
      onMouseEnter={onHover}
      className={`
        bg-[#C5C6C6] p-6 text-black rounded-xl relative overflow-hidden 
        cursor-pointer
        transition-all duration-500 ease-in-out
        min-w-0 /* <--- FIX 1: Allows card to shrink and wrap text */
        ${isActive ? "flex-grow-[3]" : "flex-grow-[1]"}
      `}
      // Set a min-height for the active card, but let inactive card be auto
      style={{ minHeight: isActive ? "15rem" : "auto" }}
    >
      {/* Title (always visible) */}
      <h3 className="text-xl font-semibold">{title}</h3>

      {/* Content (conditionally visible) */}
      <div
        // We add 'break-words' to help with wrapping if needed
        className={`
          text-base transition-all duration-300 ease-in-out break-words
          ${isActive ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"}
        `}
      >
        {content}
      </div>
    </div>
  );
}

export default function HowWeDo() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full min-h-screen bg-[#F6F7F8] max-md:p-4 max-aboveIpad:p-10  pt-10 overflow-hidden relative z-10">
      {/* This container has the max-width. */}
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className="p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          How we do it?
        </div>

        <div className="w-full mt-20 flex flex-col gap-4">
          {/* --------------Row 1---------------- */}
          {/* FIX 2: Added 'items-start' to the row */}
          <div className="flex w-full gap-4 items-start">
            <Card
              card={cardData[0]}
              isActive={activeIndex === 0}
              onHover={() => setActiveIndex(0)}
            />
            <Card
              card={cardData[1]}
              isActive={activeIndex === 1}
              onHover={() => setActiveIndex(1)}
            />
          </div>

          {/* --------------Row 2---------------- */}
          {/* FIX 2: Added 'items-start' to the row */}
          <div className="flex w-full gap-4 items-start">
            <Card
              card={cardData[2]}
              isActive={activeIndex === 2}
              onHover={() => setActiveIndex(2)}
            />
            <Card
              card={cardData[3]}
              isActive={activeIndex === 3}
              onHover={() => setActiveIndex(3)}
            />
          </div>

          {/* --------------Row 3---------------- */}
          {/* FIX 2: Added 'items-start' to the row */}
          <div className="flex w-full gap-4 items-start">
            <Card
              card={cardData[4]}
              isActive={activeIndex === 4}
              onHover={() => setActiveIndex(4)}
            />
            <Card
              card={cardData[5]}
              isActive={activeIndex === 5}
              onHover={() => setActiveIndex(5)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}