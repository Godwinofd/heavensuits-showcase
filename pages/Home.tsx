import React from 'react';
import { ArrowRight, Wifi, Shield, Coffee, Star, ChevronDown, Award } from 'lucide-react';
import { Button } from '../components/Button';
import { ApartmentCard } from '../components/ApartmentCard';
import { BookingWidget } from '../components/BookingWidget';
import { ScrollReveal } from '../components/ScrollReveal';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { APARTMENTS, TESTIMONIALS } from '../constants';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredApartments = APARTMENTS.filter(apt => apt.isFeatured).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Enhanced Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Animated Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-subtle-zoom"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2560&auto=format&fit=crop")',
            animation: 'subtleZoom 20s infinite alternate ease-in-out'
          }}
        >
           {/* Custom CSS for subtle zoom effect inline for simplicity in this demo */}
           <style>{`
             @keyframes subtleZoom {
               0% { transform: scale(1); }
               100% { transform: scale(1.05); }
             }
           `}</style>
          {/* Enhanced gradient for better text legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 via-navy-900/30 to-navy-900/10" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full pb-20">
          <div className="max-w-4xl mx-auto text-center fade-up-element is-visible">
            <div className="inline-flex items-center space-x-2 py-1.5 px-4 border border-white/30 text-white text-xs font-semibold tracking-[0.2em] uppercase mb-8 bg-white/10 backdrop-blur-md rounded-full shadow-lg">
              <Award size={14} className="text-stone-200" />
              <span>Premium Short-Stay Collection</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05] mb-8 drop-shadow-lg">
              Sanctuary in<br />
              <span className="italic text-stone-200">Every City</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-stone-100 mb-10 leading-relaxed font-light max-w-2xl mx-auto drop-shadow-md">
              Discover a new standard of living with professionally managed apartments designed for work, rest, and inspiration.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-32 md:bottom-24 left-0 right-0 z-20 flex justify-center animate-bounce">
           <div className="flex flex-col items-center text-white/70">
             <span className="text-[10px] uppercase tracking-widest mb-2">Scroll</span>
             <ChevronDown size={24} />
           </div>
        </div>
      </section>

      {/* Booking Widget Overlay */}
      <section className="relative px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay="100">
          <BookingWidget />
        </ScrollReveal>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-navy-900 font-medium tracking-wider text-sm uppercase mb-3 block">Why Choose HavenSuites</span>
              <h2 className="text-3xl md:text-5xl font-serif text-navy-900 mb-6">Elevated Living Standards</h2>
              <p className="text-stone-600 text-lg font-light leading-relaxed">
                We bridge the gap between impersonal hotels and unpredictable rentals. Every HavenSuite meets a rigorous 150-point quality standard.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: Shield,
                title: "Hospitality Grade",
                desc: "Professionally cleaned, hotel-quality linens, and 24/7 guest support for peace of mind."
              },
              {
                icon: Wifi,
                title: "Work Ready",
                desc: "Dedicated workspaces and enterprise-grade Wi-Fi in every apartment. Built for productivity."
              },
              {
                icon: Coffee,
                title: "Curated Comfort",
                desc: "Fully equipped kitchens, premium appliances, and locally sourced welcome amenities."
              }
            ].map((feature, index) => (
              <ScrollReveal key={index} delay={index === 0 ? '100' : index === 1 ? '200' : '300'}>
                <div className="p-8 lg:p-12 bg-stone-50 text-center hover:bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 rounded-lg border border-transparent hover:border-stone-100 group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-100 text-navy-900 rounded-full mb-8 group-hover:bg-navy-900 group-hover:text-white transition-colors duration-300">
                    <feature.icon size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-serif text-navy-900 mb-4">{feature.title}</h3>
                  <p className="text-stone-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-24 bg-stone-50 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
              <div className="max-w-2xl">
                <span className="text-navy-900 font-medium tracking-wider text-sm uppercase mb-3 block">Our Collection</span>
                <h2 className="text-4xl md:text-5xl font-serif text-navy-900 mb-4 md:mb-0">Featured Apartments</h2>
              </div>
              <Button variant="text" onClick={() => navigate('/apartments')} className="hidden md:flex text-base group">
                View All <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredApartments.map((apt, index) => (
              <ScrollReveal key={apt.id} delay={index === 0 ? '100' : index === 1 ? '200' : '300'}>
                <ApartmentCard apartment={apt} />
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-16 text-center md:hidden">
            <Button variant="outline" onClick={() => navigate('/apartments')}>
              View All Apartments
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonial / Trust */}
      <section className="py-24 bg-navy-900 text-white relative overflow-hidden">
        {/* Abstract shapes/bg */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif mb-6">Trusted by Professionals</h2>
              <div className="flex justify-center space-x-2 mb-6">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} size={24} className="fill-current text-yellow-500/90" />
                ))}
              </div>
              <p className="text-stone-300 text-lg font-light tracking-wide">4.9/5 Average Guest Rating</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay="100">
            {/* New Carousel Component */}
            <TestimonialCarousel testimonials={TESTIMONIALS} />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};