import React, { useState, useRef, useLayoutEffect } from "react";
import Image from "next/image"; // Make sure to import Image from next/image

/**
 * --- TruncatedContent Component ---
 *
 * This component wraps content, checks if it overflows a specified max-height,
 * and dynamically adds a "Read More" / "Read Less" button only if necessary.
 *
 * @param {React.ReactNode} children - The content to truncate (e.g., <p> tags).
 * @param {string} clampedHeight - The Tailwind CSS max-height class (e.g., "max-h-64").
 */
function TruncatedContent({ children, clampedHeight = "max-h-60" }) {
  // 'isClamped' tracks if the content is in a "clamped" or "expanded" state.
  const [isClamped, setIsClamped] = useState(true);
  // 'isTruncated' tracks if the content *actually* overflows.
  const [isTruncated, setIsTruncated] = useState(false);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    function checkTruncation() {
      const element = contentRef.current;
      if (!element) return;

      // Check if the content's full scroll height is greater than its visible
      // client height (which is constrained by the 'clampedHeight' class).
      const hasOverflow = element.scrollHeight > element.clientHeight;
      setIsTruncated(hasOverflow);
    }

    // Run check after mount and on window resize
    const timer = setTimeout(checkTruncation, 100);
    window.addEventListener("resize", checkTruncation);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkTruncation);
    };
  }, [children, clampedHeight]); // Re-check if content or height prop changes

  const toggleClamped = (e) => {
    e.preventDefault();
    setIsClamped(!isClamped);
  };

  return (
    <div>
      {/* This div applies the dynamic height and overflow styles */}
      <div
        ref={contentRef}
        className={`transition-all duration-300 ease-in-out relative ${
          isClamped ? `${clampedHeight} overflow-hidden` : "max-h-none"
        }`}
      >
        {children}
        {/* Adds a subtle fade at the bottom only when clamped and truncated */}
        {isClamped && isTruncated && (
          <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#D9D9D9] to-transparent" />
        )}
      </div>

      {/* Show the button ONLY if the content is truncated */}
      {isTruncated && (
        <a
          href="#"
          onClick={toggleClamped}
          className="text-[#324CEA] font-medium hover:underline mt-2 inline-block"
        >
          {isClamped ? "Read More." : "Read Less."}
        </a>
      )}
    </div>
  );
}

// --- OurPolicies Component ---

export default function OurPolicies() {
  return (
    <div className=" w-full bg-white max-aboveIpad:p-10 py-16 overflow-hidden relative z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          Our Policies
        </div>

        {/* Policies Grid Container */}
        <div className="w-full mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Card 1: Risk Management (Left Column) */}
          <div className="col-span-1 lg:col-span-5 bg-[#D9D9D9] rounded-xl p-6 h-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Our risk management policy
            </h3>
            {/* Wrapped content in TruncatedContent.
              Adjust "max-h-80" to control the clamped height.
            */}
            <TruncatedContent clampedHeight="max-h-80">
              <div className="space-y-4 text-gray-700">
                <p>
                  Our service standards are based on ethics. As former associate
                  justice of the US Supreme Court, Potter Stewart stated,
                  "Ethics is knowing the difference between what you have a
                  right to do and what is right to do."
                </p>
                <p>
                  For us, the interest of the client comes first and last. Our
                  interest just does not figure anywhere in the equation. We
                  therefore deal with our clients on a platform of ethics,
                  fairness and promptness. All possible help will be given to
                  clients who fit our client profile. We do not hesitate to
                  terminate business relationships with clients who do not fit
                  our client profile. What we look for are long-term,
                  self-disciplined investors. We do not entertain speculators
                  of any sort.
                </p>
                <p>
                  A customer can make a complaint either orally or in writing
                  or by email, or by any other mode the customer chooses.
                </p>
              </div>
            </TruncatedContent>
          </div>

          {/* Right Column Container */}
          <div className="col-span-1 lg:col-span-7 flex flex-col gap-8">
            
            {/* Card 2: Guidance Policy */}
            <div className="w-full bg-[#D9D9D9] rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Our guidance policy
              </h3>
              {/* Adjust "max-h-24" to control the clamped height */}
              <TruncatedContent clampedHeight="max-h-24">
                <p className="text-gray-700">
                  Simplus serves only retail clients and not institutional
                  businesses *. Our primary service is guidance. We provide
                  plans and solutions to help you meet your financial goals,
                  and do not charge for it. Our execution services are
                  limited to liquidating a bad debt, or any other assistance
                  that may be required.
                </p>
              </TruncatedContent>
            </div>

            {/* Card 3: Customer Satisfaction */}
            <div className="w-full bg-[#D9D9D9] rounded-xl p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Our customer satisfaction policy
              </h3>
              {/* Adjust "max-h-24" to control the clamped height */}
              <TruncatedContent clampedHeight="max-h-24">
                <p className="text-gray-700">
                  We have no sales team. We have never had one. We will
                  never have one. We do not solicit business. There never
                  have been and never will be pesky calls from our office to
                  anyone, much less unknown individuals, begging for
                  business. We get references from our existing clients. We
                  will not hesitate to terminate a business relationship if
                  it is not working out.
                </p>
              </TruncatedContent>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}