import { Product, ProductQueryParams, ProductListResponse } from '../entities/Product.js';
import { VehicleOption } from '../entities/VehicleApplication.js';

export interface IProductProvider {
  name: string;
  getProducts(params: ProductQueryParams): Promise<ProductListResponse>;
  getProductById(id: string): Promise<Product | null>;
  getCategories(): Promise<string[]>;
  getBrands(): Promise<string[]>;
  getVehicles(): Promise<VehicleOption[]>;
}

