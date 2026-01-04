import React, { useState } from 'react';
import { Search, Calendar, Users, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const BookingWidget: React.FC = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/apartments');
  };

  return (
    <div className="bg-white p-4 md:p-6 shadow-2xl rounded-sm md:rounded-lg max-w-5xl mx-auto -mt-24 md:-mt-16 relative z-30 mx-4 lg:mx-auto border border-stone-100">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-0 md:divide-x md:divide-stone-200">
        
        {/* Location */}
        <div className="relative md:px-4 group">
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1 group-focus-within:text-navy-900 transition-colors">
            Destination
          </label>
          <div className="flex items-center">
            <MapPin size={18} className="text-stone-400 mr-2 group-focus-within:text-navy-900 transition-colors" />
            <select 
              className="w-full bg-transparent border-none focus:ring-0 text-navy-900 font-serif text-lg p-0 cursor-pointer outline-none placeholder-stone-300"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="">Where to?</option>
              <option value="london">London, UK</option>
              <option value="ny">New York, USA</option>
              <option value="melbourne">Melbourne, AU</option>
              <option value="stockholm">Stockholm, SE</option>
            </select>
          </div>
        </div>

        {/* Check In */}
        <div className="relative md:px-6 group pt-4 md:pt-0 border-t md:border-t-0 border-stone-100 md:border-none">
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1 group-focus-within:text-navy-900 transition-colors">
            Check In
          </label>
          <div className="flex items-center">
            <Calendar size={18} className="text-stone-400 mr-2 group-focus-within:text-navy-900 transition-colors" />
            <input 
              type="text" 
              placeholder="Add dates" 
              onFocus={(e) => e.target.type = 'date'}
              onBlur={(e) => e.target.type = 'text'}
              className="w-full bg-transparent border-none focus:ring-0 text-navy-900 font-serif text-lg p-0 outline-none placeholder-stone-400"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="relative md:px-6 group pt-4 md:pt-0 border-t md:border-t-0 border-stone-100 md:border-none">
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1 group-focus-within:text-navy-900 transition-colors">
            Guests
          </label>
          <div className="flex items-center">
            <Users size={18} className="text-stone-400 mr-2 group-focus-within:text-navy-900 transition-colors" />
            <select className="w-full bg-transparent border-none focus:ring-0 text-navy-900 font-serif text-lg p-0 cursor-pointer outline-none">
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4+">4+ Guests</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <div className="pt-4 md:pt-0 md:pl-6 flex items-center justify-center border-t md:border-t-0 border-stone-100 md:border-none">
          <button 
            type="submit"
            className="w-full h-full min-h-[50px] bg-navy-900 hover:bg-navy-800 text-white rounded-sm md:rounded transition-all duration-300 flex items-center justify-center font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Search size={20} className="mr-2" />
            Search
          </button>
        </div>
      </form>
    </div>
  );
};