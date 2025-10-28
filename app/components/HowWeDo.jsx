import React, { useState, useRef } from "react";

// --- Configuration ---
// The "peek" width of the collapsed cards
const peekWidth = "140px";
// How much to overlap. Should be less than peekWidth.
const overlapAmount = "-100px";
// This MUST match the 'duration-500' class
const transitionDuration = 500; 
// --- End Configuration ---

// --- Card Data ---
// We've added a new card with id: 0 at the beginning.
const cards = [
  { id: 0, text: "Problem vs Solution" },
  { id: 1, text: "Invest Early" },
  { id: 2, text: "Invest Regularly" },
  { id: 3, text: "Invest for Long-Term" },
  { id: 4, text: "Keep it Simple" },
  { id: 5, text: "Do Less" },
  { id: 6, text: "Manage your Stupidity" },
];

export default function HowWeDo() {
  // Default to the first card's ID (which is now 0)
  const [activeId, setActiveId] = useState(cards[0].id);
  
  // --- FLICKER FIX ---
  // Use a REF instead of STATE for a synchronous lock
  const isTransitioning = useRef(false);

  // Find the index of the currently active card
  const activeIndex = cards.findIndex((c) => c.id === activeId);

  // --- FIX: Event Delegation with Cooldown ---
  const handleMouseOver = (e) => {
    // --- FLICKER FIX ---
    // If an animation is in progress, ignore all hover events.
    // Reading .current is synchronous.
    if (isTransitioning.current) {
      return;
    }

    // Find the closest parent element that has a 'data-card-id'
    const target = e.target.closest("[data-card-id]");
    
    if (target && target.dataset.cardId) {
      const newActiveId = parseInt(target.dataset.cardId, 10);
      
      if (newActiveId !== activeId) {
        // --- FLICKER FIX ---
        // 1. Lock the hover events (this is synchronous)
        isTransitioning.current = true;
        // 2. Set the new active card immediately
        setActiveId(newActiveId);
        
        // 3. Set a timer to unlock events *after* the animation is done
        setTimeout(() => {
          isTransitioning.current = false;
        }, transitionDuration); 
      }
    }
  };
  
  // We no longer need the onMouseLeave handler

  return (
    <div className="w-full min-h-screen bg-[#F6F7F8] max-aboveIpad:p-10 pt- overflow-hidden relative z-10">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        {/* <div className="p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          How we do it?
        </div> */}

        {/* FIX: Only onMouseOver is needed. onMouseLeave removed. */}
        <div 
          className="w-full h-[400px] mt-0 flex items-center"
          onMouseOver={handleMouseOver}
        >
          {cards.map((card, index) => {
            const isActive = card.id === activeId;

            // --- zIndex Logic ---
            let zIndex;
            if (isActive) {
              zIndex = 10; // Active card is always on top
            } else if (index < activeIndex) {
              zIndex = index; // Cards to the LEFT of active (0, 1, 2...)
            } else {
              zIndex = cards.length - index; // Cards to the RIGHT of active (...5, 4, 3)
            }

            // --- Updated Flex Logic ---
            const flexStyle = isActive
              ? "1 1 auto"
              : `0 0 ${peekWidth}`;

            return (
              <div
                key={card.id}
                // FIX: Add data-card-id for event delegation
                data-card-id={card.id}
                // We remove 'p-8' here and add h-full
                className="bg-[#C5C5C5] text-black text-2xl font-semibold
                           rounded-xl cursor-pointer
                           transition-all duration-500 ease-in-out
                           relative overflow-hidden
                           shadow-lg border-4 border-[#F6F7F8]
                           h-full pr-" // <-- Ensure all cards have full height
                style={{
                  flex: flexStyle, // Use the new flex logic
                  marginLeft: index > 0 ? overlapAmount : 0,
                  position: "relative",
                  zIndex: zIndex,
                }}
              >
                {/* --- Conditional Content --- */}
                {card.id === 0 ? (
                  // --- CARD 0: ProblemVS Content ---
                  <div
                    className="w-full h-full flex flex-col overflow-hidden transition-opacity duration-300"
                    // --- FLICKER FIX ---
                    // Make content invisible to mouse when not active
                    style={{ 
                      opacity: isActive ? 1 : 0,
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                  >
                    {/* Problem Card */}
                    <div className="bg-[#EBEBEB] p-6 text-[#111B22] relative flex-1 overflow-hidden">
                      <div className="font-semibold text-xl">Problem</div>
                      <div className="mt-3 w-full max-w-[70%] text-base text-gray-600 font-normal">
                        Today, the world’s personal financial services industry suffers
                        from a frightening complexity, dangerous lack of ethics,
                        high-pressure selling and grave disregard for investor interest.
                      </div>
                      {/* <img
                        src="/assets/problemvs/bulb1.png"
                        alt="Problem bulb"
                        className="w-32 h-32 object-contain absolute top-2 right-2 rotate-[180deg]"
                        onError={(e) => {
                          e.currentTarget.src = "https://placehold.co/128x128/EBEBEB/111B22?text=Img&rotate=180";
                        }}
                      /> */}
                    </div>
                    {/* Solution Card */}
                    <div className="bg-[#111B22] p-6 text-[#EBEBEB] relative flex-1 overflow-hidden">
                      <div className="font-semibold text-xl">Solution</div>
                      <div className="mt-3 w-full max-w-[70%] text-base font-normal">
                        Common investors require ethical quality investment advice that is
                        simple, effective, easily understood and easily remembered.
                      </div>
                      {/* <img
                        src="/assets/problemvs/bulb2.png"
                        alt="Solution bulb"
                        className="w-36 h-36 object-contain absolute bottom-2 right-2"
                        onError={(e) => {
                          e.currentTarget.src = "https://placehold.co/144x144/111B22/EBEBEB?text=Img";
                        }}
                      /> */}
                    </div>
                  </div>
                ) : (
                  // --- OTHER CARDS (id > 0) ---
                  // Add padding back here for the text cards
                  <div 
                    className="absolute bottom-8 right-0 p-8"
                    // --- FLICKER FIX ---
                    // Make content invisible to mouse when not active
                    style={{
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                  >
                    <span
                      className="transition-opacity duration-300 delay-150  w-full "
                      style={{
                        opacity: isActive ? 1 : 0,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {card.text}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

