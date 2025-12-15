import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const courses = [
  { title: "Stock Market Basics", description: "Learn the fundamentals of trading stocks and how to navigate the stock market with confidence.", image: "/images/i14.jpg" },
  { title: "Crypto Trading Strategies", description: "Master the art of crypto trading with advanced strategies for maximizing profits.", image: "/images/i1.avif" },
  { title: "Options Trading", description: "Understand options trading with real-world examples and risk management techniques.", image: "/images/i7.jpg" },
  { title: "Technical Analysis", description: "Analyze charts and market trends like a professional trader using proven techniques.", image: "/images/i13.jpg" },
];

const Courses = () => {
  return (
    <section id="courses" className="py-16 bg-white text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-8">Our Courses</h2>

      <div className="relative container mx-auto px-6">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 3000 }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {courses.map((course, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-96 rounded-lg shadow-lg overflow-hidden text-white">
                <img
                  src={course.image}
                  alt={course.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-semibold">{course.title}</h3>
                  <p className="mt-2 text-sm">{course.description}</p>
                  <a href="#enroll" className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition">
                    Enroll Now
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Default Swiper Navigation Arrows */}
        <div className="swiper-button-prev"></div>
        <div className="swiper-button-next"></div>
      </div>
    </section>
  );
};

export default Courses;