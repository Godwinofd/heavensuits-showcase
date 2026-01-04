import React from 'react';
import { Check } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-navy-900 text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2560&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 text-stone-300 text-xs tracking-[0.2em] uppercase mb-4">
            Our Philosophy
          </span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Redefining the Stay</h1>
          <p className="text-xl md:text-2xl text-stone-200 font-light max-w-2xl mx-auto">
            More than a hotel, more reliable than a rental.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-navy-900 font-medium tracking-wider text-sm uppercase mb-6 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-navy-900 mb-8 leading-tight">Designed for the Modern Nomad</h2>
            <div className="prose prose-lg prose-stone text-stone-600">
              <p className="mb-6 leading-relaxed font-light">
                HavenSuites began with a simple observation: business travelers and digital nomads were forced to choose between the sterility of a hotel room and the unpredictability of private rentals.
              </p>
              <p className="mb-6 leading-relaxed font-light">
                We believed there had to be a better way. A way to combine the consistency, service, and safety of a premium hotel with the warmth, space, and character of a real home.
              </p>
              <p className="leading-relaxed font-light">
                Today, HavenSuites manages a curated portfolio of properties in key global cities. Every apartment is hand-selected, professionally designed, and rigorously maintained to ensure that wherever you go, you always have a place to call home.
              </p>
            </div>
          </div>
          <div className="relative pt-8 pl-8">
            <div className="aspect-[4/5] bg-stone-200 relative overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=1200&auto=format&fit=crop" 
                alt="Interior Detail" 
                className="w-full h-full object-cover" 
              />
            </div>
            {/* Decorative element */}
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-stone-100 -z-10" />
            <div className="absolute top-0 right-0 w-48 h-48 border-2 border-navy-900/10 -z-10" />
          </div>
        </div>
      </section>

      {/* Stats/Quality */}
      <section className="bg-stone-50 py-24 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-900 mb-6">The Haven Standard</h2>
            <p className="text-stone-600 text-lg font-light">We don't just hand you a key. We provide a complete living experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               "24/7 Digital Concierge",
               "Weekly Housekeeping",
               "Egyptian Cotton Linens",
               "Aesop Toiletries",
               "Nespresso Machines",
               "Sonos Sound Systems",
               "Fiber-Optic WiFi",
               "Smart Home Controls"
             ].map((item, idx) => (
               <div key={idx} className="flex items-center space-x-4 p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 border border-stone-100">
                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy-50 text-navy-900 flex items-center justify-center">
                   <Check size={16} />
                 </div>
                 <span className="text-navy-900 font-medium">{item}</span>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};