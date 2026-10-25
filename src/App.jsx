import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Testimonial from "./sections/Testimonial";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { SpeedInsights } from "@vercel/speed-insights/react";
// Wrapper for standalone section routes so the fixed navbar
// doesn't cover the content after a page refresh / direct load.
function SectionPage({ children }) {
  return <main className="pt-16">{children}</main>;
}

// Page with full website
function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experiences />
      <Testimonial />
      <Contact />
      
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="container mx-auto max-w-7xl">
        <Navbar />
        <Routes>
          {/* Full website */}
          <Route path="/" element={<HomePage />} />

          {/* Individual section routes */}
          <Route path="/about" element={<SectionPage><About /></SectionPage>} />
          <Route path="/projects" element={<SectionPage><Projects /></SectionPage>} />
          <Route path="/experiences" element={<SectionPage><Experiences /></SectionPage>} />
          <Route path="/testimonial" element={<SectionPage><Testimonial /></SectionPage>} />
          <Route path="/contact" element={<SectionPage><Contact /></SectionPage>} />
        </Routes>
        <Footer />
      </div>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
    
  );
}

export default App;
