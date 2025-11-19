import React from "react";

// --- 1. Data Structure holding the EXACT, raw client content (as provided) ---
const cardData = [
  {
    id: 0,
    title: "The problem – and our solution",
    // Raw content is now correctly structured using React JSX elements
    rawContent: (
      <div className="space-y-4 text-base">
        <h4 className="text-lg font-bold text-[#324CEA]">The problem</h4>
        <p>
          In much of the world, the personal financial services industry is
          plagued by:
        </p>
        <ul className="list-disc ml-8 space-y-1">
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
          
        <ul className="list-disc ml-8 space-y-1">
          <li> Unlimited wants</li>
          <li>Excessive greed and fear</li>
          <li>Lack of common sense and patience</li>
          <li>Poor decision-making under stress</li>
          <li>Insufficient self-discipline</li>
        </ul>
        <p className="font-semibold text-[#111B22] pt-2">
          The real challenge is to safeguard people’s life savings not only from
          markets and mis-selling, but also from their own behavioural biases.
        </p>
        <h4 className="text-lg font-bold text-[#324CEA] pt-4">Our solution</h4>
        <p>
          We believe that ordinary investors need an ethical, high-quality
          investment philosophy that is:
        </p>
        <ul className="list-disc ml-8 space-y-1">
          <li>Simple</li>
          <li>Effective</li>
          <li>Easy to understand</li>
          <li>Easy to remember</li>
          <li>Practical to implement</li>
          <li className="list-none pt-2 font-semibold">That is what we seek to provide.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 1,
    title: "Suitability – who we are right for",
    // NOTE: Bolded parts must be manually replaced with <strong> tags or split into string parts
    rawContent: (
      <div className="space-y-4 text-sm md:text-base">
        <p className="font-semibold">Our approach is suitable if:</p>

        <ul className="list-disc ml-8 space-y-1">
          <li>
            You place a higher priority on **prudence and capital protection** than
            on chasing the highest possible returns, and
          </li>
          <li>
            You are comfortable with reasonable, long-term, market-linked
            returns rather than promises of fast or guaranteed gains.
          </li>
        </ul>

        <p className="mt-4">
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
      <div className="space-y-4 text-sm md:text-base">
        <p className="font-semibold">We take risk very seriously.</p>
        <p>
          We draw inspiration from the well-known advice often attributed to
          Warren E. Buffett:
        </p>

        <ol className="list-decimal ml-8 font-semibold text-[#324CEA] space-y-1">
          <li> <span className="text-[#111B22]">Never lose your capital.</span></li>
          <li><span className="text-[#111B22]">Never forget rule number one.</span></li>
        </ol>

        <p className="mt-4">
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
      <div className="space-y-4 text-sm md:text-base">
        <p className="font-semibold">Our objective is to:</p>

        <ul className="list-disc ml-8 space-y-1">
          <li>Minimise avoidable risk</li>
          <li>Reduce unnecessary volatility</li>
          <li>
            Keep costs as low as reasonably possible and thereby help you pursue
            sensible, long-term returns aligned with your investment horizon and
            goals.
          </li>
        </ul>

        <p className="mt-4">
          We do not promise the “highest” return. We aim instead for **appropriate
          returns**, achieved through discipline and patience, not prediction and
          speculation.
        </p>
      </div>
    ),
  },
];

/**
 * Reusable Card Component
 */
function Card({ card, className = "" }) {
  const { title, rawContent } = card;

  // Function to safely replace simple markdown bolding with <strong> tags
  // This is used for Card 1 and 3 where content is a mix of JSX and string-based list items/paragraphs
  const renderContent = (content) => {
    // If the content is an array of React elements (JSX), we need to iterate and fix strings within
    if (Array.isArray(content)) {
        return content.map((item, index) => {
            // Check if it's a string element
            if (typeof item === 'string') {
                return <span key={index}>{renderString(item)}</span>;
            } 
            // Check if it's a list item (li) or paragraph (p)
            if (item && item.props && item.type) {
                // Recursively map children if necessary, but for this simple case, we target the text nodes within.
                
                // For list items (li), we target children if they are strings
                if (item.type === 'li' || item.type === 'p') {
                    // Get the text content, process bolding, and wrap it
                    const textContent = item.props.children;
                    if (typeof textContent === 'string') {
                        return React.cloneElement(item, {
                            key: index,
                            children: renderString(textContent)
                        });
                    }
                }
            }
            // Default: return the item unchanged
            return item;
        });
    }

    // This handles the root of the rawContent if it's a <div> wrapper containing strings/lists
    if (React.isValidElement(content)) {
        // We'll iterate through the children of the main wrapper (the <div> in rawContent)
        const children = content.props.children;
        const newChildren = React.Children.map(children, (child, index) => {
            if (React.isValidElement(child)) {
                // If it's a <p> or <ul> element, process its children
                if (child.type === 'p') {
                    const originalText = child.props.children;
                    if (typeof originalText === 'string') {
                        return React.cloneElement(child, {
                            key: index,
                            children: renderString(originalText)
                        });
                    }
                } else if (child.type === 'ul') {
                    // Process each <li> inside the <ul>
                    const listItems = React.Children.map(child.props.children, (li, liIndex) => {
                        if (li && li.type === 'li') {
                            const originalText = li.props.children;
                            if (typeof originalText === 'string') {
                                return React.cloneElement(li, {
                                    key: liIndex,
                                    children: renderString(originalText)
                                });
                            }
                        }
                        return li;
                    });
                    return React.cloneElement(child, {
                        key: index,
                        children: listItems
                    });
                }
            }
            return child;
        });
        
        return React.cloneElement(content, { children: newChildren });
    }

    return content;
  };

  // Core function to replace **text** in a string with <strong>text</strong>
  const renderString = (text) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
    return parts;
  };

  return (
    <div
      className={`
        bg-white text-[#111B22] rounded-xl 
        shadow-xl
        cursor-default
        transition-transform duration-300 ease-in-out
        hover:scale-[1.01] hover:shadow-2xl
        flex flex-col h-full overflow-hidden
        ${className} 
      `}
    >
      {/* --- ENHANCED TITLE SECTION --- */}
      <div className="bg-[#324CEA] p-4 md:p-5">
        <h3 className="text-lg md:text-xl font-extrabold text-white">
          {title}
        </h3>
      </div>
      {/* ------------------------------- */}

      {/* Content Section */}
      <div className="p-4 md:p-6 flex-grow">
        <div className="text-sm md:text-base leading-relaxed">
          {/* Apply content rendering only to cards that contain markdown bolding */}
          {card.id === 1 || card.id === 3 ? renderContent(rawContent) : rawContent}
        </div>
      </div>
    </div>
  );
}

