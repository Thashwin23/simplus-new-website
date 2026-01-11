"use client";

import React, { useEffect, useState } from "react";
import { CloseCircle, HambergerMenu } from "iconsax-react";
import { usePathname, useRouter } from "next/navigation";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Navigation Links
  const navLinks = [
    { title: "About", href: "/about" },
    { title: "Philosophy", href: "/philosophy" },
    { title: "Brokerage Structure", href: "/brokerage" },
    { title: "Disclosures", href: "/disclosures" },
  ];

  // --- Logic: Handle Scroll & Page Changes ---
  useEffect(() => {
    if (pathname === "/home") {
      const handleScroll = () => {
        // Reduced threshold to 20 for quicker response on mobile
        if (window.scrollY > 20) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }
      };

      handleScroll();
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(true);
    }
  }, [pathname]);

  if (pathname === "/") {
    return null;
  }

  // --- Styles based on state ---
  const navBgClass = isScrolled
    ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
    : "bg-transparent py-5";

  // Icon Color: If menu is OPEN, force White (for Dark Menu).
  // If closed: Dark if scrolled, White if transparent.
  const menuIconColor = isOpen
    ? "text-white"
    : isScrolled
    ? "text-[#111B22]"
    : "text-white";

  const logoSrc = isScrolled
    ? "/assets/common/logo.png"
    : "/assets/common/logo-white.png";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out px-6 md:px-12 flex justify-between items-center ${navBgClass}`}
    >
      {/* --- Logo --- */}
      {/* Added z-50 to keep logo above the mobile menu overlay */}
      <div
        className="w-32 md:w-40 h-12 relative cursor-pointer shrink-0 z-50 transition-transform hover:scale-105"
        onClick={() => {
          setIsOpen(false);
          router.push("/home");
        }}
      >
        <img
          key={isOpen ? "white-logo" : logoSrc} // Force re-render if menu opens
          // If menu is open, force white logo to match Dark Theme
          src={isOpen ? "/assets/common/logo-white.png" : logoSrc}
          alt="Company Logo"
          className="object-contain w-full h-full transition-all duration-300"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/200x80/cccccc/111B22?text=Logo";
          }}
        />
      </div>

      {/* --- Desktop Nav Bar --- */}
      <div className="hidden lg:flex items-center gap-10">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <div
              key={link.title}
              onClick={() => router.push(link.href)}
              className="relative group cursor-pointer"
            >
              <span
                className={`text-lg font-semibold tracking-wide transition-colors duration-300 ${
                  isActive
                    ? "text-[#324CEA]"
                    : isScrolled
                    ? "text-[#111B22] hover:text-[#324CEA]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.title}
              </span>
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-[#324CEA] transition-all duration-300 ease-out ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </div>
          );
        })}

        <a
          href="#login"
          className={`
            px-8 py-2.5 rounded-full text-md font-bold tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5
            ${
              isScrolled
                ? "bg-[#111B22] text-white hover:bg-[#324CEA]"
                : "bg-white text-[#111B22] hover:bg-[#324CEA] hover:text-white"
            }
          `}
        >
          Member Login
        </a>
      </div>

      {/* --- Mobile Menu Button --- */}
      <div className="lg:hidden z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`p-1 rounded-md transition-colors duration-300 ${menuIconColor}`}
        >
          {isOpen ? (
            <CloseCircle size={32} variant="Bold" />
          ) : (
            <HambergerMenu size={32} />
          )}
        </button>
      </div>

      {/* --- Mobile Menu (Dark Theme & Animated) --- */}
      <div
        className={`
          fixed inset-0 w-full h-screen bg-[#111B22] z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)
          ${
            isOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-full invisible"
          }
        `}
      >
        {/* Decorative Blur Blob */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#324CEA]/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#00CE67]/10 rounded-full blur-[80px] pointer-events-none" />

        {navLinks.map((link, i) => (
          <div
            key={link.title}
            // Reduced text size to text-lg/xl for mobile
            className={`text-xl font-medium tracking-wide cursor-pointer transition-all duration-300 transform hover:scale-105 ${
              pathname === link.href
                ? "text-[#324CEA]"
                : "text-gray-300 hover:text-white"
            }`}
            style={{
              transitionDelay: isOpen ? `${i * 100}ms` : "0ms", // Staggered animation
            }}
            onClick={() => {
              setIsOpen(false);
              router.push(link.href);
            }}
          >
            {link.title}
          </div>
        ))}

        <a
          href="#login"
          className="bg-[#324CEA] text-white px-8 py-3 rounded-full text-lg font-bold shadow-[0_10px_20px_rgba(50,76,234,0.2)] mt-6 active:scale-95 transition-transform"
          onClick={() => setIsOpen(false)}
        >
          Member Login
        </a>
      </div>
    </nav>
  );
}
