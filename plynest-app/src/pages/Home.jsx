import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import Carousel1 from "../assets/images/other_images/carousel-1.jpg";
import Carousel2 from "../assets/images/other_images/carousel-2.jpg";

import Door1 from "../assets/images/doors/door7.jpg";
import Door2 from "../assets/images/doors/door2.jpg";

import ProdDoor1 from "../assets/images/doors/door_img1.jpg";
import ProdDoor2 from "../assets/images/doors/door2.jpg";
import ProdDoor3 from "../assets/images/doors/door4.jpg";

import { useLanguage } from "../components/LanguageContext";

// =======================
// Product Categories Section
// =======================
const ProductCategories = ({ language }) => {
  const products = [
    {
      img: ProdDoor1,
      titleEn: "Wooden Doors",
      titleMr: "लाकडी दारे",
      descEn:
        "High-quality wooden doors with modern designs, security features, and durability for your home.",
      descMr:
        "आधुनिक डिझाइन, सुरक्षा वैशिष्ट्ये आणि टिकाऊपणा असलेली उच्च-गुणवत्तेची लाकडी दारे आपल्या घरासाठी.",
      link: "doors.html",
      btnEn: "View Doors",
      btnMr: "दारे पहा",
    },
    {
      img: ProdDoor2,
      titleEn: "Home Furniture",
      titleMr: "घरगुती फर्निचर",
      descEn:
        "Complete furniture solutions including bedroom sets, living room furniture, dining tables and more.",
      descMr:
        "बेडरूम सेट, लिव्हिंग रूम फर्निचर, डायनिंग टेबल आणि अधिक समाविष्ट असलेली संपूर्ण फर्निचर उपाय.",
      link: "furniture.html",
      btnEn: "View Furniture",
      btnMr: "फर्निचर पहा",
    },
    {
      img: ProdDoor3,
      titleEn: "Custom Orders",
      titleMr: "सानुकूल ऑर्डर",
      descEn:
        "Tailor-made furniture solutions designed specifically for your space, style and requirements.",
      descMr:
        "आपल्या जागा, शैली आणि गरजांसाठी विशेषतः डिझाइन केलेली सानुकूल फर्निचर उपाय.",
      link: "custom.html",
      btnEn: "Custom Orders",
      btnMr: "सानुकूल ऑर्डर",
    },
  ];

  return (
    <section id="products" className="container-xxl py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-12 max-w-xl">
          <h4 className="text-[#CD853F] font-semibold text-lg mb-2">
            {language === "en" ? "Our Products" : "आमची उत्पादने"}
          </h4>
          <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold">
            {language === "en"
              ? "Premium Wooden Furniture & Doors"
              : "प्रीमियम लाकडी फर्निचर आणि दारे"}
          </h1>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-lg shadow-lg p-6 flex flex-col items-center text-center transition-transform hover:scale-105"
            >
              <img
                src={product.img}
                alt={language === "en" ? product.titleEn : product.titleMr}
                className="w-56 h-40 object-cover rounded mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">
                {language === "en" ? product.titleEn : product.titleMr}
              </h3>
              <p className="text-gray-700 mb-4 text-sm sm:text-base">
                {language === "en" ? product.descEn : product.descMr}
              </p>
              <a
                href={product.link}
                className="bg-[#CD853F] text-white py-2 px-6 rounded hover:bg-[#a66a2f] transition-colors"
              >
                {language === "en" ? product.btnEn : product.btnMr}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// =======================
// Auto Increment Counter (Scroll वर सुरू होणारा)
// =======================
const ExperienceCounter = ({ language }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let start = 0;
          const end = 25;
          const duration = 2000; // 2 seconds
          const incrementTime = 30; // every 30ms
          const totalIncrements = duration / incrementTime;
          const incrementValue = end / totalIncrements;

          const timer = setInterval(() => {
            start += incrementValue;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.ceil(start));
            }
          }, incrementTime);
        }
      },
      { threshold: 0.5 } // trigger when 50% visible
    );

    if (counterRef.current) observer.observe(counterRef.current);

    return () => {
      if (counterRef.current) observer.unobserve(counterRef.current);
    };
  }, [hasAnimated]);

  return (
    <div ref={counterRef} className="flex items-center gap-4 mb-6">
      <div className="flex-shrink-0 w-24 h-24 border-4 border-[#CD853F] rounded-full flex items-center justify-center">
        <h1 className="text-4xl font-bold text-[#CD853F] transition-all duration-300">
          {count}
        </h1>
      </div>
      <div className="flex flex-col">
        {language === "en" ? (
          <>
            <h3 className="text-lg font-semibold">Years</h3>
            <h3 className="text-lg font-semibold">Of Quality</h3>
            <h3 className="text-lg font-semibold">Craftsmanship</h3>
          </>
        ) : (
          <>
            <h3 className="text-lg font-semibold">वर्षे</h3>
            <h3 className="text-lg font-semibold">गुणवत्तेची</h3>
            <h3 className="text-lg font-semibold">कारागिरी</h3>
          </>
        )}
      </div>
    </div>
  );
};

