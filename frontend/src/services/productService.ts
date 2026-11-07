import { api } from './api';
import { Product, ProductListResponse } from '../types/product';
import { VehicleOption } from '../types/vehicle';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: {
    message: string;
    statusCode: number;
  };
}

export const productService = {
  async getProducts(params: Record<string, string | number | string[] | undefined>): Promise<ProductListResponse> {
    const cleanParams: Record<string, string | number> = {};
    for (const [key, val] of Object.entries(params)) {
      if (val !== undefined && val !== '') {
        if (Array.isArray(val)) {
          if (val.length > 0) {
            cleanParams[key] = val.join(',');
          }
        } else {
          cleanParams[key] = val;
        }
      }
    }

    const response = await api.get<ApiResponse<ProductListResponse>>('/products', {
      params: cleanParams,
    });
    return response.data.data;
  },

  async getProductById(id: string): Promise<Product> {
    const response = await api.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data.data;
  },

  async getCategories(): Promise<string[]> {
    const response = await api.get<ApiResponse<string[]>>('/products/categories');
    return response.data.data;
  },

  async getBrands(): Promise<string[]> {
    const response = await api.get<ApiResponse<string[]>>('/products/brands');
    return response.data.data;
  },

  async getVehicles(): Promise<VehicleOption[]> {
    const response = await api.get<ApiResponse<VehicleOption[]>>('/products/vehicles');
    return response.data.data;
  },
};

