import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-12 flex justify-center items-center bg-white-50 px-4">
      <div className="w-full max-w-xs sm:max-w-md bg-white p-6 sm:p-8 rounded-lg shadow-lg flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h2>

        {/* Contact Form */}
        <form className="w-full flex flex-col space-y-3">
          <input 
            type="text" 
            placeholder="Your Name" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea 
            placeholder="Your Message" 
            rows="4" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button 
            type="submit" 
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;