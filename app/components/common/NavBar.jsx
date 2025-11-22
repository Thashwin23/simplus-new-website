"use client"; // Required for useState and onClick events

import React, { useEffect, useState } from "react";
import { CloseCircle, CloseSquare, HambergerMenu } from "iconsax-react";
import { usePathname, useRouter } from "next/navigation";

export default function NavBar() {
  // State to manage whether the mobile menu is open or not
  const [isOpen, setIsOpen] = useState(false);

  // Array of navigation links for easier mapping
  const navLinks = [
    { title: "About", href: "/about" },
    { title: "Philosophy", href: "/philosophy" },
    { title: "Brokerage Structure", href: "/brokerage" },
    { title: "Disclosures", href: "/disclosures" },
  ];

  const router = useRouter();
  let pathname = usePathname();
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    if (pathname == "/") {
      setShowNav(false);
    } else {
      setShowNav(true);
    }
  }, [pathname]);

  return (
    <>
      {showNav && (
        <nav className="bg-white p-2 px-6 flex justify-between items-center fixed top-0 left-0 w-full z-50 shadow-md">
          {/* Logo */}
          <div
            className="w-40 md:w-50 h-16 md:h-20 relative border- shrink-0 cursor-pointer"
            onClick={() => router.push("/")}
          >
            <img
              src={"/assets/common/logo.png"}
              alt="Company Logo"
              className="object-contain w-full h-full"
              onError={(e) => {
                // Fallback placeholder
                e.currentTarget.src =
                  "https://placehold.co/200x80/cccccc/111B22?text=Logo";
              }}
            />
          </div>

          {/* Desktop Nav Bar */}
          <div className="hidden lg:flex w-fit h-full gap-8 lg:gap-15 items-center">
            {navLinks.map((link) => (
              <div
                key={link.title}
                onClick={() => router.push(link.href)}
                className="text-[#111B22] text-md cursor-pointer hover:text-[#324CEA] transition-colors"
              >
                {link.title}
              </div>
            ))}
            <a
              href="#login"
              className="text-white font-medium bg-[#111B22] p-3 rounded-lg cursor-pointer px-6 hover:bg-gray-800 transition-colors"
            >
              Member Login
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#111B22] p-2 rounded-md focus:!outline-none "
            >
              {isOpen ? (
                <CloseCircle size={35} color="black" />
              ) : (
                <HambergerMenu size={35} color="black" />
              )}
            </button>
          </div>

          {/* Mobile Menu (Dropdown) */}
          {isOpen && (
            <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4">
              <div className="flex flex-col items-center gap-4">
                {navLinks.map((link) => (
                  <div
                    key={link.title}
                    href={link.href}
                    className="text-[#111B22] text-lg cursor-pointer hover:bg-gray-100 w-full text-center py-2"
                    onClick={() => {
                      setIsOpen(false);
                      router.push(link.href);
                    }} // Close menu on click
                  >
                    {link.title}
                  </div>
                ))}
                <a
                  href="#login"
                  className="text-white font-medium bg-[#111B22] p-3 rounded-lg cursor-pointer px-6 mt-2 w-11/12 text-center"
                  onClick={() => setIsOpen(false)} // Close menu on click
                >
                  Member Login
                </a>
              </div>
            </div>
          )}
        </nav>
      )}
    </>
  );
}
