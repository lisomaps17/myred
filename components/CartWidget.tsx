import React from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../hooks/useCurrency';

const CartWidget: React.FC = () => {
  const { cart, cartTotalArs, cartTotalUsd, setIsCartOpen, isCartOpen, checkoutWhatsApp, removeFromCart, clearCart } = useCart();
  const { formatARS } = useCurrency();

  if (cart.length === 0 && !isCartOpen) return null;

  return (
    <>
      {/* Floating Button - Bigger touch target */}
      {!isCartOpen && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-primary hover:bg-red-600 text-white p-3 sm:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-2 group min-w-[56px] min-h-[56px] justify-center"
          aria-label={`Ver carrito con ${cart.length} productos`}
        >
          <span className="material-icons-round text-xl sm:text-2xl group-hover:rotate-12 transition-transform">shopping_cart</span>
          <span className="font-bold text-sm sm:text-base bg-white text-primary rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm absolute -top-1 -right-1">{cart.length}</span>
        </button>
      )}

      {/* Cart Drawer/Modal - Full width on mobile */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer Content - Full width on mobile */}
          <div className="relative w-full sm:max-w-md bg-card-dark h-full shadow-2xl flex flex-col border-l border-white/10 animate-slide-left">
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-white/10 flex justify-between items-center bg-black/20 shrink-0">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span className="material-icons-round text-primary">shopping_bag</span>
                Mi Pedido
                <span className="text-xs text-slate-400 font-normal">({cart.length})</span>
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-slate-400 hover:text-white transition-colors p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Cerrar carrito"
              >
                <span className="material-icons-round text-2xl">close</span>
              </button>
            </div>

            {/* Cart Items - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4 overscroll-contain">
              {cart.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  <span className="material-icons-round text-5xl sm:text-6xl mb-4 opacity-30">production_quantity_limits</span>
                  <p className="text-sm sm:text-base">Tu carrito está vacío</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 text-primary text-sm hover:underline"
                  >
                    Ver catálogo
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="bg-white/5 rounded-lg p-3 flex gap-3 border border-white/5 group">
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] sm:text-xs text-primary font-bold uppercase">{item.brand}</p>
                      <h4 className="text-sm font-medium text-white line-clamp-2">{item.name}</h4>
                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                        <span>USD ${item.priceUsd}</span>
                        <span className="text-slate-600">×</span>
                        <span className="text-white font-medium">{item.quantity}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-500 hover:text-red-500 transition-colors self-center p-2 min-w-[44px] min-h-[44px] flex items-center justify-center opacity-60 group-hover:opacity-100"
                      aria-label={`Eliminar ${item.name}`}
                    >
                      <span className="material-icons-round text-lg">delete_outline</span>
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer with totals and CTA */}
            {cart.length > 0 && (
              <div className="p-4 sm:p-6 bg-black/40 border-t border-white/10 space-y-4 shrink-0 safe-area-pb">
                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Total USD</span>
                    <span className="font-mono font-bold text-white">${cartTotalUsd.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base sm:text-lg text-white">
                    <span>Estimado ARS</span>
                    <span className="font-mono font-bold text-primary">{formatARS(cartTotalArs)}</span>
                  </div>
                  <p className="text-[9px] sm:text-[10px] text-slate-500 text-center">* Cotización sujeta a cambios</p>
                </div>

                {/* WhatsApp CTA */}
                <button
                  onClick={checkoutWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 sm:py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-green-900/20 active:scale-[0.98] text-sm sm:text-base"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.358-5.294c0-5.457 4.432-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Enviar Pedido
                </button>

                {/* Clear cart */}
                <button
                  onClick={clearCart}
                  className="w-full text-xs text-slate-500 hover:text-white transition-colors py-2"
                >
                  Vaciar carrito
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CartWidget;