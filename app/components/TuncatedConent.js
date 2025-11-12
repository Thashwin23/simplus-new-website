"use client"; // This component uses client-side hooks (useRef, useState, useLayoutEffect)

import React, { useState, useRef, useLayoutEffect } from "react";
import Link from "next/link"; // Use Next.js Link for navigation

/**
 * --- TruncatedContent Component ---
 *
 * Wraps content, checks if it overflows, and adds a "Read More" link
 * that navigates to a new page.
 *
 * @param {React.ReactNode} children - The content to truncate.
 * @param {string} clampedHeight - The Tailwind CSS max-height class (e.g., "max-h-64").
 * @param {string} href - The URL to link to for the full content (e.g., "/philosophy/my-post").
 */
export default function TruncatedContent({
  children,
  clampedHeight = "max-h-60",
  href,
}) {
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

  return (
    <div>
      {/* This div applies the height and overflow styles */}
      <div
        ref={contentRef}
        className={`relative ${clampedHeight} overflow-hidden`}
      >
        {children}
        {/* Adds a subtle fade at the bottom only when truncated */}
        {isTruncated && (
          <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#D9D9D9] to-transparent" />
        )}
      </div>

      {/* Show the button ONLY if the content is truncated */}
      {isTruncated && (
        <Link
          href={href}
          className="text-[#324CEA] font-medium hover:underline mt-2 inline-block"
        >
          Read More.
        </Link>
      )}
    </div>
  );
}
