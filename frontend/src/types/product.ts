import { VehicleCompatibility } from './vehicle';

export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  brand: string;
  thumbnail: string;
  images: string[];
  rating?: number;
  application?: string;
  referenceCode?: string;
  quantity?: number;
  unit?: string;
  available?: boolean;
  description: string;
  compatibleVehicles?: VehicleCompatibility[];
}

export interface CategoryCount {
  name: string;
  count: number;
}

export interface BrandCount {
  name: string;
  count: number;
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categories: CategoryCount[];
  brands: BrandCount[];
}

export interface ProductFilterState {
  search: string;
  category: string;
  brand: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleEngine: string;
  vehicleYear: string;
  sortBy: 'relevance' | 'price_asc' | 'price_desc' | 'name';
  page: number;
}

