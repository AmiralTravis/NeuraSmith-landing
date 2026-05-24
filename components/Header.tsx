"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Problem", href: "#problem" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Demo", href: "#demo" },
  { label: "Difference", href: "#comparison" },
  { label: "Features", href: "#roadmap" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateActiveSection = () => {
        const sections = navLinks.map((l) => l.href.replace("#", ""));
        for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
            setActiveSection(id);
            break;
        }
        }
    };

    const onScroll = () => {
        setScrolled(window.scrollY > 20);
        updateActiveSection();
    };

    // Also update when hash changes
    const onHashChange = () => {
        const hash = window.location.hash.replace("#", "");
        if (hash) {
        const el = document.getElementById(hash);
        if (el) {
            // Small delay to ensure scroll position settles
            setTimeout(() => updateActiveSection(), 100);
        }
        }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    
    // Initial check
    updateActiveSection();
    
    return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("hashchange", onHashChange);
    };
  }, []);



  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
        // Update URL hash without causing jump
        window.history.pushState(null, "", href);
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };


  // Listen for scroll end to update active section
useEffect(() => {
  let timeoutId: NodeJS.Timeout;
  const onScrollEnd = () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    }, 100);
  };
  
  window.addEventListener("scroll", onScrollEnd);
  return () => {
    window.removeEventListener("scroll", onScrollEnd);
    clearTimeout(timeoutId);
  };
}, []);


  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-3 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100"
        //   : "bg-transparent"
          : "bg-blue-100/70"
      }`}
    >
{/*     <header
  className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300`} > */}
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
        >
          {/* <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">N</span>
          </div> */}
          {/* <Image
            src="/logo.svg"
            alt="NeuraSmith logo"
            width={32}
            height={32}
            className="rounded-lg"
            /> */}
            <img src="/logo.svg" alt="Logo" className="h-20 w-auto mb-0.5" />
          {/* <span className="font-bold text-gray-900 text-lg tracking-tight">
            NeuraSmith
          </span> */}
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => handleNav("#contact")}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Get in touch
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-white border-b border-gray-100`}
      >
        <nav className="flex flex-col px-6 py-4 gap-1">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            onClick={() => handleNav("#contact")}
            className="mt-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center"
          >
            Get in touch
          </button>
        </nav>
      </div>
    </header>
  );
}