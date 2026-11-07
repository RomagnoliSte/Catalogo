import axios, { AxiosInstance } from 'axios';
import { IProductProvider } from '../../domain/providers/IProductProvider.js';
import { Product, ProductQueryParams, ProductListResponse } from '../../domain/entities/Product.js';
import { VehicleOption } from '../../domain/entities/VehicleApplication.js';
import { CANONICAL_AUTO_PARTS, VEHICLE_OPTIONS } from './AutoPartsCatalogEnricher.js';
import { applyFiltersAndPagination } from './ProductFilterHelper.js';
import { logger } from '../logging/PinoLogger.js';
import { env } from '../../config/env.js';

interface FakeStoreProduct {
  _id?: number | string;
  id?: number | string;
  title: string;
  price: number;
  description: string;
  category: string;
  image?: string;
  rating?: number | { rate: number; count: number };
  brand?: string;
}

export class FakeStoreAdapter implements IProductProvider {
  public readonly name = 'fakestore';
  private httpClient: AxiosInstance;

  constructor(baseUrl: string = env.FAKESTORE_BASE_URL, timeout: number = env.HTTP_TIMEOUT_MS) {
    this.httpClient = axios.create({
      baseURL: baseUrl,
      timeout,
      headers: {
        'Accept': 'application/json',
      },
    });
  }

  private async fetchExternalProducts(): Promise<FakeStoreProduct[]> {
    try {
      const response = await this.httpClient.get<FakeStoreProduct[]>('/products');
      if (Array.isArray(response.data) && response.data.length > 0) {
        return response.data;
      }
      throw new Error('Resposta da FakeStore não é um array válido de produtos');
    } catch (error) {
      // Fallback para fakestoreapi.com oficial se a URL configurada falhar
      try {
        const fallbackClient = axios.create({
          baseURL: 'https://fakestoreapi.com',
          timeout: 5000,
          headers: { 'Accept': 'application/json' },
        });
        const fallbackRes = await fallbackClient.get<FakeStoreProduct[]>('/products');
        if (Array.isArray(fallbackRes.data) && fallbackRes.data.length > 0) {
          return fallbackRes.data;
        }
      } catch (fallbackError) {
        logger.warn(
          { err: fallbackError instanceof Error ? fallbackError.message : fallbackError },
          'Fallback FakeStore também falhou.'
        );
      }

      logger.warn(
        { err: error instanceof Error ? error.message : error },
        'Provedor FakeStore indisponível. Usando catálogo canônico de contingência.'
      );
      return [];
    }
  }

  private normalizeProducts(external: FakeStoreProduct[]): Product[] {
    // Se a API externa estiver fora ou vazia, usa o catálogo canônico de contingência
    if (external.length === 0) {
      return CANONICAL_AUTO_PARTS;
    }

    if (env.ENRICH_WITH_AUTO_PARTS) {
      return CANONICAL_AUTO_PARTS.map((canonical, index) => {
        const ext = external[index];
        if (!ext) return canonical;

        let ratingVal = canonical.rating;
        if (typeof ext.rating === 'number') {
          ratingVal = ext.rating;
        } else if (ext.rating && typeof ext.rating.rate === 'number') {
          ratingVal = ext.rating.rate;
        }

        return {
          ...canonical,
          rating: ratingVal,
        };
      });
    }

    // Retorna os DADOS REAIS da FakeStore normalizados para o modelo interno Product
    return external.map((ext, idx) => {
      let ratingVal: number | undefined;
      if (typeof ext.rating === 'number') {
        ratingVal = ext.rating;
      } else if (ext.rating && typeof ext.rating.rate === 'number') {
        ratingVal = ext.rating.rate;
      }

      const id = String(ext._id || ext.id || idx + 1);
      const image = ext.image || 'https://via.placeholder.com/300x200?text=Produto';

      return {
        id,
        title: ext.title,
        price: ext.price,
        category: ext.category || 'Geral',
        brand: ext.brand || 'FakeStore',
        thumbnail: image,
        images: [image],
        rating: ratingVal,
        application: undefined,
        referenceCode: undefined,
        quantity: 25,
        unit: 'un.',
        available: true,
        description: ext.description || '',
        compatibleVehicles: [],
      };
    });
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
    return cats.length > 0 ? cats : ['electronics', 'jewelery', "men's clothing"];
  }

  public async getBrands(): Promise<string[]> {
    if (env.ENRICH_WITH_AUTO_PARTS) {
      return Array.from(new Set(CANONICAL_AUTO_PARTS.map((p) => p.brand)));
    }
    const external = await this.fetchExternalProducts();
    const brands = Array.from(new Set(external.map((p) => p.brand).filter((b): b is string => Boolean(b))));
    return brands.length > 0 ? brands : ['FakeStore'];
  }

  public async getVehicles(): Promise<VehicleOption[]> {
    return VEHICLE_OPTIONS;
  }
}

