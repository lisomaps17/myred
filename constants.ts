import { Product, Combo } from './types';
import catalogo from './catalogo.json';

export const WHATSAPP_NUMBER = '5491112345678'; // Reemplazar con el número real

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1920&auto=format&fit=crop", // User requested change, using a neutral elegant perfume image for now
  logo: "/logo.png" // Asumiendo logo en public
};

// Mapeo automático del JSON a la estructura de la App
export const PRODUCTS: Product[] = (catalogo as any[]).map((item: any, index: number) => {
  // Normalización de género
  let gender: 'MASCULINO' | 'FEMENINO' | 'UNISEX' = 'UNISEX';
  const genderUpper = item.seccion_data_gender?.toUpperCase() || 'ALL';
  const nameUpper = item.producto?.toUpperCase() || '';

  if (genderUpper === 'MASCULINO' || nameUpper.includes(' MASC') || nameUpper.includes(' HOMME') || nameUpper.includes(' MEN')) {
    gender = 'MASCULINO';
  } else if (genderUpper === 'FEMENINO' || nameUpper.includes(' FEM') || nameUpper.includes(' WOMAN') || nameUpper.includes(' LADY')) {
    gender = 'FEMENINO';
  }

  // Normalización de Categoría (Eliminando ELECTRO si apareciera, aunque el user pidió borrarlo)
  let categoryStr = item.categoria_key ? item.categoria_key.toUpperCase() : 'GENERAL';
  if (categoryStr === 'ARABES') categoryStr = 'ARABE'; // Singularizar

  return {
    id: `prod-${index}-${item.marca.substring(0, 3)}-${Math.random().toString(36).substr(2, 5)}`,
    brand: item.marca.toUpperCase(),
    name: item.producto,
    priceUsd: item.mayorista_usd,
    priceRetail: item.minorista_usd,
    category: categoryStr,
    isFeatured: index < 20, // Top 20 logic inicial
    gender: gender
  };
}).filter(p => p.category !== 'ELECTRO'); // Asegurar que no pase Electro si se coló

export const COMBOS: Combo[] = [
  {
    id: 'c1',
    title: 'COMBO 1',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop',
    category: 'MASCULINO',
    items: [
      { name: 'AL HARAMAIN AMBER OUD GOLD EDITION', price: 'USD 55.44' },
      { name: 'AFNAN 9AM DIVE EDP 150ML', price: 'USD 48.13' },
      { name: 'ARMAF ODYSSEY MANDARIN SKY EDP', price: 'USD 28.88' },
      { name: 'LATTAFA KHAMRAH QAHWA EDP 100ML', price: 'USD 23.49' },
      { name: 'FRAGRANCE WORLD COCKTAIL INTENSE', price: 'USD 19.64' }
    ]
  },
  {
    id: 'c2',
    title: 'COMBO 2',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop',
    category: 'FEMENINO',
    items: [
      { name: 'ARMAF CLUB DE NUIT WOMEN EDP', price: 'USD 30.03' },
      { name: 'LATTAFA YARA TOUS (AMARELO)', price: 'USD 22.33' },
      { name: 'MAISON ALHAMBRA DELILAH POUR FEMME', price: 'USD 18.00' },
      { name: 'AFNAN 9PM POUR FEMME', price: 'USD 30.00' },
      { name: 'ORIENTICA VELVET GOLD', price: 'USD 45.00' }
    ]
  },
  {
    id: 'c3',
    title: 'COMBO 3',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop',
    category: 'UNISEX',
    items: [
      { name: 'LATTAFA BADE\'E AL OUD OUD FOR GLORY', price: 'USD 23.87' },
      { name: 'AL HARAMAIN AMBER OUD TOBACCO EDITION', price: 'USD 50.00' },
      { name: 'FRAGRANCE WORLD BARAKKAT ROUGE 540', price: 'USD 20.00' },
      { name: 'AFNAN SUPREMACY NOT ONLY INTENSE', price: 'USD 45.00' }
    ]
  }
];