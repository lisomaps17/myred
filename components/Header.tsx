import React, { useState } from 'react';
import { IMAGES } from '../constants';

const Header: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <header className="relative h-[450px] sm:h-[550px] md:h-[650px] w-full flex flex-col items-center justify-center text-center overflow-hidden bg-black">
      {/* Hero Background with Opacity/Overlay */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute inset-0 bg-black transition-opacity duration-1000 ${isLoaded ? 'opacity-0' : 'opacity-100'}`} />

        <img
          alt="Luxury perfume store background"
          className={`w-full h-full object-cover opacity-60 transition-all duration-1000 transform ${isLoaded ? 'scale-100 opacity-50' : 'scale-110 opacity-0'}`}
          src={IMAGES.hero}
          loading="eager"
          fetchPriority="high"
          onLoad={() => setIsLoaded(true)}
        />
        {/* Dark Overlay to ensure white text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30"></div>
      </div>

      <div className="z-10 relative flex flex-col items-center px-4 animate-fade-in-up mt-10">
        {/* Main Logo - Centered and Prominent */}
        <div className="mb-6 w-40 sm:w-56 md:w-72 lg:w-80 transition-transform hover:scale-105 duration-500 drop-shadow-2xl">
          <img
            src="/logo.png"
            alt="MyRed Technology"
            className="w-full h-auto object-contain filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]"
          />
        </div>

        {/* Simplified Tagline - White Text */}
        <h1 className="text-white text-lg sm:text-2xl md:text-3xl font-light tracking-[0.3em] uppercase border-y border-white/20 py-3 sm:py-4 px-8 sm:px-12 backdrop-blur-sm bg-white/5 drop-shadow-lg">
          Perfumes Importados
        </h1>
      </div>
    </header>
  );
};

export default Header;