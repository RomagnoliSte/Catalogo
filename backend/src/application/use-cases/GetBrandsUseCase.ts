import { IProductProvider } from '../../domain/providers/IProductProvider.js';

export class GetBrandsUseCase {
  constructor(private productProvider: IProductProvider) {}

  public async execute(): Promise<string[]> {
    return this.productProvider.getBrands();
  }
}

