import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import manPhotoPortfolio from '../assets/man-photo-portfolio-75x75.jpg';
import girlYellowPortfolio from '../assets/girl-yellow-portfolio-75x75.jpg';
import manPortfolio from '../assets/man-portfolio-75x75.jpg';

const testimonialsList = [
  {
    image: manPhotoPortfolio,
    text: 'The theme is lovely itself, though we got great amount of help in customizing it the way we want.',
    name: 'Annet James',
    position: 'Founder JevelGroup',
  },
  {
    image: girlYellowPortfolio,
    text: "Every aspect of this theme is incredible. It's easy to use, extremely customizable, and looks amazing.",
    name: 'Bradly Cooper',
    position: 'Copywriter',
  },
  {
    image: manPortfolio,
    text: 'Very nice and clean, it gives your site a professional impression. The customer support is extremely fast and helpful.',
    name: 'Amalia Stivens',
    position: 'Senior Designer',
  },
  {
    image: null,
    text: 'Very nice design, the theme also is quiet flexible you can customize many features.',
    name: 'Antony Marvin',
    position: 'Head of MND',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === testimonialsList.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-white border-t border-gray-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-enside-blue-start bg-blue-50 px-3 py-1 rounded-full">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-enside-dark font-display">
            Why people love Enside
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-enside-blue-start to-enside-blue-end mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Carousel Content */}
        <div className="relative max-w-4xl mx-auto px-4 min-h-[300px]">
          {testimonialsList.map((item, idx) => (
            <div
              key={idx}
              className={`transition-all duration-700 ease-in-out absolute inset-x-0 top-0 flex flex-col items-center text-center ${
                idx === activeIndex ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
              }`}
            >
              {/* Review card */}
              <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-sm relative mb-8 max-w-2xl">
                <Quote className="absolute top-4 left-4 w-8 h-8 text-gray-100 z-0" />
                <p className="text-base md:text-lg text-enside-dark italic leading-relaxed relative z-10 font-sans">
                  "{item.text}"
                </p>
              </div>

              {/* Author details */}
              <div className="flex flex-col items-center">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-enside-blue-start shadow-md mb-3"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-enside-blue-start to-enside-blue-end flex items-center justify-center text-white text-xl font-bold shadow-md mb-3">
                    {item.name.charAt(0)}
                  </div>
                )}
                <h5 className="text-base font-bold text-enside-dark font-display">{item.name}</h5>
                <span className="text-xs text-enside-gray font-medium uppercase tracking-wider mt-0.5 font-sans">
                  {item.position}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dot Indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonialsList.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'bg-gradient-to-r from-enside-blue-start to-enside-blue-end w-6' : 'bg-gray-200 hover:bg-gray-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
