import React from "react";

const About = () => {
  return (
    <section id="about" className="py-8 px-4 sm:px-6 md:py-16 bg-white">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center gap-6 md:gap-12">
        
        {/* Right Content (Image) */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img 
            src="/images/i15.jpg" 
            alt="About Pinnacle Trading" 
            className="rounded-lg shadow-lg w-full max-w-xs sm:max-w-sm md:max-w-lg h-auto"
          />
        </div>

        {/* Left Content (Text) */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-600 text-center md:text-left">
            Why Choose Pinnacle Trading?
          </h2>

          <p className="mt-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed text-center md:text-left">
            Achieve financial freedom fast by learning from expert traders daily. 
            Access premium courses anytime and master stocks, crypto, and forex trading. 
            Join a supportive trading community that empowers you to grow and succeed.
          </p>

          <div className="mt-6 flex justify-center md:justify-start">
            <a 
              href="#courses" 
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition text-sm sm:text-base"
            >
              Join Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;