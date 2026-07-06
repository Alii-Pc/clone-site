import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import imagePreview from '../assets/image-preview.png';

export default function BuildingFuture() {
  const [accordionOpen, setAccordionOpen] = useState({
    strategy: true,
    technology: false,
  });

  const toggleAccordion = (section) => {
    setAccordionOpen((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <section id="features" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Column: Toggles & Concept */}
          <div className="w-full lg:w-1/2 text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-enside-blue-start bg-blue-50 px-3 py-1 rounded-full">
              Our Concept
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 text-enside-dark font-display">
              Building the future
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-enside-blue-start to-enside-blue-end mb-8 rounded-full"></div>
            
            <p className="text-sm md:text-base text-enside-gray leading-relaxed mb-10 font-sans">
              We are the comprehensive design and technology partner for the digital age. We help businesses to stay relevant to their customers in the digital era by touching hearts and minds.
            </p>

            {/* Accordion List */}
            <div className="border-t border-gray-100 flex flex-col">
              
              {/* Accordion 1: Strategy */}
              <div className="border-b border-gray-100 py-4">
                <button
                  onClick={() => toggleAccordion('strategy')}
                  className="w-full flex justify-between items-center py-2 text-base font-bold text-enside-dark hover:text-enside-blue-start transition-colors duration-300 font-display"
                >
                  <span>Strategy</span>
                  {accordionOpen.strategy ? (
                    <ChevronUp className="w-5 h-5 text-enside-blue-start" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    accordionOpen.strategy ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-sm text-enside-gray leading-relaxed font-sans">
                    As brand with a strong grasp of who they are and what they stand for, our challenge was to simplify and clarify their brand platform, and to create an identity system and flagship eCommerce experience.
                  </p>
                </div>
              </div>

              {/* Accordion 2: Technology */}
              <div className="border-b border-gray-100 py-4">
                <button
                  onClick={() => toggleAccordion('technology')}
                  className="w-full flex justify-between items-center py-2 text-base font-bold text-enside-dark hover:text-enside-blue-start transition-colors duration-300 font-display"
                >
                  <span>Technology</span>
                  {accordionOpen.technology ? (
                    <ChevronUp className="w-5 h-5 text-enside-blue-start" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    accordionOpen.technology ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-sm text-enside-gray leading-relaxed font-sans">
                    As brand with a strong grasp of who they are and what they stand for, our challenge was to simplify and clarify their brand platform, and to create an identity system and flagship eCommerce experience.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Preview Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300 bg-gray-50">
              <img
                src={imagePreview}
                alt="Enside Preview Mockup"
                className="w-full h-auto object-cover max-w-[550px]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
