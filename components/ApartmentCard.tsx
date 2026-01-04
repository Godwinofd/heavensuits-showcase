import React from 'react';
import { MapPin, Users, Bed, ArrowRight } from 'lucide-react';
import { Apartment } from '../types';
import { Button } from './Button';
import { useNavigate } from 'react-router-dom';

interface ApartmentCardProps {
  apartment: Apartment;
}

export const ApartmentCard: React.FC<ApartmentCardProps> = ({ apartment }) => {
  const navigate = useNavigate();

  const handleEnquire = () => {
    navigate('/contact');
  };

  return (
    <div className="group bg-white border border-stone-200 overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col h-full">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img 
          src={apartment.imageUrl} 
          alt={apartment.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-navy-900/10 group-hover:bg-transparent transition-colors duration-300" />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-xs font-medium text-stone-500 uppercase tracking-wider mb-2">
          <MapPin size={14} className="mr-1" />
          {apartment.location}
        </div>
        
        <h3 className="text-xl font-serif text-navy-900 mb-2 group-hover:text-navy-800 transition-colors">
          {apartment.title}
        </h3>
        
        <p className="text-stone-600 text-sm mb-6 line-clamp-2 flex-grow">
          {apartment.description}
        </p>
        
        <div className="flex items-center justify-between border-t border-stone-100 pt-4 mb-6">
          <div className="flex space-x-4 text-sm text-stone-600">
            <span className="flex items-center">
              <Users size={16} className="mr-1.5" /> {apartment.guests} Guests
            </span>
            <span className="flex items-center">
              <Bed size={16} className="mr-1.5" /> {apartment.bedrooms} Bed{apartment.bedrooms > 1 ? 's' : ''}
            </span>
          </div>
          <div className="text-navy-900 font-medium">
            ${apartment.pricePerNight}<span className="text-stone-400 font-normal text-xs">/night</span>
          </div>
        </div>
        
        <Button variant="outline" fullWidth onClick={handleEnquire} className="group-hover:bg-navy-900 group-hover:text-white mt-auto">
          View Details <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};