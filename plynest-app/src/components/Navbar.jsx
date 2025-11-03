// src/components/Navbar.jsx
import React, { useState } from "react";
import Logo from "../assets/icons/logo.png";
import { useLanguage } from "../components/LanguageContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const { language } = useLanguage();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleProducts = () => setIsProductsOpen(!isProductsOpen);

  return (
    <nav className="bg-white shadow sticky top-0 z-50 font-[Poppins]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 lg:py-4">

          {/* Logo */}
          <div className="flex flex-col justify-center lg:flex-row lg:items-center lg:space-x-3">
            <img
              src={Logo}
              alt="Logo"
              className="h-12 w-auto sm:h-14 lg:h-16 mb-1 lg:mb-0"
            />
            <h1 className="text-[#CD853F] font-bold text-2xl sm:text-3xl">
              PLAYNEST
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8 text-gray-700 font-medium text-base text-[18.5px]">
            <a href="/" className="hover:text-[#CD853F] py-2">
              {language === "en" ? "Home" : "मुख्यपृष्ठ"}
            </a>
            <a href="/about" className="hover:text-[#CD853F] py-2">
              {language === "en" ? "About" : "आमच्याबद्दल"}
            </a>

            {/* Products Dropdown */}
            <div className="relative">
              <button
                onClick={toggleProducts}
                className="flex items-center hover:text-[#CD853F] py-2 px-2"
              >
                {language === "en" ? "Products" : "उत्पादने"}
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isProductsOpen && (
                <div className="absolute mt-2 w-44 bg-white shadow-lg rounded-md py-2 font-[Poppins] text-base">
                  <a href="/doors" className="block px-4 py-2 hover:bg-gray-100">
                    {language === "en" ? "Doors" : "दारे"}
                  </a>
                  <a href="/furniture" className="block px-4 py-2 hover:bg-gray-100">
                    {language === "en" ? "Furniture" : "फर्निचर"}
                  </a>
                  <a href="/custom" className="block px-4 py-2 hover:bg-gray-100">
                    {language === "en" ? "Custom Orders" : "सानुकूल ऑर्डर"}
                  </a>
                </div>
              )}
            </div>

            <a href="/service" className="hover:text-[#CD853F] py-2">
              {language === "en" ? "Services" : "सेवा"}
            </a>
            <a href="/gallery" className="hover:text-[#CD853F] py-2">
              {language === "en" ? "Gallery" : "गॅलरी"}
            </a>
            <a href="/contact" className="hover:text-[#CD853F] py-2">
              {language === "en" ? "Contact" : "संपर्क"}
            </a>
          </div>

          {/* Get Quote Button */}
          <a
            href="/quote"
            className="hidden lg:inline-block bg-[#CD853F] text-white py-2 px-5 rounded hover:bg-[#b87333] transition-colors text-base font-medium"
          >
            {language === "en" ? "Get Quote" : "किंमत मिळवा"}
          </a>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Items */}
        {isMenuOpen && (
          <div className="lg:hidden mt-2 space-y-1 pb-4">
            <a href="/" className="block px-4 py-2 hover:bg-gray-100 rounded">
              {language === "en" ? "Home" : "मुख्यपृष्ठ"}
            </a>
            <a href="/about" className="block px-4 py-2 hover:bg-gray-100 rounded">
              {language === "en" ? "About" : "आमच्याबद्दल"}
            </a>
            <button
              onClick={toggleProducts}
              className="w-full flex justify-between items-center px-4 py-2 hover:bg-gray-100 rounded"
            >
              {language === "en" ? "Products" : "उत्पादने"}
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {isProductsOpen && (
              <div className="pl-6 mt-1 space-y-1">
                <a href="/doors" className="block px-4 py-2 hover:bg-gray-100 rounded">
                  {language === "en" ? "Doors" : "दारे"}
                </a>
                <a href="/furniture" className="block px-4 py-2 hover:bg-gray-100 rounded">
                  {language === "en" ? "Furniture" : "फर्निचर"}
                </a>
                <a href="/custom" className="block px-4 py-2 hover:bg-gray-100 rounded">
                  {language === "en" ? "Custom Orders" : "सानुकूल ऑर्डर"}
                </a>
              </div>
            )}
            <a href="/service" className="block px-4 py-2 hover:bg-gray-100 rounded">
              {language === "en" ? "Services" : "सेवा"}
            </a>
            <a href="/gallery" className="block px-4 py-2 hover:bg-gray-100 rounded">
              {language === "en" ? "Gallery" : "गॅलरी"}
            </a>
            <a href="/contact" className="block px-4 py-2 hover:bg-gray-100 rounded">
              {language === "en" ? "Contact" : "संपर्क"}
            </a>
            <a
              href="/quote"
              className="block px-4 py-2 bg-[#CD853F] text-white rounded hover:bg-[#b87333] transition-colors"
            >
              {language === "en" ? "Get Quote" : "किंमत मिळवा"}
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
