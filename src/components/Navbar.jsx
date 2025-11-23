"use client";
import React, { useState, useEffect } from "react";
import { Menu, X, Home, Info, FolderOpen, Newspaper, Mail, Cpu } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home", Icon: Home },
  { name: "About", href: "#about", Icon: Info },
  { name: "Skills", href: "#skills", Icon: Cpu },
  { name: "Projects", href: "#projects", Icon: FolderOpen },
  { name: "Blog", href: "#blog", Icon: Newspaper },
  { name: "Contact", href: "#contact", Icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href));

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2; // middle of viewport
      for (let section of sections) {
        if (section) {
          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection("#" + section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Run once on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", href);
    }
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b-4 border-white bg-gray-900 shadow-[0_4px_0_0_#fff]">
      <nav className="relative max-w-7xl mx-auto flex items-center justify-between py-3 px-6 sm:px-8 text-white z-10">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("#home")}
          className="text-4xl font-extrabold tracking-tighter text-white border-b-4 border-yellow-400 hover:border-orange-500 pb-1"
        >
          Bhanu.dev<span className="text-yellow-400">.</span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-0 text-gray-300 font-bold text-lg">
          {navItems.map((item, i) => {
            const isActive = activeSection === item.href;
            return (
              <li key={i}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  className={`block px-5 py-3 transition-all duration-150 border-l-2 border-r-2 border-transparent hover:bg-gray-800 hover:border-yellow-400 hover:text-white
                    ${isActive ? "text-gray-900 bg-yellow-400 border-x-4 border-yellow-400 shadow-[2px_2px_0_0_#fff]" : "text-white"}
                  `}
                >
                  {item.name}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-900 bg-yellow-400 p-2 border-2 border-white shadow-[2px_2px_0_0_#fff] hover:shadow-[3px_3px_0_0_#fff] transition-all duration-200"
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={28} className="rotate-90 transition duration-300" /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-[70px] left-0 w-full md:hidden bg-gray-900 border-t-4 border-white text-gray-200 transition-all duration-300 ease-out z-40
          ${open ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"}
        `}
      >
        <ul className="flex flex-col space-y-0 text-xl font-bold">
          {navItems.map((item, i) => {
            const isActive = activeSection === item.href;
            const Icon = item.Icon;
            return (
              <li
                key={i}
                className={`border-b-2 border-white transition-all duration-300 ease-out ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
                style={{ transitionDelay: open ? `${i * 75}ms` : "0ms" }}
              >
                <button
                  onClick={() => handleNavClick(item.href)}
                  className={`flex items-center space-x-4 px-6 py-4 transition duration-200
                    ${isActive ? "bg-yellow-400 text-gray-900 border-l-8 border-orange-600" : "hover:bg-gray-800 hover:text-yellow-400 text-white"}
                  `}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
