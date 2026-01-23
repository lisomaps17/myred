import React, { useState, useMemo, useRef, useEffect } from 'react';
import { PRODUCTS } from '../constants';
import { Category, Product } from '../types';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../hooks/useCurrency';

// Filter type definition
type FilterCategory = 'TODAS' | 'ARABE' | 'NICHO';

const Catalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);

  // States for filters
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('TODAS');
  const [selectedGender, setSelectedGender] = useState<'ALL' | Category>('ALL');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');

  const searchRef = useRef<HTMLDivElement>(null);

  const { addToCart } = useCart();
  const { formatARS, rate, loading } = useCurrency();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Dynamic unique brands sorted
  const uniqueBrands = useMemo(() => {
    const brands = new Set(PRODUCTS.map(p => p.brand));
    return Array.from(brands).sort();
  }, []);

  // Search suggestions - products and brands matching
  const searchSuggestions = useMemo(() => {
    if (searchTerm.length < 2) return { products: [], brands: [] };

    const term = searchTerm.toLowerCase();
    const matchingProducts = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term)
    ).slice(0, 6);

    const matchingBrands = uniqueBrands.filter(b =>
      b.toLowerCase().includes(term)
    ).slice(0, 4);

    return { products: matchingProducts, brands: matchingBrands };
  }, [searchTerm, uniqueBrands]);

  // Active filters count
  const activeFiltersCount = [
    selectedCategory !== 'TODAS',
    selectedGender !== 'ALL',
    selectedBrand !== 'ALL'
  ].filter(Boolean).length;

  // Master Filter Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesSearch =
        searchTerm === '' ||
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'TODAS' || product.category === selectedCategory;
      const matchesGender = selectedGender === 'ALL' || product.gender === selectedGender;
      const matchesBrand = selectedBrand === 'ALL' || product.brand === selectedBrand;

      return matchesSearch && matchesCategory && matchesGender && matchesBrand;
    });
  }, [searchTerm, selectedCategory, selectedGender, selectedBrand]);

  // Display Logic: Top 20 or All
  const displayedProducts = useMemo(() => {
    if (showAllProducts || searchTerm !== '' || activeFiltersCount > 0) {
      return filteredProducts;
    }
    // Default view: Show only featured or first 20 for "Most Searched"
    return filteredProducts.slice(0, 30); // User asked for 20 or 30.
  }, [filteredProducts, showAllProducts, searchTerm, activeFiltersCount]);

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('TODAS');
    setSelectedBrand('ALL');
    setSelectedGender('ALL');
    setShowAllProducts(false);
    setFiltersOpen(false);
  };

  const selectSuggestion = (product: Product) => {
    setSearchTerm(product.name);
    setShowSearchSuggestions(false);
  };

  const selectBrandSuggestion = (brand: string) => {
    setSelectedBrand(brand);
    setSearchTerm('');
    setShowSearchSuggestions(false);
  };

  return (
    <section className="mt-8 sm:mt-12 px-3 sm:px-4 md:px-6 max-w-7xl mx-auto w-full mb-24" id="catalogo">

      {/* Sticky Header & Search */}
      <div className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md -mx-3 sm:-mx-4 md:-mx-6 px-3 sm:px-4 md:px-6 pb-4 pt-4 shadow-sm border-b border-white/5 transition-all duration-300">
        <div className="flex flex-col gap-4 pb-2">

          {/* Title & Rate & Count */}
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <h2 className="text-xl sm:text-2xl font-display font-medium text-white flex items-center gap-3 tracking-wide">
                {!showAllProducts && searchTerm === '' && activeFiltersCount === 0 ? 'LOS MÁS BUSCADOS' : 'CATÁLOGO COMPLETO'}
                <span className="text-[10px] sm:text-xs font-mono text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
                  {loading ? '...' : `1 USDT = $${rate}`}
                </span>
              </h2>
              <span className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-light">
                {activeFiltersCount > 0 ? 'Filtrado' : (!showAllProducts ? 'Selección Especial' : 'Todos los productos')}
              </span>
            </div>

            <div className="hidden md:flex text-xs text-gray-400 gap-2 items-center bg-card-dark px-3 py-1 rounded-full border border-white/5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span>{filteredProducts.length} productos</span>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex gap-2">
            <div className="relative flex-1 group" ref={searchRef}>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons-round text-gray-500 text-lg group-focus-within:text-primary transition-colors">search</span>
              </div>
              <input
                type="text"
                placeholder="Buscar perfume o marca..."
                className="w-full bg-card-dark border border-white/5 rounded-lg py-3 pl-10 pr-10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-light"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setShowSearchSuggestions(true)}
              />
              {searchTerm && (
                <button
                  onClick={() => { setSearchTerm(''); setShowSearchSuggestions(false); }}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white"
                >
                  <span className="material-icons-round text-lg">close</span>
                </button>
              )}

              {/* Search Suggestions Dropdown - Mobile Optimized */}
              {showSearchSuggestions && searchTerm.length >= 2 && (searchSuggestions.products.length > 0 || searchSuggestions.brands.length > 0) && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card-dark border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden animate-fade-in-down max-h-[70vh] sm:max-h-[60vh] overflow-y-auto">

                  {/* Matching Brands */}
                  {searchSuggestions.brands.length > 0 && (
                    <div className="border-b border-white/5">
                      <div className="px-3 py-1.5 sm:py-2 text-[10px] text-gray-500 uppercase tracking-wider font-bold bg-black/20 sticky top-0">
                        Marcas
                      </div>
                      {searchSuggestions.brands.map(brand => (
                        <button
                          key={brand}
                          onClick={() => selectBrandSuggestion(brand)}
                          className="w-full px-3 sm:px-4 py-3 sm:py-2.5 text-left text-sm text-white hover:bg-white/5 active:bg-white/10 flex items-center gap-2 transition-colors"
                        >
                          <span className="material-icons-round text-gold text-base sm:text-sm">local_offer</span>
                          <span className="font-medium truncate">{brand}</span>
                          <span className="text-[10px] text-gray-500 ml-auto hidden sm:inline">Ver todos</span>
                          <span className="material-icons-round text-gray-500 text-sm sm:hidden">chevron_right</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Matching Products */}
                  {searchSuggestions.products.length > 0 && (
                    <div>
                      <div className="px-3 py-1.5 sm:py-2 text-[10px] text-gray-500 uppercase tracking-wider font-bold bg-black/20 sticky top-0">
                        Productos
                      </div>
                      <div>
                        {searchSuggestions.products.map(product => (
                          <button
                            key={product.id}
                            onClick={() => selectSuggestion(product)}
                            className="w-full px-3 sm:px-4 py-3 sm:py-2.5 text-left hover:bg-white/5 active:bg-white/10 flex items-center gap-3 transition-colors border-b border-white/5 last:border-0"
                          >
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-white truncate">{product.name}</p>
                              <p className="text-[10px] text-gray-500 truncate">{product.brand}</p>
                            </div>
                            <span className="text-xs font-mono text-gold font-medium">${product.priceUsd}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center justify-center w-12 rounded-lg border transition-all duration-300 ${filtersOpen ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(227,30,36,0.3)]' : 'bg-card-dark border-white/5 text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <span className="material-icons-round">tune</span>
            </button>
          </div>

          {/* Active Brand Chip */}
          {selectedBrand !== 'ALL' && (
            <div className="flex items-center gap-2 animate-fade-in-down">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider">Marca:</span>
              <button
                onClick={() => setSelectedBrand('ALL')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 border border-gold/30 rounded-full text-gold text-xs font-medium hover:bg-gold/20 transition-colors group"
              >
                <span>{selectedBrand}</span>
                <span className="material-icons-round text-sm group-hover:rotate-90 transition-transform">close</span>
              </button>
            </div>
          )}

          {/* Collapsible Filters - Premium Dark */}
          {filtersOpen && (
            <div className="bg-card-dark rounded-xl border border-white/10 p-4 space-y-5 shadow-2xl animate-fade-in-down">

              {/* Categories */}
              <div>
                <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2.5 block ml-1">Categoría</label>
                <div className="flex flex-wrap gap-2">
                  {(['TODAS', 'ARABE', 'NICHO'] as FilterCategory[]).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wide transition-all border ${selectedCategory === cat
                        ? 'bg-white text-black border-white shadow-[0_0_10px_rgba(255,255,255,0.2)]'
                        : 'bg-white/5 text-gray-400 border-transparent hover:bg-white/10 hover:text-white'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-5">
                {/* Gender */}
                <div className="flex-1">
                  <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2.5 block ml-1">Género</label>
                  <div className="flex flex-wrap gap-2">
                    {['ALL', 'MASCULINO', 'FEMENINO', 'UNISEX'].map((gen) => (
                      <button
                        key={gen}
                        onClick={() => setSelectedGender(gen as any)}
                        className={`px-4 py-2 rounded text-[10px] sm:text-xs font-bold transition-all border ${selectedGender === gen
                          ? 'bg-primary text-white border-primary shadow-[0_0_10px_rgba(227,30,36,0.3)]'
                          : 'bg-white/5 text-gray-400 border-transparent hover:bg-white/10 hover:text-white'
                          }`}
                      >
                        {gen === 'ALL' ? 'TODOS' : GenLabel(gen)}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Clear button */}
              {(activeFiltersCount > 0 || searchTerm) && (
                <div className="pt-3 border-t border-white/5 flex justify-end">
                  <button onClick={clearAllFilters} className="text-xs text-red-500 hover:text-red-400 font-medium flex items-center gap-1.5 transition-colors group">
                    <span className="material-icons-round text-sm group-hover:rotate-90 transition-transform duration-300">refresh</span> Limpiar Filtros
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Product List - Premium Dark Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mt-6">
        {displayedProducts.map((product) => (
          <div
            key={product.id}
            className="group relative bg-card-dark hover:bg-[#1a1a1a] border border-white/5 hover:border-white/10 rounded-xl p-3 transition-all duration-300 flex flex-row sm:flex-col gap-3 sm:gap-3 items-center sm:items-start hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50"
          >
            {/* Info Section */}
            <div className="flex-1 min-w-0 w-full">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[9px] font-bold text-gray-400 bg-white/5 px-2 py-1 rounded border border-white/5 uppercase tracking-wider truncate max-w-[60%] group-hover:text-white transition-colors">
                  {product.brand}
                </span>
                {product.gender && product.gender !== 'UNISEX' && (
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${product.gender === 'FEMENINO' ? 'text-pink-400 bg-pink-500/10' : 'text-blue-400 bg-blue-500/10'}`}>
                    {product.gender.substring(0, 3)}
                  </span>
                )}
                {product.gender === 'UNISEX' && (
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded uppercase text-purple-400 bg-purple-500/10">
                    UNI
                  </span>
                )}
              </div>

              <h3 className="text-white text-sm font-medium leading-snug mb-3 line-clamp-2 min-h-[2.5em] group-hover:text-gold transition-colors">
                {product.name}
              </h3>

              {/* Pricing Grid */}
              <div className="bg-black/40 rounded-lg p-2.5 grid grid-cols-2 gap-x-2 gap-y-1.5 mb-0.5 border border-white/5">
                <div className="col-span-2 flex justify-between border-b border-white/5 pb-1.5 mb-1 items-baseline">
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Mayorista</span>
                  <span className="text-lg font-mono font-bold text-white tracking-tight">${product.priceUsd}</span>
                </div>

                {product.priceRetail && (
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-600 uppercase tracking-wide">Minorista</span>
                    <span className="text-[11px] font-mono text-gray-500 line-through">
                      ${product.priceRetail}
                    </span>
                  </div>
                )}

                <div className="flex flex-col items-end">
                  <span className="text-[9px] text-gray-600 uppercase tracking-wide">ARS Aprox</span>
                  <span className="text-[11px] font-mono text-primary font-medium">
                    {formatARS(Math.ceil(product.priceUsd * (rate || 0)))}
                  </span>
                </div>
              </div>
            </div>

            {/* Add Button - Premium */}
            <button
              onClick={() => addToCart(product)}
              className="sm:w-full w-10 h-10 sm:h-auto py-0 sm:py-2.5 rounded-lg bg-white/5 hover:bg-gold hover:text-black text-gold border border-gold/30 hover:border-gold transition-all flex items-center justify-center active:scale-95 shadow-lg shadow-black/20 group/btn"
              aria-label="Agregar al carrito"
            >
              <span className="material-icons-round text-lg sm:mr-1.5 group-hover/btn:rotate-12 transition-transform">add_shopping_cart</span>
              <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-widest">Agregar</span>
            </button>
          </div>
        ))}
      </div>

      {/* "View All" Button */}
      {!showAllProducts && filteredProducts.length > displayedProducts.length && (
        <div className="mt-12 text-center pb-12">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">Mostrando top 30 de {filteredProducts.length} productos coincidentes</p>
          <button
            onClick={() => setShowAllProducts(true)}
            className="px-10 py-3.5 bg-gradient-to-r from-zinc-900 to-black text-white font-bold uppercase tracking-[0.2em] text-xs border border-white/10 hover:border-gold hover:text-gold transition-all duration-500 hover:shadow-[0_0_20px_rgba(201,162,39,0.15)] rounded dark-btn"
          >
            Ver Catálogo Completo
          </button>
        </div>
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 opacity-50">
          <span className="material-icons-round text-5xl mb-4 text-gray-800">search_off</span>
          <p className="text-gray-500 font-light text-lg">No se encontraron productos.</p>
        </div>
      )}
    </section>
  );
};

// Helper for labels
function GenLabel(gen: string) {
  if (gen === 'MASCULINO') return 'MASC';
  if (gen === 'FEMENINO') return 'FEM';
  if (gen === 'UNISEX') return 'UNI';
  return gen;
}

export default Catalog;