// src/components/Header.jsx
import React from "react";
import { IoCall, IoMail } from "react-icons/io5";
import { TiSocialFacebook } from "react-icons/ti";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io";
import { FaInstagramSquare } from "react-icons/fa";
import { useLanguage } from "../components/LanguageContext";

const Header = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="bg-gray-700 shadow-md p-3 sm:p-4 text-white">
      <div className="flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-3 sm:gap-0">

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row sm:space-x-6 text-sm sm:text-base">
          <span className="flex items-center space-x-1">
            <IoCall className="text-[#CD853F] text-[20px]" />
            <span className="text-gray-400 text-[14px]">+012 345 6789</span>
          </span>
          <span className="flex items-center space-x-1">
            <IoMail className="text-[#CD853F] text-[20px]" />
            <span className="text-gray-400 text-[14px]">info@playnest.com</span>
          </span>
        </div>

        {/* Language Selector + Social Icons */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 gap-2 sm:gap-0">
          
          {/* Language Selector */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => toggleLanguage("en")}
              className={`px-2 py-1 rounded text-sm font-medium ${
                language === "en"
                  ? "bg-[#CD853F] text-white"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            >
              English
            </button>
            <button
              onClick={() => toggleLanguage("mr")}
              className={`px-2 py-1 rounded text-sm font-medium ${
                language === "mr"
                  ? "bg-[#CD853F] text-white"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            >
              मराठी
            </button>
          </div>

          {/* Terms & Social Icons */}
          <div className="flex space-x-4">
            <a href="#" className="text-[14px] text-gray-400 hover:underline hover:text-[#CD853F] transition-colors duration-200">
              Terms
            </a>
            <a href="#" className="text-[14px] text-gray-400 hover:underline hover:text-[#CD853F] transition-colors duration-200">
              Privacy
            </a>
          </div>

          <div className="flex space-x-1 mt-2 sm:mt-0">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
              <TiSocialFacebook className="text-[#CD853F] text-2xl hover:bg-white hover:text-[#1877F2] transition-all duration-200 rounded border p-1 border-gray-400" />
            </a>
            <a href="https://x.com/" target="_blank" rel="noopener noreferrer">
              <FaXTwitter className="text-[#CD853F] text-2xl hover:bg-white hover:text-[#000000] transition-all duration-200 rounded border p-1 border-gray-400" />
            </a>
            <a href="https://in.linkedin.com/" target="_blank" rel="noopener noreferrer">
              <IoLogoLinkedin className="text-[#CD853F] text-2xl hover:bg-white hover:text-[#0A66C2] transition-all duration-200 rounded border p-1 border-gray-400" />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <FaInstagramSquare className="text-[#CD853F] text-2xl hover:bg-white hover:text-[#E4405F] transition-all duration-200 rounded border p-1 border-gray-400" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
