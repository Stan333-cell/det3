import React from 'react';
import { ArrowRight, Phone, Calendar } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Subtle geometric patterns using logo colors */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 sm:w-32 sm:h-32 bg-[#FFD329]/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 sm:w-48 sm:h-48 bg-[#C0C0C0]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-4 sm:mb-6 leading-tight">
              Pregătit pentru transformarea
              <span className="block text-[#FFD329]">de la zgârieturi la WOW?</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#333333] mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
              Alătură-te sutelor de clienți mulțumiți care aleg 4DETAILING pentru servicii auto premium.
            </p>
            <p className="text-[#333333]/70 max-w-xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base px-2">
              Programează-ți acum o vizită și experimentează diferența pe care o face detailing-ul profesional.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16 px-4">
            <button className="group bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-base sm:text-lg lg:text-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFD329]/25 hover:scale-105 flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Programează-te</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-[#FFD329] text-[#FFD329] hover:bg-[#FFD329] hover:text-black px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-base sm:text-lg lg:text-xl transition-all duration-300 flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Sună Acum</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;