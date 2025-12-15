import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  { name: "Alex D.", feedback: "Pinnacle Trading changed my life! Now I trade with confidence." },
  { name: "Sophia R.", feedback: "The strategies I learned here helped me achieve financial freedom!" },
  { name: "James T.", feedback: "Expert guidance and live trading sessions made all the difference!" },
  { name: "Emma W.", feedback: "Amazing mentors! They simplify complex strategies effortlessly." },
  { name: "Michael B.", feedback: "Thanks to Pinnacle Trading, I now have a solid risk management plan in place!" },
  { name: "Olivia P.", feedback: "The trading signals are accurate and have significantly improved my profits!" },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-12 sm:py-16 bg-white text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">What Our Students Say</h2>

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
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition w-full max-w-sm sm:max-w-lg md:w-96 mx-auto">
                <p className="text-gray-700 italic">"{testimonial.feedback}"</p>
                <h4 className="text-blue-600 font-semibold mt-4">- {testimonial.name}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Default Swiper Navigation Arrows (Visible on Mobile) */}
        <div className="swiper-button-prev text-blue-600 sm:-left-10 left-2"></div>
        <div className="swiper-button-next text-blue-600 sm:-right-10 right-2"></div>
      </div>
    </section>
  );
};

export default Testimonials;
