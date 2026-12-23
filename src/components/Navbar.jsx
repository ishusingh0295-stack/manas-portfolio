import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll function - TypeScript types removed
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  // Scroll to top function for home
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav className="bg-black text-white shadow-md fixed w-[90%] max-w-6xl z-50 items-center mt-3 sm:mt-4 md:mt-5 left-1/2 transform -translate-x-1/2 rounded-3xl sm:rounded-4xl">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Left Navigation Items - Hidden on mobile */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 flex-1 justify-start">
            <a
              href="#About"
              onClick={(e) => handleScroll(e, "About")}
              className="hover:text-orange-600 font-medium transition-colors duration-200 text-sm lg:text-base"
            >
              About
            </a>
            <a
              href="#Experience"
              onClick={(e) => handleScroll(e, "Experience")}
              className="hover:text-orange-600 font-medium transition-colors duration-200 text-sm lg:text-base"
            >
              Experience
            </a>
          </div>

          {/* Center Logo/Brand */}
          <div className="font-bold Oswald text-xl sm:text-lg md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
            <a href="#home" onClick={scrollToTop} className="cursor-default">
              Manvinder Singh Dhillon
            </a>
          </div>

          {/* Right Navigation Items - Hidden on mobile */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 flex-1 justify-end">
            <a
              href="#Projects"
              onClick={(e) => handleScroll(e, "Projects")}
              className="hover:text-orange-600 font-medium transition-colors duration-200 text-sm lg:text-base"
            >
              Projects
            </a>
            <a
              href="#Contact"
              onClick={(e) => handleScroll(e, "Contact")}
              className="hover:text-orange-600 font-medium transition-colors duration-200 text-sm lg:text-base"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden ml-auto">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="hover:text-orange-600 transition-colors duration-200 flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9"
            >
              {isOpen ? (
                <X size={24} className="sm:w-7 sm:h-7" />
              ) : (
                <Menu size={24} className="sm:w-7 sm:h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-black text-white border-t border-gray-700 rounded-b-3xl py-3 sm:py-4 space-y-2 sm:space-y-3">
            <a
              href="#About"
              onClick={(e) => handleScroll(e, "About")}
              className="block hover:text-orange-600 font-medium py-2 sm:py-3 px-4 transition-colors duration-200 text-sm sm:text-base"
            >
              About
            </a>
            <a
              href="#Experience"
              onClick={(e) => handleScroll(e, "Experience")}
              className="block hover:text-orange-600 font-medium py-2 sm:py-3 px-4 transition-colors duration-200 text-sm sm:text-base"
            >
              Experience
            </a>
            <a
              href="#Projects"
              onClick={(e) => handleScroll(e, "Projects")}
              className="block hover:text-orange-600 font-medium py-2 sm:py-3 px-4 transition-colors duration-200 text-sm sm:text-base"
            >
              Projects
            </a>
            <a
              href="#Contact"
              onClick={(e) => handleScroll(e, "Contact")}
              className="block hover:text-orange-600 font-medium py-2 sm:py-3 px-4 transition-colors duration-200 text-sm sm:text-base"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
