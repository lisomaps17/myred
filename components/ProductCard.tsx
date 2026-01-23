import React, { useState } from 'react';
import { Combo } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductCardProps {
  product: Combo;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola quiero el ${product.title} ${product.category}`)}`;
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className="bg-card-dark rounded-xl overflow-hidden border border-white/5 group flex flex-row shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up h-[180px] sm:h-[220px]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Left Image Section */}
      <div className="w-[35%] sm:w-[40%] relative overflow-hidden bg-black shrink-0">
        <img
          alt={product.title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${imageLoaded ? 'opacity-90 group-hover:opacity-100' : 'opacity-0'}`}
          src={product.image}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

        {/* Item count badge (Premium) */}
        <div className="absolute bottom-2 left-2 z-20">
          <span className="text-[9px] sm:text-[10px] font-bold text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/10 shadow-sm">
            {product.items.length} productos
          </span>
        </div>
      </div>

      {/* Right Content Section */}
      <div className="w-[65%] sm:w-[60%] p-3 sm:p-4 flex flex-col justify-between relative bg-card-dark">
        <div>
          <div className="flex justify-between items-start border-b border-white/5 pb-2 mb-2">
            <h3 className="text-white font-bold uppercase tracking-wider text-xs sm:text-sm group-hover:text-primary transition-colors">
              {product.title}
            </h3>
            <span className="text-[.6rem] font-bold uppercase text-gold border border-gold/20 px-1.5 py-0.5 rounded bg-gold/5 opacity-80">{product.category}</span>
          </div>

          {/* Items list - scrollable */}
          <ul className="space-y-1.5 overflow-y-auto max-h-[90px] sm:max-h-[120px] pr-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {product.items.map((item, idx) => (
              <li key={idx} className="flex justify-between items-start gap-2 text-[10px] sm:text-xs group/item">
                <span className="text-gray-400 font-medium line-clamp-2 leading-tight flex-1 group-hover/item:text-gray-200 transition-colors">
                  {item.name}
                </span>
                <span className="font-mono font-bold text-white/90 whitespace-nowrap">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full py-2 rounded-lg bg-white/5 hover:bg-gold hover:text-black text-gold border border-gold/30 hover:border-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all text-center flex items-center justify-center gap-1 active:scale-95 shadow-md group/btn"
        >
          <span>Pedir Combo</span>
          <span className="material-icons-round text-xs group-hover/btn:translate-x-0.5 transition-transform">arrow_forward</span>
        </a>
      </div>
    </div>
  );
};

export default ProductCard;