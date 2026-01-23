import React from 'react';
import Header from './components/Header';
import ActionButtons from './components/ActionButtons';
import ProductList from './components/ProductList';
import Catalog from './components/Catalog';
import CartWidget from './components/CartWidget';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

const App: React.FC = () => {
  return (
    <CartProvider>
      <div className="w-full min-h-screen bg-background-light dark:bg-background-dark relative overflow-x-hidden pb-12 font-sans">
        <Header />
        <main className="w-full">
          <ActionButtons />
          
          {/* Featured Combos Section */}
          <ProductList />
          
          {/* Full Catalog Section with Search & Cart */}
          <div className="border-t border-white/5 my-12"></div>
          <Catalog />
        </main>
        
        <Footer />
        <CartWidget />
      </div>
    </CartProvider>
  );
};

export default App;