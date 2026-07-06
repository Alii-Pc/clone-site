import React from 'react';
import logo2 from '../assets/logo-b-2.png';
import logo3 from '../assets/logo-b-3.png';
import logo4 from '../assets/logo-b-4.png';
import logo7 from '../assets/logo-b-7.png';
import logo8 from '../assets/logo-b-8.png';
import logo13 from '../assets/logo-b-13.png';

const logos = [logo3, logo2, logo4, logo7, logo8, logo13];

export default function LogoSlider() {
  // Duplicate the list of logos to create a seamless infinite scrolling effect
  const duplicatedLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <div className="py-16 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Infinite Ticker Slider */}
        <div className="relative w-full flex overflow-x-hidden">
          <div className="flex gap-16 md:gap-24 items-center animate-infinite-scroll whitespace-nowrap min-w-full">
            {duplicatedLogos.map((logo, index) => (
              <div key={index} className="flex-shrink-0 flex items-center justify-center w-28 md:w-32 opacity-40 hover:opacity-100 transition-opacity duration-300">
                <img
                  src={logo}
                  alt={`Partner Logo ${index + 1}`}
                  className="h-8 md:h-10 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
