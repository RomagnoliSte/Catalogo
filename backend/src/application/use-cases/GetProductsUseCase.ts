import { IProductProvider } from '../../domain/providers/IProductProvider.js';
import { ProductQueryParams, ProductListResponse } from '../../domain/entities/Product.js';

export class GetProductsUseCase {
  constructor(private productProvider: IProductProvider) {}

  public async execute(params: ProductQueryParams): Promise<ProductListResponse> {
    return this.productProvider.getProducts(params);
  }
}

