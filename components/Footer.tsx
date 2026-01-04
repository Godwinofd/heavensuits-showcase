import React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
             <span className="font-serif text-2xl tracking-tight font-semibold block mb-6">
               Haven<span className="font-light">Suites</span>
            </span>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Redefining short-term stays with premium, hospitality-grade serviced apartments in the world's most vibrant cities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li><NavLink to="/" className="hover:text-white transition-colors">Home</NavLink></li>
              <li><NavLink to="/apartments" className="hover:text-white transition-colors">Our Apartments</NavLink></li>
              <li><NavLink to="/about" className="hover:text-white transition-colors">About Us</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-white transition-colors">Concierge Services</NavLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 mt-0.5 flex-shrink-0" />
                <span>123 Kensington High St,<br />London W8 6EA, UK</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 flex-shrink-0" />
                <span>+44 20 7123 4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 flex-shrink-0" />
                <span>concierge@havensuites.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
             <h4 className="text-lg font-serif mb-6">Stay Updated</h4>
             <p className="text-stone-400 text-sm mb-4">Subscribe for exclusive offers and new openings.</p>
             <form className="flex flex-col space-y-2">
               <input 
                 type="email" 
                 placeholder="Your email address" 
                 className="bg-navy-800 border border-navy-700 text-white px-4 py-2 focus:outline-none focus:border-stone-400 text-sm"
               />
               <button className="bg-stone-200 text-navy-900 px-4 py-2 text-sm font-medium hover:bg-white transition-colors">
                 Subscribe
               </button>
             </form>
          </div>
        </div>

        <div className="border-t border-navy-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} HavenSuites. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
            <a href="#" className="hover:text-stone-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};