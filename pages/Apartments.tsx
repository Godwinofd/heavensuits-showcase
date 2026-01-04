import React from 'react';
import { APARTMENTS } from '../constants';
import { ApartmentCard } from '../components/ApartmentCard';

export const Apartments: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-navy-900 mb-6">Our Collection</h1>
          <p className="text-stone-600 text-lg">
            Discover our hand-picked selection of premium apartments in the world's most desirable neighborhoods.
          </p>
        </div>

        {/* Filters (Visual only for frontend demo) */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button className="px-6 py-2 bg-navy-900 text-white rounded-full text-sm font-medium transition-colors">
            All Cities
          </button>
          <button className="px-6 py-2 bg-white border border-stone-200 text-stone-600 rounded-full text-sm font-medium hover:border-navy-900 hover:text-navy-900 transition-colors">
            London
          </button>
          <button className="px-6 py-2 bg-white border border-stone-200 text-stone-600 rounded-full text-sm font-medium hover:border-navy-900 hover:text-navy-900 transition-colors">
            New York
          </button>
          <button className="px-6 py-2 bg-white border border-stone-200 text-stone-600 rounded-full text-sm font-medium hover:border-navy-900 hover:text-navy-900 transition-colors">
            Chicago
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {APARTMENTS.map(apt => (
            <ApartmentCard key={apt.id} apartment={apt} />
          ))}
        </div>
      </div>
    </div>
  );
};