import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import walkingWorkers from '../assets/walking-workers.jpg';
import womanLaughing from '../assets/woman-laughing.jpg';

const slides = [
  {
    image: walkingWorkers,
    title: 'Full Digital Service',
    subtitle: 'We help businesses to stay relevant to their customers in the digital era',
    ctaText: 'Discover More',
  },
  {
    image: womanLaughing,
    title: 'Meets Technology',
    subtitle: 'We help businesses to stay relevant to their customers in the digital era',
    ctaText: 'Discover More',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrev = () => {
    setAnimate(false);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setAnimate(true);
    }, 300);
  };

  const handleNext = () => {
    setAnimate(false);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setAnimate(true);
    }, 300);
  };

  return (
    <div className="relative h-[650px] md:h-screen w-full overflow-hidden bg-enside-dark">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Slide Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover transform scale-105 transition-transform duration-[7000ms] ease-out"
              style={{
                transform: idx === currentSlide ? 'scale(1)' : 'scale(1.05)',
              }}
            />
            {/* Gradient Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto h-full px-4 flex flex-col justify-center items-center text-center z-10">
        <div className={`transition-all duration-700 ease-out transform ${
          animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h1 className="text-4xl md:text-7xl font-light text-white mb-6 tracking-wide drop-shadow-sm font-sans">
            {slides[currentSlide].title}
          </h1>
          <p className="text-base md:text-xl text-gray-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
            {slides[currentSlide].subtitle}
          </p>
          <a
            href="#about"
            className="inline-block bg-gradient-to-r from-enside-blue-start to-enside-blue-end text-white text-sm md:text-base font-medium tracking-wider px-8 py-3.5 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 uppercase font-display"
          >
            {slides[currentSlide].ctaText}
          </a>
        </div>
      </div>

      {/* Slide Navigation Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-enside-blue-start hover:to-enside-blue-end text-white backdrop-blur-sm border border-white/20 hover:border-transparent transition-all duration-300 z-20 group"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6 transition-transform duration-300 group-hover:-translate-x-0.5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-enside-blue-start hover:to-enside-blue-end text-white backdrop-blur-sm border border-white/20 hover:border-transparent transition-all duration-300 z-20 group"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-0.5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setAnimate(false);
              setTimeout(() => {
                setCurrentSlide(idx);
                setAnimate(true);
              }, 300);
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-gradient-to-r from-enside-blue-start to-enside-blue-end w-8' : 'bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
