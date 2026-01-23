import React, { useState } from 'react';
import { COMBOS } from '../constants';
import { Category } from '../types';
import ProductCard from './ProductCard';

const ProductList: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Category>('MASCULINO');

  const filteredCombos = COMBOS.filter(combo => combo.category === activeTab);

  return (
    <section className="mt-8 sm:mt-10 max-w-6xl mx-auto w-full mb-10">
      <div className="px-4 flex flex-col items-center gap-3 mb-6 sm:mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        {/* Title - WHITE text for dark background */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white uppercase tracking-widest border-b-2 border-white/30 pb-1">
          Combos Recomendados
        </h2>

        {/* Tab Switcher - INVERTED: Active = White bg, Inactive = Dark/Transparent */}
        <div className="flex gap-2 sm:gap-4 mt-2">
          <button
            className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 uppercase tracking-wider border ${activeTab === 'MASCULINO'
              ? 'bg-white text-black border-white shadow-lg'
              : 'bg-transparent text-gray-400 border-gray-600 hover:border-white hover:text-white'
              }`}
            onClick={() => setActiveTab('MASCULINO')}
          >
            Masculino
          </button>
          <button
            className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 uppercase tracking-wider border ${activeTab === 'FEMENINO'
              ? 'bg-white text-black border-white shadow-lg'
              : 'bg-transparent text-gray-400 border-gray-600 hover:border-white hover:text-white'
              }`}
            onClick={() => setActiveTab('FEMENINO')}
          >
            Femenino
          </button>
        </div>
      </div>

      {/* Responsive Grid Layout */}
      <div key={activeTab} className="px-3 sm:px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredCombos.map((combo, index) => (
          <ProductCard key={combo.id} product={combo} index={index} />
        ))}
      </div>

      {/* Informational tip - Dark themed */}
      <div className="mt-8 sm:mt-10 px-4 sm:px-6 animate-fade-in max-w-3xl mx-auto" style={{ animationDelay: '0.4s' }}>
        <div className="bg-card-dark/80 backdrop-blur-sm p-4 rounded-lg border border-white/10 text-center">
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            <span className="text-white font-bold uppercase tracking-wider mr-1 sm:mr-2">Nota:</span>
            Estos combos son referencias. Podés armar tu{' '}
            <span className="text-white font-semibold">pedido personalizado</span>{' '}
            eligiendo del catálogo abajo.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductList;