import React from 'react';
import { WHATSAPP_NUMBER } from '../constants';

const ActionButtons: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola quiero el catalogo mayorista")}`;

  return (
    <div className="px-4 sm:px-6 -mt-4 sm:-mt-6 z-30 relative animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
      <div className="max-w-4xl mx-auto flex flex-col gap-3 sm:gap-4">
        {/* CTA Button - Prominent and touch-friendly */}
        <a
          className="flex items-center justify-center gap-2 sm:gap-3 bg-white hover:bg-gray-50 active:scale-[0.98] transition-all duration-300 py-3.5 sm:py-4 rounded-xl shadow-xl hover:shadow-2xl hover:shadow-primary/10 w-full md:w-auto md:min-w-[360px] md:mx-auto text-black font-bold text-sm sm:text-base tracking-wide uppercase border border-gray-200 group"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-black group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.358-5.294c0-5.457 4.432-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          <span>Catálogo Mayorista</span>
        </a>

        {/* Info text - cleaner and more readable */}
        <div className="text-center px-2 sm:px-4">
          <p className="text-xs sm:text-sm font-medium text-slate-300 leading-relaxed">
            <span className="text-primary font-bold">¡Oportunidad!</span>{' '}
            <span className="text-slate-400">Pidiendo 3 perfumes accedés al precio mayorista.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActionButtons;