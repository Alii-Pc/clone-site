import React from 'react';
import { Lock, UserCheck, Smartphone, ShieldCheck, Play } from 'lucide-react';
import womanLaptop from '../assets/woman-laptop-1170x660.jpg';
import beHappyMan from '../assets/be-happy-man-1170x660.jpg';
import girlWorkingOffice from '../assets/girl-working-office.jpg';

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20">
      {/* Capabilities / Other Features */}
      <div className="py-24 bg-[#fcfcfc] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header Block */}
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-enside-blue-start bg-blue-50 px-3 py-1 rounded-full">
              Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 text-enside-dark font-display">
              Other features
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-enside-blue-start to-enside-blue-end mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
            {/* Column 1: Feature List Left */}
            <div className="flex flex-col gap-8 justify-between">
              {/* Feature 1 */}
              <div className="flex gap-4 items-start text-left bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex-shrink-0 p-3 bg-blue-50 rounded-xl">
                  <Lock className="w-6 h-6 text-enside-blue-end" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-enside-dark mb-2 font-display">Great Service</h4>
                  <p className="text-sm text-enside-gray leading-relaxed font-sans">
                    We are always Taking care of the new product’s launch and initial client and user support.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4 items-start text-left bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex-shrink-0 p-3 bg-blue-50 rounded-xl">
                  <UserCheck className="w-6 h-6 text-enside-blue-end" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-enside-dark mb-2 font-display">Design & Developing</h4>
                  <p className="text-sm text-enside-gray leading-relaxed font-sans">
                    Creative concept – every solution needs a conceptual design that the further work will be based on.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2: Feature List Center */}
            <div className="flex flex-col gap-8 justify-between">
              {/* Feature 3 */}
              <div className="flex gap-4 items-start text-left bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex-shrink-0 p-3 bg-blue-50 rounded-xl">
                  <Smartphone className="w-6 h-6 text-enside-blue-end" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-enside-dark mb-2 font-display">Fully Responsive</h4>
                  <p className="text-sm text-enside-gray leading-relaxed font-sans">
                    We are always Taking care of the new product’s launch and initial client and user support.
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex gap-4 items-start text-left bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex-shrink-0 p-3 bg-blue-50 rounded-xl">
                  <ShieldCheck className="w-6 h-6 text-enside-blue-end" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-enside-dark mb-2 font-display">Fast Support</h4>
                  <p className="text-sm text-enside-gray leading-relaxed font-sans">
                    We are always Taking care of the new product’s launch and initial client and user support.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 3: Interactive Flipbox */}
            <div className="group relative w-full h-[320px] lg:h-auto min-h-[320px] cursor-pointer perspective-1000">
              <div className="relative w-full h-full transform-style-3d group-hover:rotate-y-180 transition-transform duration-700 ease-in-out">
                
                {/* Flipbox Front */}
                <div
                  className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden backface-hidden bg-cover bg-center flex flex-col justify-end p-8"
                  style={{ backgroundImage: `url(${womanLaptop})` }}
                >
                  {/* Front overlay */}
                  <div className="absolute inset-0 bg-black/50 z-0"></div>
                  {/* Front content */}
                  <div className="relative z-10 text-left">
                    <h4 className="text-xl font-bold text-white mb-2 font-display">Build Your Dream</h4>
                    <p className="text-sm text-gray-300 leading-relaxed font-sans">
                      We help businesses to stay relevant to their customers in the digital era
                    </p>
                  </div>
                </div>

                {/* Flipbox Back */}
                <div
                  className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden backface-hidden rotate-y-180 bg-cover bg-center flex flex-col justify-end p-8"
                  style={{ backgroundImage: `url(${beHappyMan})` }}
                >
                  {/* Back overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-enside-blue-end/90 to-enside-blue-start/90 z-0"></div>
                  {/* Back content */}
                  <div className="relative z-10 text-left">
                    <h4 className="text-xl font-bold text-white mb-2 font-display">The Magic Happens</h4>
                    <p className="text-sm text-white/95 leading-relaxed font-sans">
                      We help businesses to stay relevant to their customers in the digital era by touching hearts and minds.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Parallax Promo Banner 2 */}
      <div className="relative h-[360px] w-full overflow-hidden bg-enside-dark">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `url(${girlWorkingOffice})`,
          }}
        ></div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/65"></div>
        {/* Content */}
        <div className="relative max-w-7xl mx-auto h-full px-4 flex flex-col items-center justify-center text-center z-10">
          <h2 className="text-2xl md:text-4xl font-light text-white mb-4 tracking-wide font-sans">
            Live customizer included.
          </h2>
          <p className="text-sm md:text-base text-gray-300 font-light max-w-2xl mb-8 leading-relaxed font-sans">
            We are always Taking care of the new product's launch<br className="hidden md:inline" />
            and initial client and user support.
          </p>
          <a
            href="https://vimeo.com/182044112"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-enside-dark hover:bg-gradient-to-r hover:from-enside-blue-start hover:to-enside-blue-end hover:text-white text-sm font-semibold uppercase tracking-wider px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 font-display"
          >
            <Play className="w-4 h-4 fill-current" /> Presentation
          </a>
        </div>
      </div>
    </section>
  );
}
