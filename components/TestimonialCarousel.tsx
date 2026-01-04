import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  const goToSlide = (index: number) => {
    // Ensure index aligns with view
    const safeIndex = Math.min(index, maxIndex);
    setCurrentIndex(safeIndex);
  };

  return (
    <div className="relative group">
      {/* Container */}
      <div className="overflow-hidden" ref={containerRef}>
        <div 
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {testimonials.map((t) => (
            <div 
              key={t.id} 
              className="flex-shrink-0 px-4"
              style={{ width: `${100 / itemsPerView}%` }}
            >
              <div className="bg-navy-800/50 backdrop-blur-sm p-8 lg:p-10 border border-navy-700/50 rounded-sm hover:bg-navy-800 transition-colors duration-300 h-full flex flex-col relative group/card">
                <Quote size={40} className="text-navy-700 mb-6 group-hover/card:text-navy-600 transition-colors" />
                <p className="text-stone-200 italic mb-8 leading-relaxed text-lg font-light flex-grow">"{t.text}"</p>
                <div className="flex items-center pt-6 border-t border-white/5">
                  <div className="w-12 h-12 rounded-full bg-stone-700 flex items-center justify-center text-stone-300 font-serif text-xl mr-4 border border-stone-600 flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-serif text-lg text-white">{t.name}</div>
                    <div className="text-stone-400 text-xs uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-12 flex items-center justify-between">
        {/* Dots */}
        <div className="flex space-x-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentIndex === idx ? 'w-8 bg-white' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex space-x-4">
          <button 
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`p-3 rounded-full border border-white/10 transition-all duration-300 ${
              currentIndex === 0 
                ? 'opacity-30 cursor-not-allowed text-white/50' 
                : 'hover:bg-white/10 text-white hover:border-white/30'
            }`}
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={nextSlide}
            disabled={currentIndex === maxIndex}
            className={`p-3 rounded-full border border-white/10 transition-all duration-300 ${
              currentIndex === maxIndex 
                ? 'opacity-30 cursor-not-allowed text-white/50' 
                : 'hover:bg-white/10 text-white hover:border-white/30'
            }`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};