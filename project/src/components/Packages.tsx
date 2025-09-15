import React from 'react';
import { Check, Star } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Bronze',
      price: 'X',
      duration: '2-3 ore',
      description: 'Pachet de bază pentru întreținerea regulată a vehiculului.',
      features: [
        'Spălare manuală exterior',
        'Spălătorie interior',
        'Curățare geamuri',
        'Polish faruri',
        'Curățare basic trimuri'
      ],
      popular: false
    },
    {
      name: 'Silver',
      price: 'X',
      duration: '4-5 ore',
      description: 'Detailing complet cu servicii avansate de protecție.',
      features: [
        'Tot ce include Bronze',
        'Polish exterior',
        'Detailing interior complet',
        'Polish trimuri interioare',
        'Ceramică pe piele'
      ],
      popular: false
    },
    {
      name: 'Gold',
      price: 'X',
      duration: '6-8 ore',
      description: 'Pachet premium cu toate serviciile și protecție maximă.',
      features: [
        'Tot ce include Silver',
        'Ceramică pe caroserie',
        'Retapițare plafon',
        'Revopsit scaun șofer',
        'Polish faruri premium',
        'Garanție rezultat'
      ],
      popular: true
    }
  ];

  return (
    <section id="packages" className="py-12 sm:py-16 lg:py-20 bg-[#333333]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Pachetele <span className="text-[#FFD329]">Noastre</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#C0C0C0] max-w-3xl mx-auto px-2">
            Toate pachetele includ produse premium și rezultat garantat. Contactează-ne pentru programare la 0757063376.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative bg-black/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border transition-all duration-300 hover:transform hover:scale-105 ${
                pkg.popular 
                  ? 'border-[#FFD329] shadow-2xl shadow-[#FFD329]/20' 
                  : 'border-[#1C1C1C] hover:border-[#FFD329]/50'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-[#FFD329] text-black px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold flex items-center space-x-1">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                    <span>Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-6 sm:mb-8">
                <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${pkg.popular ? 'text-[#FFD329]' : 'text-white'}`}>
                  {pkg.name}
                </h3>
                <div className="mb-4">
                  <span className="text-3xl sm:text-4xl font-bold text-white">{pkg.price}</span>
                  <span className="text-[#C0C0C0] ml-1">RON</span>
                </div>
                <p className="text-[#C0C0C0] text-xs sm:text-sm mb-2">{pkg.duration}</p>
                <p className="text-[#D6D6D6] text-sm sm:text-base">{pkg.description}</p>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD329] mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-[#C0C0C0] text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 ${
                pkg.popular
                  ? 'bg-[#FFD329] hover:bg-[#FFD329]/90 text-black hover:shadow-lg hover:shadow-[#FFD329]/25'
                  : 'border-2 border-[#FFD329] text-[#FFD329] hover:bg-[#FFD329] hover:text-black'
              }`}>
                Alege {pkg.name}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <p className="text-[#C0C0C0] mb-4">Vrei ceva personalizat?</p>
          <button className="bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-6 py-3 rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD329]/25 hover:scale-105">
            Contactează-ne
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;