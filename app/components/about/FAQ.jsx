import React, { useState } from "react";
import Image from "next/image"; // Make sure to import Image from next/image

// Mock data for the FAQs
const faqData = [
  {
    q: "A certain question about the app and how does it work",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl quis tempor aliquam, nunc nisl G-dignissim, nec G-dignissim nunc G-dignissim. Nulla facilisi. Sed G-dignissim, nisl quis tempor aliquam, nunc nisl G-dignissim, nec G-dignissim nunc G-dignissim.",
  },
  {
    q: "A certain question about the app and how does it work",
    a: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper. Aenean ultricies mi vitae est. Mauris placerat eleifend leo.",
  },
  {
    q: "A certain question about the app and how does it work",
    a: "Fusce G-dignissim, nisl quis tempor aliquam, nunc nisl G-dignissim, nec G-dignissim nunc G-dignissim. Nulla facilisi. Sed G-dignissim, nisl quis tempor aliquam, nunc nisl G-dignissim, nec G-dignissim nunc G-dignissim.",
  },
  {
    q: "A certain question about the app and how does it work",
    a: "Donec sed odio dui. Cras justo odio, G-dignissim vel, G-dignissim nec, G-dignissim G-dignissim, G-dignissim. Nulla vitae elit libero, a pharetra augue. G-dignissim G-dignissim G-dignissim. G-dignissim G-dignissim G-dignissim.",
  },
  {
    q: "A" + " certain question about the app and how does it work",
    a: "Integer posuere erat a ante venenatis G-dignissim posuere velit aliquet. Cras justo odio, G-dignissim vel, G-dignissim nec, G-dignissim G-dignissim, G-dignissim. Nulla vitae elit libero, a pharetra augue.",
  },
];

/**
 * A single FAQ item component
 */
const FaqItem = ({ item, isOpen, onToggle }) => {
  return (
    <div className="mb-3 w-full">
      {/* Clickable Header */}
      <button
        onClick={onToggle}
        className="w-full bg-[#D9D9D9] p-6 rounded-lg flex justify-between items-center text-left transition-all duration-300 cursor-pointer"
      >
        <span className="text-gray-800 font-medium">{item.q}</span>
        {/* Icon with rotation transition */}
        <span
          className={`text-2xl text-gray-600 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>

      {/* Expandable Content - Using grid-rows for smooth transition */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-4 mt- bg-gray-50 rounded-lg">
            <p className="text-gray-700">{item.a}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function FAQ() {
  // State to track the currently open FAQ item
  const [openIndex, setOpenIndex] = useState(null);

  // Handles toggling the accordion
  // Sets the new index, or null if the same item is clicked
  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className=" w-full min-h-screen bg-[white] max-aboveIpad:p-10 pt- overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          FAQ
        </div>

        {/* FAQs Section */}
        <div className="mt-12 flex flex-col items-center w-full">
          {faqData.map((item, index) => (
            <FaqItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}