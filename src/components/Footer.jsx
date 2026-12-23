"use client";

import React from "react";
import {
  Instagram,
  Linkedin,
  ArrowUpRight,
  ArrowUp,
  Github,
} from "lucide-react";
import DeveloperPopup from "./DeveloperPopup";

const Footer = () => {
  // Smooth scroll function for footer - TypeScript types removed
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  // Scroll to top function for home
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-[#111] rounded-t-4xl text-white pt-12">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10">
          <h2 className="text-2xl font-semibold text-white mb-6 lg:mb-0">
            Let's Connect there
          </h2>
          <a
            href="#Contact"
            onClick={(e) => handleScroll(e, "Contact")}
            className="group bg-[#fc441b] hover:bg-orange-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition "
          >
            Hire me
            <ArrowUpRight className="w-5 h-5 transform transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>

        <hr className="border-gray-700 mb-10" />

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#fc441b] text-white w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg">
                M
              </div>
              <h3 className="text-lg font-semibold text-white">
                Manvinder Singh Dhillon
              </h3>
            </div>
            <p className="text-gray-400 text-sm mb-4 w-3/4">
              Have an idea or a project in mind? Let's build it together! I
              specialize in IoT, drones, and smart automation — Connect with me and
              let's create something amazing!
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/manvinderdhillon5-arch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className=" hover:text-[#fc441b] w-9 h-9 rounded-full flex items-center justify-center"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.instagram.com/dhillxn_manas/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className=" hover:text-[#fc441b] w-9 h-9 rounded-full flex items-center justify-center"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/manvinder-singh-dhillon-337a75328/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className=" hover:text-[#fc441b] w-9 h-9 rounded-full flex items-center justify-center"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[#fc441b] font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a
                  href="#home"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#About"
                  onClick={(e) => handleScroll(e, "About")}
                  className="hover:text-white"
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#Experience"
                  onClick={(e) => handleScroll(e, "Experience")}
                  className="hover:text-white"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#Projects"
                  onClick={(e) => handleScroll(e, "Projects")}
                  className="hover:text-white"
                >
                  Project
                </a>
              </li>
              <li>
                <a
                  href="#Contact"
                  onClick={(e) => handleScroll(e, "Contact")}
                  className="hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#fc441b] font-semibold mb-4">Contact Me</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a
                  href="tel:+9084502605"
                  className="hover:text-white transition"
                >
                  +9084502605
                </a>
              </li>
              <li>
                <a
                  href="https://www.iotsolvez.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  www.iotsolvez.xyz
                </a>
              </li>
              <li>
                <a
                  href="mailto:manvinderdhillon5@gmail.com"
                  className="hover:text-white transition"
                >
                  manvinderdhillon5@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-10 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            Copyright © 2025 <span className="text-[#fc441b]">Manvinder Singh Dhillon</span>. All
            Rights Reserved.
          </p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <DeveloperPopup />
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-gray-300 transition-colors cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
