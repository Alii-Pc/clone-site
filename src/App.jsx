import React from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import LogoSlider from './components/LogoSlider';
import Services from './components/Services';
import Cases from './components/Cases';
import Testimonials from './components/Testimonials';
import Portfolio from './components/Portfolio';
import BuildingFuture from './components/BuildingFuture';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-white">
      {/* Header (contains top bar and sticky navigation menu) */}
      <Header />

      {/* Main Content Area */}
      <main>
        {/* Hero Slider Section */}
        <HeroSlider />

        {/* Client Logos ticker */}
        <LogoSlider />

        {/* Services Section (About) */}
        <Services />

        {/* Case Studies Section (Solutions) */}
        <Cases />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Portfolio Section */}
        <Portfolio />

        {/* Concept / Building the Future Section */}
        <BuildingFuture />

        {/* Other Features & Capabilities */}
        <Features />

        {/* Contact Form Section */}
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
