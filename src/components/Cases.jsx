import React from 'react';
import architecture from '../assets/architecture.jpg';
import workersStreet from '../assets/workers-street-1170x660.jpg';
import walkingWorkers from '../assets/walking-workers-1170x660.jpg';
import officeGirlMan from '../assets/office-girl-man-1170x660.jpg';

const casesList = [
  {
    image: workersStreet,
    title: 'Brand Development',
    desc: 'Our energy and expertise are focus in inspiring projects, activation campaigns and influence strategies with our brands',
  },
  {
    image: walkingWorkers,
    title: 'Content Strategy',
    desc: 'We believe in a collaborative partnership where we work with you and your brand to create the perfect solution',
  },
  {
    image: officeGirlMan,
    title: 'Ecommerce & Technology',
    desc: 'Development and Design – every solution needs a conceptual design that the further work will be based on.',
  },
];

export default function Cases() {
  return (
    <section id="cases" className="relative scroll-mt-20">
      {/* Parallax Promo Banner */}
      <div className="relative h-[300px] w-full overflow-hidden bg-enside-dark">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `url(${architecture})`,
          }}
        ></div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        {/* Title */}
        <div className="relative max-w-7xl mx-auto h-full px-4 flex items-center justify-center text-center z-10">
          <h2 className="text-2xl md:text-4xl font-light text-white tracking-wider leading-snug max-w-2xl font-sans">
            Opening the World to Something New
          </h2>
        </div>
      </div>

      {/* Main Cases Content */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header Block */}
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-enside-blue-start bg-blue-50 px-3 py-1 rounded-full">
              Solutions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 text-enside-dark font-display">
              Our cases
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-enside-blue-start to-enside-blue-end mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Cases Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {casesList.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Section */}
                <div className="h-60 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                {/* Text Section */}
                <div className="p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xl font-semibold text-enside-dark mb-4 group-hover:text-enside-blue-start transition-colors duration-300 font-display">
                      {item.title}
                    </h3>
                    <p className="text-sm text-enside-gray leading-relaxed mb-6 font-sans">
                      {item.desc}
                    </p>
                  </div>
                  {/* Subtle link arrow */}
                  <span className="text-sm font-semibold text-enside-blue-start flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
