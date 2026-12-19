
"use client";

import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Interests", href: "#interests" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#080D0A]/95 backdrop-blur-xl border-b border-[#D8AE63]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Centered Professional Identity */}
        <div className="text-center pt-4 pb-3">
          <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] sm:tracking-[0.35em] text-[#D8AE63]">
            Zoology
            <span className="mx-2 text-white/40">·</span>
            Education
            <span className="mx-2 text-white/40">·</span>
            Web Development
          </p>

          <div className="w-10 h-[2px] bg-[#D8AE63] mx-auto mt-3 rounded-full" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center flex-wrap gap-x-7 xl:gap-x-9 gap-y-3 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm text-gray-300 hover:text-[#D8AE63] transition-colors duration-300
              after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-[2px]
              after:bg-[#D8AE63] after:rounded-full
              hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile & Tablet Menu Button */}
        <div className="lg:hidden flex justify-center pb-4">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex items-center justify-center gap-3 px-6 py-2.5 rounded-full border border-[#D8AE63]/40 text-[#D8AE63] text-sm hover:bg-[#D8AE63]/10 transition duration-300"
          >
            <span className="uppercase tracking-widest">
              {menuOpen ? "Close Menu" : "Explore Menu"}
            </span>

            <span className="text-lg">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation */}
      {menuOpen && (
        <div className="lg:hidden bg-[#080D0A] border-t border-[#D8AE63]/20 px-5 sm:px-8 py-5">
          <div className="max-w-md mx-auto grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-center text-sm text-gray-300 py-3 px-2 rounded-xl border border-transparent hover:border-[#D8AE63]/30 hover:bg-[#183528] hover:text-[#D8AE63] transition duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
