import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import workersStreet from '../assets/workers-street.jpg';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20">
      {/* Contact Form Section */}
      <div className="py-24 bg-[#fcfcfc] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Column: Info Header */}
            <div className="w-full lg:w-1/2 text-left flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-enside-blue-start bg-blue-50 px-3 py-1 rounded-full w-max">
                Message Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 text-enside-dark font-display">
                Have some questions
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-enside-blue-start to-enside-blue-end mb-8 rounded-full"></div>
              
              <p className="text-sm md:text-base text-enside-gray leading-relaxed mb-8 font-sans">
                Our support team is available to help you 24 hours a day, seven days a week. Feel free to drop us a message.
              </p>

              <div className="flex flex-col gap-5 text-sm text-enside-dark font-medium font-sans">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-enside-blue-start" />
                  <span>+ 1 703 4959 3452</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-enside-blue-start" />
                  <a href="mailto:test@gmail.com" className="hover:text-enside-blue-start transition-colors">
                    test@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-enside-blue-start" />
                  <span>121 King Street, Melbourne VIC 3000, Australia</span>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="w-full lg:w-1/2">
              <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-sm">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center animate-fade-in">
                    <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
                    <h4 className="text-xl font-bold text-enside-dark mb-2 font-display">Thank You!</h4>
                    <p className="text-sm text-enside-gray max-w-sm font-sans">
                      Your message has been sent successfully. We will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-enside-dark block mb-2 font-display">
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`w-full bg-[#fafafa] border text-sm text-enside-dark px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                          errors.name ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-enside-blue-start'
                        }`}
                      />
                      {errors.name && <span className="text-xs text-red-500 mt-1 block font-sans">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-enside-dark block mb-2 font-display">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your email address"
                        className={`w-full bg-[#fafafa] border text-sm text-enside-dark px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                          errors.email ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-enside-blue-start'
                        }`}
                      />
                      {errors.email && <span className="text-xs text-red-500 mt-1 block font-sans">{errors.email}</span>}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-enside-dark block mb-2 font-display">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Tell us what you are looking for..."
                        className={`w-full bg-[#fafafa] border text-sm text-enside-dark px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-all resize-none ${
                          errors.message ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-enside-blue-start'
                        }`}
                      ></textarea>
                      {errors.message && <span className="text-xs text-red-500 mt-1 block font-sans">{errors.message}</span>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-enside-blue-start to-enside-blue-end text-white text-sm font-semibold uppercase tracking-wider py-3.5 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 font-display"
                    >
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Parallax Promo Banner 3 */}
      <div className="relative h-[300px] w-full overflow-hidden bg-enside-dark">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `url(${workersStreet})`,
          }}
        ></div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        {/* Content */}
        <div className="relative max-w-7xl mx-auto h-full px-4 flex flex-col items-center justify-center text-center z-10">
          <h2 className="text-2xl md:text-4xl font-light text-white mb-3 tracking-wide font-sans">
            Want to get started?
          </h2>
          <p className="text-sm md:text-base text-gray-300 font-light max-w-2xl mb-6 leading-relaxed font-sans">
            We are always taking care of the new product’s launch<br className="hidden md:inline" />
            and initial client and user support.
          </p>
          <a
            href="https://themeforest.net/user/max-themes/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-enside-blue-start to-enside-blue-end text-white text-sm font-semibold uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 font-display"
          >
            Purchase Theme
          </a>
        </div>
      </div>
    </section>
  );
}
