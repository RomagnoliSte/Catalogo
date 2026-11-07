import { IProductProvider } from '../../domain/providers/IProductProvider.js';
import { Product } from '../../domain/entities/Product.js';

export class GetProductByIdUseCase {
  constructor(private productProvider: IProductProvider) {}

  public async execute(id: string): Promise<Product | null> {
    return this.productProvider.getProductById(id);
  }
}

