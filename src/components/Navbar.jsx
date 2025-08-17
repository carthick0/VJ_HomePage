import React, { useState } from "react";
import logo from "../assets/photo.svg"; // update the import path if needed

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Products", href: "#" },
  { name: "Features", href: "#" },
  { name: "Contact", href: "#" },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow px-4 py-3">
      <div className="flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Company Logo"
            className="w-12 h-12 rounded-full border border-gray-300 shadow-sm"
          />
          <span className="font-bold text-xl text-gray-800">VJ Smart Living</span>
        </div>

        
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 font-medium hover:text-sky-400 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        
        <div className="md:hidden">
          <button
            className="text-gray-600 hover:text-sky-500 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              // Close Icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger Icon
              <svg
                width="28"
                height="28"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden mt-3 flex flex-col gap-3 bg-gray-50 rounded-lg p-4 shadow">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 font-medium hover:text-sky-400 transition"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
