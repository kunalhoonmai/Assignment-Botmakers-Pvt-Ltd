import React, { useState } from "react";

const navLinks = [
  { name: "Events",    path: "#events" },
  { name: "Programs",  path: "#programs" },
  { name: "Community", path: "#community" },
  { name: "Ranks",     path: "#ranks" },
];

const Navbar: React.FC = () => {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{ fontFamily: "'Orbitron', sans-serif" }} className="w-full bg-[#1F2937] border-b border-[#2a2a3e]">
      <div className="max-w-8xl mx-auto px-3 py-4 flex items-center justify-between">

        {/* Logo — clicks to home */}
        <a href="#home">
          <img src="/logo.png" alt="Logo" className="h-12 w-auto cursor-pointer" />
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-28">
          {navLinks.map((link) => (
            <li key={link.name} className="relative">
              <a
                href={link.path}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 pb-1 ${
                  active === link.name ? "text-white" : "text-gray-300 hover:text-white"
                }`}
                onClick={() => setActive(link.name)}
              >
                {link.name}
              </a>
              {/* Active underline */}
              {active === link.name && (
                <span className="absolute -bottom-[14px] left-0 w-full h-[3px] bg-red-500 rounded-full" />
              )}
            </li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-5 py-2 text-sm font-semibold text-white border border-white rounded hover:bg-white hover:text-[#1a1a2e] transition-colors duration-200 tracking-wide">
            LOGIN
          </button>
          <button className="px-5 py-2 text-sm font-semibold text-white bg-red-500 rounded hover:bg-red-600 transition-colors duration-200 tracking-wide">
            REGISTER NOW
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a1a2e] px-6 pb-4 flex flex-col gap-4 border-t border-[#2a2a3e]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={() => {
                setActive(link.name);
                setMenuOpen(false);
              }}
              className={`text-sm font-medium text-left tracking-wide py-1 ${
                active === link.name ? "text-white" : "text-gray-300"
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <button className="px-5 py-2 text-sm font-semibold text-white border border-white rounded hover:bg-white hover:text-[#1a1a2e] transition-colors duration-200">
              LOGIN
            </button>
            <button className="px-5 py-2 text-sm font-semibold text-white bg-red-500 rounded hover:bg-red-600 transition-colors duration-200">
              REGISTER NOW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
