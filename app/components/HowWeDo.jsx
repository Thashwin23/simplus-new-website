import React from "react";

// --- 1. Data Structure holding the EXACT, raw client content ---
const cardData = [
  {
    id: 0,
    title: "The problem – and our solution",
    // Storing the full, raw text for Card 0 to preserve all formatting
    rawContent: (
      <div>
        <div>The problem</div>
        <p>
          In much of the world, the personal financial services industry is
          plagued by:
        </p>
        <ul className=" list-disc ml-10">
          <li> Frightening complexity</li>
          <li>Conflicts of interest and questionable ethics</li>
          <li>High-pressure selling</li>
          <li>
            A poor understanding of, and at times disregard for, investors’ real
            interests
          </li>
        </ul>
        <p>
          On top of this, human financial behaviour presents its own challenges.
          People often struggle to protect their own savings from:
        </p>
         
        <ul className=" list-disc ml-10">
          <li> Unlimited wants</li>
          <li>Excessive greed and fear</li>
          <li>Lack of common sense and patience</li>
          <li>Poor decision-making under stress</li>
          <li>Insufficient self-discipline</li>
        </ul>
        <p>
          The real challenge is to safeguard people’s life savings not only from
          markets and mis-selling, but also from their own behavioural biases.
        </p>
        <div>Our solution</div>
        <p>
          We believe that ordinary investors need an ethical, high-quality
          investment philosophy that is:
        </p>
        <ul className=" list-disc ml-10">
          <li>Simple</li>
          <li>Effective</li>
          <li>Easy to understand</li>
          <li>Easy to remember</li>
          <li>Practical to implement</li>
          <li>That is what we seek to provide.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 1,
    title: "Suitability – who we are right for",
    rawContent: (
      <div>
        <div>Our approach is suitable if:</div>

        <ul className=" list-disc ml-10">
          <li>
            You place a higher priority on prudence and capital protection than
            on chasing the highest possible returns, and
          </li>
          <li>
            You are comfortable with reasonable, long-term, market-linked
            returns rather than promises of fast or guaranteed gains.
          </li>
        </ul>

        <p>
          You may choose to invest only that portion of your life savings with
          us for which you wish to keep risk moderate and focus on long-term
          financial security. All investments we distribute are subject to
          market risk, and capital loss is possible.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    title: "Risk – how we think about it",
    rawContent: (
      <div>
        <div>We take risk very seriously.</div>
        <p>
            We draw inspiration from the well-known advice often attributed to
          Warren E. Buffett:
        </p>

        <ol className=" list-decimal">
          <li> Never lose your capital.</li>
          <li>Never forget rule number one.</li>
        </ol>

        <p>
          In practice, this does not mean that losses are impossible. All
          market-linked investments can experience periods of loss. What it does
          mean is that we are strongly focused on avoiding unnecessary or
          uncompensated risk.
        </p>
        <p>
          Risk that cannot be reasonably understood, quantified or managed
          should be avoided, because it depends mainly on chance – which is
          under nobody’s control.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    title: "Return – what we aim for",
    rawContent: (
      <div>
        <p>Our objective is to:</p>

        <ul className=" list-disc ml-10">
          <li>Minimise avoidable risk</li>
          <li>Reduce unnecessary volatility</li>
          <li>
            Keep costs as low as reasonably possible and thereby help you pursue
            sensible, long-term returns aligned with your investment horizon and
            goals.
          </li>
        </ul>

        <p>
          We do not promise the “highest” return. We aim instead for appropriate
          returns, achieved through discipline and patience, not prediction and
          speculation.
        </p>
      </div>
    ),
  },
];

// Re-mapping the 5-card layout to 4 cards, dropping the 'Focus' card for a cleaner fit
// Adjusting the layout to fit 4 cards:
// Row 1: Card 0 (Large 9-span) | Card 1 (Small 3-span)
// Row 2: Card 2 (Medium 6-span) | Card 3 (Medium 6-span)

/**
 * Reusable Card Component with enhanced dark design
 * Uses whitespace-pre-wrap to preserve exact client formatting (line breaks, spaces)
 */
function Card({ card, className = "" }) {
  const { title, rawContent } = card;

  return (
    <div
      className={`
        bg-[#111B22] p-6 text-white border border-[#324CEA] rounded-xl 
        cursor-default
        transition-all duration-300 ease-in-out
        hover:shadow-[0_0_20px_rgba(50,76,234,0.7)]
        flex flex-col gap-4 h-full
        ${className} 
      `}
    >
      <h3 className="text-xl font-bold border-b pb-3 border-[#324CEA]">
        {title}
      </h3>

      {/* !!! Critical: Use whitespace-pre-wrap to preserve all formatting and line breaks !!! */}
      <p className="text-base flex-grow leading-relaxed whitespace-pre-wrap">
        {rawContent}
      </p>
    </div>
  );
}

export default function HowWeDo() {
  return (
    <div className="w-full min-h-screen bg-[#F6F7F8] max-md:p-4 max-aboveIpad:p-10 pt-10 overflow-hidden relative z-10">
      <div className="aboveIpad:max-w-7xl mx-auto p-4 relative">
        {/* Title Section */}
        <div className="p-4 py-2 border-l-4 border-[#324CEA] text-2xl font-extrabold text-[#111B22] mt-10">
          How we do it?
        </div>

        {/* 4-Card Bento Grid Layout (12-column grid) */}
        <div className="w-full mt-10 grid max-lg:grid-cols-1 grid-cols-12 grid-auto-rows-min gap-6">
          {/* Card 0: "The problem – and our solution" - Large Feature Card (9 columns) */}
          <Card
            card={cardData[0]}
            className="max-lg:col-span-1 col-span-9 row-span-1 bg-[#1A232E] shadow-xl"
          />

          {/* Card 1: "Suitability – who we are right for" - Small Card (3 columns) */}
          <Card
            card={cardData[1]}
            className="max-lg:col-span-1 col-span-3 row-span-1"
          />

          {/* Card 2: "Risk – how we think about it" - Medium Card (6 columns) */}
          <Card
            card={cardData[2]}
            className="max-lg:col-span-1 col-span-6 row-span-1"
          />

          {/* Card 3: "Return – what we aim for" - Medium Card (6 columns) */}
          <Card
            card={cardData[3]}
            className="max-lg:col-span-1 col-span-6 row-span-1"
          />
        </div>
      </div>
    </div>
  );
}
