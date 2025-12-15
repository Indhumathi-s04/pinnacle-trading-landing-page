import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-500 text-white text-center py-3 sm:py-4"> {/* Reduced height */}
      <div className="flex flex-col items-center gap-1 sm:gap-2"> {/* More compact spacing */}
        
        {/* Company Name */}
        <p className="text-md sm:text-lg font-semibold">Pinnacle Trading &copy; 2025</p>

        {/* Contact Details */}
        <div className="flex flex-col items-center gap-0 sm:gap-0.5">
          <p className="text-sm sm:text-base">Email: pinnacletrading@example.com</p>
          <p className="text-sm sm:text-base">Phone: +123 456 7890</p>
          <p className="text-sm sm:text-base">Location: 1234 Wall Street, New York, USA</p>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-1 sm:mt-2">
          <img src="/images/whatsapp.png" alt="WhatsApp" className="w-5 h-5 sm:w-6 sm:h-6" /> 
          <img src="/images/insta.png" alt="Instagram" className="w-5 h-5 sm:w-6 sm:h-6" />
          <img src="/images/twitter.png" alt="Twitter" className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;