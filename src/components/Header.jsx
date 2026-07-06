import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X } from 'lucide-react';
import logoBlack from '../assets/logo-enside-8-black.png';
import logoWhite from '../assets/logo-enside-8-white.png';

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Cases', href: '#cases' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Features', href: '#features' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#1f232b] text-gray-400 text-xs py-2.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-enside-blue-start" />
              Sales Department: <strong className="text-white">+ 4235 2342 42</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-enside-blue-start" />
              Mail: <a href="mailto:test@gmail.com" className="text-white hover:text-enside-blue-start transition-colors">test@gmail.com</a>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              {/* Twitter */}
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              {/* Behance */}
              <a href="https://behance.net/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Behance">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 13.25h-5.25c.08.79.62 1.48 1.48 1.48.55 0 1-.3 1.18-.75h2.46c-.29 1.5-1.61 3.25-3.64 3.25-2.45 0-3.92-1.75-3.92-4.14s1.5-4.22 3.82-4.22c2.28 0 3.75 1.65 3.87 3.87v.51zm-5.17-1.75h2.64c-.06-.57-.48-1.07-1.25-1.07-.72 0-1.23.47-1.39 1.07zm-7.05-3h-5.78v8.83h5.81c2.14 0 3.19-1.05 3.19-2.24 0-1-.62-1.72-1.63-1.99 1-.36 1.41-1.12 1.41-2.02 0-1.42-1.19-2.58-3-2.58zm-3.28 1.95h2.68c.7 0 1.2.3 1.2.98 0 .61-.51.98-1.22.98H6.5v-1.96zm0 3.65h2.74c.78 0 1.34.33 1.34 1.09 0 .74-.55 1.14-1.37 1.14H6.5v-2.37zM20 7.25H16v1.25h4V7.25z"/>
                </svg>
              </a>
              {/* Dribbble */}
              <a href="https://dribbble.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Dribbble">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm8.02 9.53c-.34-.09-2.88-.73-5.79-.34.12.33.24.67.36 1.02 2.65.75 3.99 2.5 4.14 2.7-.85 1.25-2.07 2.24-3.48 2.87-.14-.24-.92-1.57-1.92-3.15-.07.02-.13.04-.2.06-2.95.83-5.46 2.82-6.52 5.09-.76-.71-1.39-1.56-1.85-2.51.13-.05 3.25-1.17 5.86-2.59-.11-.23-.21-.47-.32-.71-2.97.16-5.83-.49-6.09-.56.03-1.47.53-2.83 1.36-3.95.23.06 2.82.72 5.37.28.16-.36.32-.72.48-1.07-2.31-.99-4.52-2.83-4.66-2.96 1.05-1.29 2.55-2.18 4.25-2.48.06.12 1.3 2.52 3.12 4.96.18-.07.36-.14.54-.21 2.21-.83 3.13-2.3 3.24-2.49 1.17.9 2.06 2.14 2.57 3.56-.22.06-2.13.68-4.22 1.27.13.27.26.54.37.82 2.37.29 4.79.03 4.98-.01.03.42.05.83.05 1.25z"/>
                </svg>
              </a>
              {/* Pinterest */}
              <a href="https://pinterest.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Pinterest">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.906 2.17-2.906 1.024 0 1.517.769 1.517 1.689 0 1.029-.656 2.57-.994 3.997-.28 1.195.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.493 0-2.873-2.064-4.882-5.005-4.882-3.409 0-5.409 2.558-5.409 5.197 0 1.03.397 2.133.892 2.734.098.119.112.224.083.345l-.333 1.36c-.053.22-.172.269-.399.165-1.495-.696-2.42-2.882-2.42-4.636 0-3.775 2.743-7.243 7.91-7.243 4.152 0 7.379 2.959 7.379 6.913 0 4.124-2.597 7.442-6.202 7.442-1.21 0-2.35-.63-2.738-1.373l-.746 2.841c-.27 1.03-.996 2.32-1.482 3.109 1.127.35 2.32.54 3.559.54C18.627 24 24 18.627 24 12 24 5.373 18.627 0 12.017 0z"/>
                </svg>
              </a>
            </div>
            <div className="h-3 w-px bg-gray-600"></div>
            <a href="https://themeforest.net/user/max-themes/portfolio" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-medium">
              Purchase
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`w-full z-50 transition-all duration-300 ${
          isSticky
            ? 'fixed top-0 bg-white/95 backdrop-blur-md shadow-md py-4'
            : 'absolute top-0 md:top-[38px] bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img
              src={isSticky ? logoBlack : logoWhite}
              alt="Enside"
              className="h-7 w-auto object-contain transition-all duration-300"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs font-semibold tracking-wider uppercase transition-colors hover:text-enside-blue-start ${
                  isSticky ? 'text-enside-dark' : 'text-white/95 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://themeforest.net/user/max-themes/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-enside-blue-start to-enside-blue-end text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-md shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Purchase
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${isSticky ? 'text-enside-dark' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isSticky ? 'text-enside-dark' : 'text-white'}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <div
          className={`fixed inset-y-0 right-0 w-64 bg-enside-dark shadow-2xl z-50 p-6 transform transition-transform duration-300 ease-in-out md:hidden ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center mb-8">
            <img src={logoWhite} alt="Enside" className="h-7 w-auto object-contain" />
            <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-enside-blue-start text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-gradient-to-r from-enside-blue-start to-enside-blue-end text-white text-center text-xs font-semibold uppercase tracking-wider py-3.5 rounded-md shadow-md mt-4"
            >
              Purchase Theme
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
