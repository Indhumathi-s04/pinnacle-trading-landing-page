import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  return (
    <header className="bg-white shadow-md fixed w-full z-50">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6 relative">
        {/* Logo & Site Name */}
        <div className="flex items-center space-x-3">
          <img src="/images/logo.png" alt="Pinnacle Trading Logo" className="h-[50px] w-auto" />
          <h1 className="text-2xl md:text-3xl font-bold text-blue-600">Pinnacle Trading</h1>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6">
          {["Home", "About", "Courses", "Services", "Testimonials", "Contact"].map((item) => (
            <li key={item} className="text-lg text-gray-700 hover:text-blue-500 transition">
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu (Scrollable + White Opacity) */}
      <div
        className={`fixed top-16 right-0 w-[180px] max-h-[250px] bg-white bg-opacity-90 backdrop-blur-md transition-all duration-300 ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        } flex flex-col items-center gap-3 pt-4 z-40 rounded-bl-lg shadow-lg overflow-y-auto`}
        style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(0, 0, 0, 0.3) transparent" }}
      >
        <button className="absolute top-3 right-3" onClick={() => setIsOpen(false)}>
          <X size={24} className="text-black" />
        </button>
        <ul className="flex flex-col items-center gap-3 pb-3">
          {["Home", "About", "Courses", "Services", "Testimonials", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-sm text-black hover:text-blue-500 transition"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;