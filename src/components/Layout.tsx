import { Outlet, Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Menu, X, Wind } from 'lucide-react';
import React, { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About Us', href: '#about' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      window.location.href = '/' + href;
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => {
    return false; // Optional: implement scroll spy if needed
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-800">
      {/* Header Navigation */}
      <header className="flex justify-between items-center px-4 sm:px-8 py-4 bg-white border-b border-slate-200 sticky top-0 z-50">
        <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="flex items-center space-x-2 group">
          <img 
            src="https://drive.google.com/thumbnail?id=1cGWQ2lvuW787pyzR5JlDn02SCHutIyTS&sz=w500" 
            alt="TTS HVAC Logo" 
            className="h-16 sm:h-20 w-auto object-contain transition-transform group-hover:scale-105" 
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="transition-colors hover:text-[#194b88]"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="bg-[#194b88] text-white px-5 py-2 rounded-full hover:bg-[#123866] transition-colors"
          >
            Contact Now
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-[#194b88]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1 shadow-sm absolute w-full left-0 z-40 top-full">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className="block px-3 py-2 rounded-md text-base font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#194b88]"
              >
                {item.name}
              </a>
            ))}
            <a
               href="#contact"
               onClick={(e) => handleScroll(e, '#contact')}
               className="block px-3 py-2 mt-2 rounded-md text-base font-semibold bg-[#194b88] text-white text-center"
            >
               Contact Now
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Subtle Bottom Bar Footer */}
      <footer className="px-4 sm:px-8 py-4 bg-white border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 uppercase tracking-widest font-bold gap-4">
        <span className="text-center sm:text-left">© {new Date().getFullYear()} TTS AIR CONDITIONING AND SERVICES</span>
        <div className="flex space-x-6">
          <span>Residential</span>
          <span>Commercial</span>
          <span>Industrial</span>
        </div>
      </footer>
    </div>
  );
}
