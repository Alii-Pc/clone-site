import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import workersStreet from '../assets/workers-street-1024x1000.jpg';
import officeGirlMan from '../assets/office-girl-man-1024x1000.jpg';
import womanLaptop from '../assets/woman-laptop-1024x1000.jpg';
import walkingWorkers from '../assets/walking-workers-1024x1000.jpg';
import womanLaughing from '../assets/woman-laughing-1024x1000.jpg';

const categories = ['All', 'Agency', 'App Design', 'Services', 'UI/UX'];

const projectsList = [
  {
    id: 1,
    image: workersStreet,
    title: 'Product Design',
    category: 'Creative Ring',
    tags: ['Agency', 'App Design', 'Services'],
  },
  {
    id: 2,
    image: officeGirlMan,
    title: 'Ugly Delicious',
    category: 'Personal',
    tags: ['Agency', 'Services', 'UI/UX'],
  },
  {
    id: 3,
    image: womanLaptop,
    title: 'Kitchen Stories',
    category: 'Client: Themeforest',
    tags: ['App Design', 'Services', 'UI/UX'],
  },
  {
    id: 4,
    image: walkingWorkers,
    title: 'Commercial',
    category: 'Special',
    tags: ['Agency', 'App Design', 'Services'],
  },
  {
    id: 5,
    image: womanLaughing,
    title: 'Lamp Mock Up',
    category: 'Perfect for Home',
    tags: ['App Design', 'Services'],
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxProject, setLightboxProject] = useState(null);

  const filteredProjects = projectsList.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.tags.some((tag) => tag.toLowerCase() === activeFilter.toLowerCase());
  });

  return (
    <section className="py-24 bg-white border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Block */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-enside-blue-start bg-blue-50 px-3 py-1 rounded-full">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-enside-dark font-display">
            Selected Works
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-enside-blue-start to-enside-blue-end mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 text-xs md:text-sm font-semibold uppercase tracking-wider rounded-full transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-enside-blue-start to-enside-blue-end text-white shadow-md'
                  : 'bg-gray-100 text-enside-dark hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative h-80 rounded-2xl overflow-hidden border border-gray-100 shadow-sm transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setLightboxProject(project)}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              
              {/* Overlay (starts transparent, darkens on hover) */}
              <div className="absolute inset-0 bg-gradient-to-t from-enside-dark/90 via-enside-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <span className="text-[10px] uppercase tracking-widest text-enside-blue-start font-bold mb-1">
                  {project.tags.join(' / ')}
                </span>
                <h4 className="text-lg font-bold text-white mb-1 font-display">
                  {project.title}
                </h4>
                <p className="text-xs text-gray-300 mb-4 font-sans">
                  {project.category}
                </p>
                <div className="flex items-center gap-1 text-xs font-semibold text-white uppercase tracking-wider">
                  <Eye className="w-4 h-4 text-enside-blue-start" /> View Project
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Details Modal */}
      {lightboxProject && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl overflow-hidden max-w-3xl w-full relative shadow-2xl animate-fade-in flex flex-col md:flex-row">
            {/* Close Button */}
            <button
              onClick={() => setLightboxProject(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Image */}
            <div className="md:w-1/2 h-64 md:h-96">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Column: Project details */}
            <div className="md:w-1/2 p-8 flex flex-col justify-center text-left">
              <span className="text-xs uppercase tracking-widest text-enside-blue-start font-bold mb-2">
                {lightboxProject.tags.join(' / ')}
              </span>
              <h3 className="text-2xl font-bold text-enside-dark mb-4 font-display">
                {lightboxProject.title}
              </h3>
              <p className="text-sm text-enside-gray leading-relaxed mb-6 font-sans">
                This project represents a collaborative effort between our design team and the client.
                Every solution starts with a solid concept to address actual user needs and market challenges.
              </p>
              <div className="border-t border-gray-100 pt-4">
                <span className="text-xs text-enside-gray font-semibold uppercase tracking-wider block">
                  Category details
                </span>
                <span className="text-sm font-semibold text-enside-dark mt-1 block">
                  {lightboxProject.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
