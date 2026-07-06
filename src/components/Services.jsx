import React from 'react';
import { Settings, Laptop, Compass, Award } from 'lucide-react';

const servicesList = [
  {
    icon: <Settings className="w-8 h-8 text-enside-dark group-hover:text-enside-blue-start transition-colors duration-300" />,
    title: 'Parallax Section',
    desc: 'This is how we can be sure that your brand expands according to market goals',
  },
  {
    icon: <Laptop className="w-8 h-8 text-enside-dark group-hover:text-enside-blue-start transition-colors duration-300" />,
    title: 'Responsive Design',
    desc: 'It is fundamental to have a strategy that takes into consideration the features',
  },
  {
    icon: <Compass className="w-8 h-8 text-enside-dark group-hover:text-enside-blue-start transition-colors duration-300" />,
    title: 'Optimized Performance',
    desc: 'This is how we can be sure that your brand expands according to market goals',
  },
  {
    icon: <Award className="w-8 h-8 text-enside-dark group-hover:text-enside-blue-start transition-colors duration-300" />,
    title: 'Featured On Envato',
    desc: 'It is fundamental to have a strategy that takes into consideration the features',
  },
];

export default function Services() {
  return (
    <section id="about" className="py-24 bg-white relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-enside-blue-start bg-blue-50 px-3 py-1 rounded-full">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-enside-dark font-display">
            How can we help
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-enside-blue-start to-enside-blue-end mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesList.map((srv, idx) => (
            <div
              key={idx}
              className="group text-center p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-transparent transform hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Icon wrapper */}
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full border border-gray-200 group-hover:border-enside-blue-start group-hover:bg-blue-50/50 transition-all duration-300">
                {srv.icon}
              </div>
              {/* Title */}
              <h3 className="text-lg font-semibold text-enside-dark mb-3 group-hover:text-enside-blue-start transition-colors duration-300 font-display">
                {srv.title}
              </h3>
              {/* Description */}
              <p className="text-sm text-enside-gray leading-relaxed font-sans">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
