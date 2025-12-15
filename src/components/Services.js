import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const services = [
  { 
    title: "Live Trading Sessions", 
    description: "Experience real-time trading with expert guidance. Learn how to analyze market trends and execute profitable trades with confidence." 
  },
  { 
    title: "Market Analysis", 
    description: "Stay ahead of the market with in-depth technical and fundamental analysis. Get daily insights and predictions to make informed trading decisions." 
  },
  { 
    title: "Trading Signals", 
    description: "Receive accurate and timely trading signals to maximize profits. Our expert-generated alerts help you make the right move at the right time." 
  },
  { 
    title: "Risk Management Training", 
    description: "Master the art of risk management to protect your investments. Learn strategies to minimize losses and optimize your trading portfolio." 
  },
];

const Services = () => {
  return (
    <section id="services" className="py-16 bg-white text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Our Services</h2>

      <div className="relative container mx-auto px-4 sm:px-6 mt-6">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={15}
          slidesPerView={1}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-6 sm:p-8 h-64 rounded-lg shadow-lg hover:shadow-xl transition w-full max-w-xs sm:max-w-md md:w-80 mx-auto flex flex-col justify-center items-center text-gray-700">
                <h3 className="text-xl sm:text-2xl font-semibold text-blue-600">{service.title}</h3>
                <p className="mt-4 text-sm sm:text-base">{service.description}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Default Swiper Navigation Arrows (Styled for Mobile) */}
        <div className="swiper-button-prev text-blue-600 sm:-left-10 left-2"></div>
        <div className="swiper-button-next text-blue-600 sm:-right-10 right-2"></div>
      </div>
    </section>
  );
};

export default Services;