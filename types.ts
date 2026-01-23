export type Category = 'MASCULINO' | 'FEMENINO' | 'UNISEX';

export interface ComboItem {
  name: string;
  price: string;
}

export interface Combo {
  id: string;
  title: string;
  image: string;
  category: Category;
  items: ComboItem[];
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  priceUsd: number;      // Precio Mayorista (Venta real)
  priceRetail?: number;  // Precio Minorista (Referencia/Tachado)
  category: string;
  isFeatured?: boolean;
  gender?: Category;
}

export interface CartItem extends Product {
  quantity: number;
}