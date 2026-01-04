import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Apartments', path: '/apartments' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="z-50">
            <span className={`font-serif text-2xl tracking-tight font-semibold ${
               scrolled || isOpen ? 'text-navy-900' : 'text-navy-900 lg:text-white' // Dark on mobile/scroll, White on transparent desktop hero
            }`}>
               Haven<span className="font-light">Suites</span>
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-stone-400 ${
                    isActive 
                      ? (scrolled ? 'text-navy-900 border-b-2 border-navy-900' : 'text-white border-b-2 border-white') 
                      : (scrolled ? 'text-stone-600' : 'text-white/90')
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Button 
              variant={scrolled ? 'primary' : 'secondary'} 
              className="ml-4 px-5 py-2 text-sm"
              onClick={() => window.location.hash = '#/apartments'}
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center z-50">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className={`p-2 focus:outline-none ${scrolled || isOpen ? 'text-navy-900' : 'text-white'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden pt-24 px-6`}
      >
        <div className="flex flex-col space-y-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-xl font-serif ${isActive ? 'text-navy-900 font-semibold' : 'text-stone-600'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-6 border-t border-stone-100">
             <Button fullWidth onClick={() => window.location.hash = '#/apartments'}>
               Check Availability
             </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};