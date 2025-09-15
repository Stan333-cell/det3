import React from 'react';
import { Car, Sparkles, Shield, Wrench, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'Detailing Exterior',
      description: 'Polish exterior în 2 pași pentru un luciu impecabil. Spălătorie exterior completă cu atenție la fiecare detaliu.',
      features: ['Spălătorie exterior', 'Polish în 2 pași', 'Ceramică pe caroserie', 'Polish faruri'],
      image: 'images/exterior.jpg'
    },
    {
      icon: Sparkles,
      title: 'Detailing Interior',
      description: 'Detailing interior complet cu ceramică pe piele și polish trimuri interioare pentru un aspect premium.',
      features: ['Spălătorie interior', 'Ceramică pe piele', 'Polish trimuri interioare', 'Retapițare plafon'],
      image: 'images/interior.jpg'
    },
    {
      icon: Shield,
      title: 'Ceramică Avansată',
      description: 'Aplicăm ceramică pe caroserie și piele pentru protecție superioară și aspect de lungă durată.',
      features: ['Ceramică pe caroserie', 'Ceramică pe piele', 'Protecție UV', 'Rezistență la zgârieturi'],
      image: 'images/ceramic.jpg'
    },
    {
      icon: Wrench,
      title: 'Servicii Speciale',
      description: 'Revopsit scaun șofer și alte servicii specializate pentru restaurarea completă a interiorului.',
      features: ['Revopsit scaun șofer', 'Retapițare plafon', 'Polish faruri', 'Restaurare interior'],
      image: 'images/paint.jpg'
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6">
            Serviciile <span className="text-[#FFD329]">Noastre</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#333333] max-w-3xl mx-auto px-2">
            De la întreținerea de bază până la transformări complete, oferim servicii profesionale de detailing adaptate nevoilor fiecărui vehicul.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-[#1C1C1C] rounded-2xl overflow-hidden border border-[#333333] hover:border-[#FFD329]/50 hover:shadow-lg hover:shadow-[#FFD329]/10 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Image Section */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Content Section */}
              <div className="p-4 sm:p-6">
                {/* Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FFD329] rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-[#FFD329] transition-colors">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-[#C0C0C0] group-hover:text-white text-sm leading-relaxed mb-4 sm:mb-6 transition-colors">
                  {service.description}
                </p>
                
                {/* Read More Button */}
                <button className="group/btn bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300 hover:shadow-lg flex items-center space-x-2 w-full justify-center">
                  <span>Afla mai multe</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;