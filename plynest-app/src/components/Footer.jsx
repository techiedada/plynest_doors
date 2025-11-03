import React from "react";
import { useLanguage } from "../components/LanguageContext";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const { language } = useLanguage();

  return (
    <footer
      className="bg-[#111827] text-gray-300 mt-12 pt-12 font-[Poppins]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* ===== Column 1 ===== */}
          <div>
            <h3 className="text-white text-2xl font-semibold mb-5 tracking-wide">
              {language === "en" ? "PlayNest Furniture" : "प्लेनेस्ट फर्निचर"}
            </h3>

            <p className="mb-3 flex items-center text-gray-400 text-sm">
              <FaMapMarkerAlt className="text-[#CD853F] mr-3" />
              123 Furniture Street, Pune, MH
            </p>
            <p className="mb-3 flex items-center text-gray-400 text-sm">
              <FaPhoneAlt className="text-[#CD853F] mr-3" />
              +012 345 67890
            </p>
            <p className="mb-6 flex items-center text-gray-400 text-sm">
              <FaEnvelope className="text-[#CD853F] mr-3" />
              info@playnest.com
            </p>

            {/* Social Links */}
            <div className="flex space-x-3">
              {[
                {
                  icon: <FaFacebookF />,
                  link: "https://www.facebook.com/",
                },
                {
                  icon: <FaXTwitter />,
                  link: "https://x.com/",
                },
                {
                  icon: <FaInstagram />,
                  link: "https://www.instagram.com/",
                },
                {
                  icon: <FaLinkedinIn />,
                  link: "https://in.linkedin.com/",
                },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#CD853F] w-9 h-9 flex items-center justify-center border border-gray-600 rounded-full hover:bg-[#CD853F] hover:text-white hover:scale-105 transition-transform duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ===== Column 2 ===== */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4 uppercase tracking-wide">
              {language === "en" ? "Our Products" : "आमची उत्पादने"}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="doors.html" className="hover:text-[#CD853F] transition text-gray-400">
                  {language === "en" ? "Wooden Doors" : "लाकडी दारे"}
                </a>
              </li>
              <li>
                <a
                  href="furniture.html"
                  className="hover:text-[#CD853F] transition text-gray-400"
                >
                  {language === "en" ? "Home Furniture" : "घरगुती फर्निचर"}
                </a>
              </li>
              <li>
                <a href="custom.html" className="hover:text-[#CD853F] transition text-gray-400">
                  {language === "en" ? "Custom Orders" : "सानुकूल ऑर्डर"}
                </a>
              </li>
            </ul>
          </div>

          {/* ===== Column 3 ===== */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4 uppercase tracking-wide text-gray-400">
              {language === "en" ? "Quick Links" : "द्रुत दुवे"}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="about.html" className="hover:text-[#CD853F] transition text-gray-400">
                  {language === "en" ? "About Us" : "आमच्याबद्दल"}
                </a>
              </li>
              <li>
                <a
                  href="contact.html"
                  className="hover:text-[#CD853F] transition text-gray-400"
                >
                  {language === "en" ? "Contact Us" : "संपर्क साधा"}
                </a>
              </li>
              <li>
                <a href="gallery.html" className="hover:text-[#CD853F] transition text-gray-400">
                  {language === "en" ? "Gallery" : "गॅलरी"}
                </a>
              </li>
            </ul>
          </div>

          {/* ===== Column 4 ===== */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4 uppercase tracking-wide">
              {language === "en" ? "Newsletter" : "बातमीपत्र"}
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-gray-400">
              {language === "en"
                ? "Subscribe to our newsletter for updates on new products and offers."
                : "नवीन उत्पादने आणि ऑफर बद्दल अद्यतने मिळवण्यासाठी आमच्या बातमीपत्रासाठी सदस्यता घ्या."}
            </p>

            <div className="relative max-w-xs">
              <input
                type="email"
                placeholder={
                  language === "en" ? "Enter your email" : "आपला ईमेल टाका"
                }
                className="w-full py-3 pl-4 pr-28 bg-transparent border border-gray-600 rounded-md text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#CD853F] text-sm"
              />
              <button className="absolute top-1/2 right-2 -translate-y-1/2 bg-[#CD853F] hover:bg-[#b17335] text-white px-4 py-2 rounded-md transition text-sm">
                {language === "en" ? "Subscribe" : "सदस्यता घ्या"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-12 py-5 text-center text-xs sm:text-sm text-gray-500">
        <p>
          {language === "en" ? (
            <>
              ©{" "}
              <span className="text-[#CD853F] font-medium">
                PlayNest Furniture
              </span>
              , All Rights Reserved. | Designed by{" "}
              <a
                href="https://htmlcodex.com"
                className="text-[#CD853F] hover:underline"
              >
                HTML Codex
              </a>
            </>
          ) : (
            <>
              ©{" "}
              <span className="text-[#CD853F] font-medium">
                प्लेनेस्ट फर्निचर
              </span>
              , सर्व हक्क राखीव. |{" "}
              <a
                href="https://htmlcodex.com"
                className="text-[#CD853F] hover:underline"
              >
                HTML Codex
              </a>{" "}
              द्वारे डिझाइन केलेले
            </>
          )}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
