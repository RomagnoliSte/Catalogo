import axios, { AxiosInstance } from 'axios';
import { IProductProvider } from '../../domain/providers/IProductProvider.js';
import { Product, ProductQueryParams, ProductListResponse } from '../../domain/entities/Product.js';
import { VehicleOption } from '../../domain/entities/VehicleApplication.js';
import { CANONICAL_AUTO_PARTS, VEHICLE_OPTIONS } from './AutoPartsCatalogEnricher.js';
import { applyFiltersAndPagination } from './ProductFilterHelper.js';
import { logger } from '../logging/PinoLogger.js';
import { env } from '../../config/env.js';

interface DummyJsonProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  rating?: number;
  stock?: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images?: string[];
}

interface DummyJsonResponse {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
}

export class DummyJsonAdapter implements IProductProvider {
  public readonly name = 'dummyjson';
  private httpClient: AxiosInstance;

  constructor(baseUrl: string = env.DUMMYJSON_BASE_URL, timeout: number = env.HTTP_TIMEOUT_MS) {
    this.httpClient = axios.create({
      baseURL: baseUrl,
      timeout,
      headers: {
        'Accept': 'application/json',
      },
    });
  }

  private async fetchExternalProducts(): Promise<DummyJsonProduct[]> {
    try {
      const response = await this.httpClient.get<DummyJsonResponse>('/products?limit=20');
      return response.data.products || [];
    } catch (error) {
      logger.warn(
        { err: error instanceof Error ? error.message : error },
        'Provedor DummyJSON indisponível ou com timeout. Usando catálogo automotivo canônico.'
      );
      return [];
    }
  }

  private normalizeProducts(external: DummyJsonProduct[]): Product[] {
    if (external.length === 0) {
      return CANONICAL_AUTO_PARTS;
    }

    // Se a flag ENRICH_WITH_AUTO_PARTS estiver ativa, sobrepõe com catálogo de autopeças do Figma
    if (env.ENRICH_WITH_AUTO_PARTS) {
      return CANONICAL_AUTO_PARTS.map((canonical, index) => {
        const ext = external[index];
        if (!ext) return canonical;
        return {
          ...canonical,
          rating: ext.rating ?? canonical.rating,
        };
      });
    }

    // Retorna os DADOS REAIS da DummyJSON normalizados para a interface Product
    // Sem inventar dados de aplicação ou códigos de autopeças inexistentes
    return external.map((ext) => ({
      id: String(ext.id),
      title: ext.title,
      price: ext.price,
      category: ext.category,
      brand: ext.brand || 'Geral',
      thumbnail: ext.thumbnail,
      images: ext.images && ext.images.length > 0 ? ext.images : [ext.thumbnail],
      rating: ext.rating,
      application: undefined, // Dados reais da DummyJSON não possuem aplicação veicular
      referenceCode: undefined, // Dados reais não possuem código de referência de peça
      quantity: ext.stock ?? 10,
      unit: 'un.',
      available: (ext.stock ?? 1) > 0,
      description: ext.description || '',
      compatibleVehicles: [], // Sem compatibilidade veicular definida
    }));
  }

  public async getProducts(params: ProductQueryParams): Promise<ProductListResponse> {
    const external = await this.fetchExternalProducts();
    const normalized = this.normalizeProducts(external);
    return applyFiltersAndPagination(normalized, params);
  }

  public async getProductById(id: string): Promise<Product | null> {
    const products = await this.getProducts({ limit: 100 });
    const product = products.products.find((p) => p.id === id);
    return product || null;
  }

  public async getCategories(): Promise<string[]> {
    if (env.ENRICH_WITH_AUTO_PARTS) {
      return Array.from(new Set(CANONICAL_AUTO_PARTS.map((p) => p.category)));
    }
    const external = await this.fetchExternalProducts();
    const cats = Array.from(new Set(external.map((p) => p.category).filter(Boolean)));
    return cats.length > 0 ? cats : ['smartphones', 'laptops', 'fragrances'];
  }

  public async getBrands(): Promise<string[]> {
    if (env.ENRICH_WITH_AUTO_PARTS) {
      return Array.from(new Set(CANONICAL_AUTO_PARTS.map((p) => p.brand)));
    }
    const external = await this.fetchExternalProducts();
    const brands = Array.from(new Set(external.map((p) => p.brand).filter((b): b is string => Boolean(b))));
    return brands.length > 0 ? brands : ['Apple', 'Samsung', 'Oppo'];
  }

  public async getVehicles(): Promise<VehicleOption[]> {
    return VEHICLE_OPTIONS;
  }
}

