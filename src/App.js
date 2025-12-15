import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Courses from "./components/course";
import Services from "./components/Services";
import Testimonials from "./components/Testimonial";
import About from "./components/About"; // ✅ Import About component
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Courses />
      <Services />
      <Testimonials />
      <About/> {/* ✅ Now it will work */}
      <Contact />
      <Footer />
    </>
  );
}

export default App;