// =======================
// Home Page Component
// =======================
const Home = () => {
  const { language } = useLanguage();

  const slides = [
    {
      img: Carousel1,
      titleEn: "Premium Quality Wooden Furniture by PlayNest",
      titleMr: "प्लेनेस्टकडून प्रीमियम क्वालिटीची लाकडी फर्निचर",
      descEn:
        "Stylish doors, beautiful world. Modern designs, secure entry. Every door in your home is special. Playnest - doors leading to a beautiful world.",
      descMr:
        "शैलीची दारे, सुंदर जग. आधुनिक डिझाइन, सुरक्षित प्रवेश. घरातील प्रत्येक दार विशेष. प्लेनेस्ट - सुंदर जगाकडे नेणारे दार.",
      btnEn: "View Products",
      btnMr: "उत्पादने पहा",
    },
    {
      img: Carousel2,
      titleEn: "Custom Furniture Solutions",
      titleMr: "सानुकूल फर्निचर उपाय",
      descEn:
        "Design your dream furniture with our expert craftsmen. Tailored to your space, style and budget requirements.",
      descMr:
        "आमच्या तज्ञ कारागिरांसोबत आपल्या स्वप्नांचे फर्निचर डिझाइन करा. आपल्या जागा, शैली आणि बजेट गरजांनुसार तयार केलेले.",
      btnEn: "Custom Orders",
      btnMr: "सानुकूल ऑर्डर",
    },
  ];

  return (
    <>
      {/* Carousel Section */}
      <section className="w-full relative">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="w-full h-[500px] sm:h-[600px] md:h-[700px]"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                <img
                  src={slide.img}
                  alt={language === "en" ? slide.titleEn : slide.titleMr}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center">
                  <div className="container mx-auto px-4 max-w-2xl">
                    <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                      {language === "en" ? slide.titleEn : slide.titleMr}
                    </h1>
                    <p className="text-white text-lg sm:text-xl mb-4">
                      {language === "en" ? slide.descEn : slide.descMr}
                    </p>
                    <a
                      href="#products"
                      className="bg-[#CD853F] hover:bg-[#a66a2f] text-white py-3 px-5 rounded transition"
                    >
                      {language === "en" ? slide.btnEn : slide.btnMr}
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Product Categories */}
      <ProductCategories language={language} />

      {/* About Section */}
      <section className="container-xxl py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:gap-12 gap-8 items-center">
            {/* Images */}
            <div className="lg:w-1/2 relative h-[320px] lg:h-[380px]">
              <img
                src={Door1}
                alt="Our Workshop"
                className="absolute top-0 left-0 w-2/3 h-full object-cover rounded-lg shadow-lg"
              />
              <img
                src={Door2}
                alt="Craftsmanship"
                className="absolute top-1/4 left-1/4 w-2/3 h-full object-cover rounded-lg shadow-lg border-4 border-white"
              />
            </div>

            {/* Content */}
            <div className="lg:w-1/2 flex flex-col gap-4">
              <h4 className="text-[#CD853F] font-semibold text-lg">
                {language === "en" ? "About PlayNest" : "प्लेनेस्ट बद्दल"}
              </h4>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {language === "en"
                  ? "Crafting Your Dream Home With Quality Woodwork"
                  : "गुणवत्तापूर्ण लाकडी कामाने आपले स्वप्नांचे घर तयार करणे"}
              </h1>

              {language === "en" ? (
                <>
                  <p className="text-gray-700">
                    PlayNest has been creating premium wooden furniture and doors
                    for over 25 years. Our commitment to quality craftsmanship
                    and customer satisfaction has made us a trusted name in the
                    furniture industry.
                  </p>
                  <p className="mb-4 text-gray-700">
                    We use only the finest materials and traditional techniques
                    combined with modern designs to create furniture that lasts
                    for generations. Each piece is crafted with attention to
                    detail and a passion for excellence.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-gray-700">
                    प्लेनेस्ट 25 वर्षांपासून प्रीमियम लाकडी फर्निचर आणि दारे तयार करत आहे.
                    गुणवत्तापूर्ण कारागिरी आणि ग्राहक समाधानासाठीची आमची वचनबद्धता
                    आम्हाला फर्निचर उद्योगातील एक विश्वसनीय नाव बनवली आहे.
                  </p>
                  <p className="mb-4 text-gray-700">
                    आम्ही केवळ उत्कृष्ट सामग्री आणि पारंपारिक तंत्रांचा वापर करतो जे आधुनिक
                    डिझाइनसह एकत्रित केले जातात, अशा फर्निचरची निर्मिती करण्यासाठी जी
                    पिढ्यान्पिढ्या टिकते. प्रत्येक तुकडा तपशीलाकडे लक्ष देऊन आणि
                    उत्कृष्टतेच्या आवडीने तयार केला जातो.
                  </p>
                </>
              )}

              {/* Scroll-triggered Counter */}
              <ExperienceCounter language={language} />

              <a
                href="/about"
                className="inline-block bg-[#CD853F] text-white font-medium py-3 px-6 rounded hover:bg-[#a66a2f] transition-all w-fit"
              >
                {language === "en" ? "Learn More" : "अधिक जाणून घ्या"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
