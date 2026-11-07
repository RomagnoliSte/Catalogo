import { VehicleCompatibility } from './VehicleApplication.js';

export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;             // Grupo: Freios, Filtros, smartphones, etc.
  brand: string;                // Fabricante / Marca
  thumbnail: string;
  images: string[];
  rating?: number;
  application?: string;         // Ex: "Gol / Voyage 1.6 · 2009–2016" (opcional se a API externa não possuir)
  referenceCode?: string;       // Ex: "PD/82", "OC 90" (opcional)
  quantity?: number;            // Quantidade em estoque (opcional)
  unit?: string;                // Unidade: "jg.", "un." (padrão: "un.")
  available?: boolean;          // True se estoque > 0
  description: string;          // Descrição do produto
  compatibleVehicles?: VehicleCompatibility[]; // Lista de compatibilidade veicular (opcional)
}

export interface ProductQueryParams {
  search?: string;
  category?: string | string[];
  brand?: string | string[];
  application?: string;         // Busca simples textual na aplicação (ex: "Gol", "Civic")
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleEngine?: string;
  vehicleYear?: string;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'name';
  page?: number;
  limit?: number;
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categories: { name: string; count: number }[];
  brands: { name: string; count: number }[];
}

