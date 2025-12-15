import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="h-[75vh] flex items-center justify-center text-center bg-white px-6 pb-0"
    >
      <div className="max-w-3xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 animate-bounce">
          Master Trading with Experts
        </h1>
        <p className="mt-3 text-gray-600 text-base sm:text-lg">
          Join our courses and become a professional trader.
        </p>
        <p className="mt-1 text-gray-600 text-base sm:text-lg">
          Learn proven strategies, risk management, and market insights.
        </p>
        <p className="mt-1 text-gray-600 text-base sm:text-lg">
          Gain hands-on experience with live trading sessions.
        </p>
        <p className="mt-1 text-gray-600 text-base sm:text-lg">
          Connect with a community of traders and mentors.
        </p>
        <a
          href="#courses"
          className="mt-4 inline-block bg-blue-500 text-white px-5 py-3 text-sm sm:text-lg rounded-lg hover:bg-blue-600 transition"
        >
          Explore Courses
        </a>
      </div>
    </section>
  );
};

export default Hero;