export default function HowWeDo() {
  return (
    <div className="w-full min-h-screen bg-[#F6F7F8] p-4 md:p-10 pt-10 overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto relative">
        {/* Title Section */}
        <div className="p-4 py-2 border-l-4 border-[#324CEA] text-2xl font-extrabold text-[#111B22] mt-10 mb-10">
          How we do it? 
        </div>

        {/* --- RESPONSIVE GRID LAYOUT ---
            Mobile (<1024px): Stacked 1 column for all.
            Desktop (>=1024px): 
              Row 1: Card 0 (Full 12 columns)
              Row 2: Card 1 (4 columns) | Card 2 (4 columns) | Card 3 (4 columns)
        */}
        <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-12 grid-auto-rows-min gap-6">
          
          {/* Card 0: "The problem – and our solution" - Prominent Feature Card */}
          <Card
            card={cardData[0]}
            // On mobile (md: or smaller), it's 1 column. On desktop (lg), it spans 12 columns.
            className="md:col-span-12 bg-gray-50 border-l-8 border-[#324CEA]"
          />

          {/* Cards 1, 2, 3: Suitability, Risk, Return - Equal-width Row */}
          <Card
            card={cardData[1]}
            // On mobile, col-span-1. On desktop (md/lg), col-span-4.
            className="md:col-span-4"
          />

          <Card
            card={cardData[2]}
            className="md:col-span-4"
          />

          <Card
            card={cardData[3]}
            className="md:col-span-4"
          />
        </div>
      </div>
    </div>
  );
}