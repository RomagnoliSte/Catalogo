import { IProductProvider } from '../../domain/providers/IProductProvider.js';

export class GetCategoriesUseCase {
  constructor(private productProvider: IProductProvider) {}

  public async execute(): Promise<string[]> {
    return this.productProvider.getCategories();
  }
}

