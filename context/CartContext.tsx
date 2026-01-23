import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { useCurrency } from '../hooks/useCurrency';
import { WHATSAPP_NUMBER } from '../constants';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartTotalUsd: number;
  cartTotalArs: number | null;
  checkoutWhatsApp: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { convert } = useCurrency();

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true); // Open cart/notify when adding
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartTotalUsd = cart.reduce((sum, item) => sum + (item.priceUsd * item.quantity), 0);
  const cartTotalArs = convert(cartTotalUsd);

  const checkoutWhatsApp = () => {
    if (cart.length === 0) return;

    let message = "Hola MyRedTechnology! Quiero realizar el siguiente pedido:\n\n";
    
    cart.forEach(item => {
      message += `▪️ ${item.quantity}x ${item.brand} - ${item.name} (USD ${item.priceUsd})\n`;
    });

    message += `\n💰 *Total USD:* $${cartTotalUsd.toFixed(2)}`;
    if (cartTotalArs) {
      message += `\n🇦🇷 *Aprox ARS:* $${cartTotalArs.toLocaleString('es-AR')}`;
    }
    message += `\n\nQuedo a la espera de la confirmación. Gracias!`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, clearCart, 
      cartTotalUsd, cartTotalArs, checkoutWhatsApp,
      isCartOpen, setIsCartOpen 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};