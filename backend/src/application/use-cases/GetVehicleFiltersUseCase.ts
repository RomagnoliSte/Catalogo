import { IProductProvider } from '../../domain/providers/IProductProvider.js';
import { VehicleOption } from '../../domain/entities/VehicleApplication.js';

export class GetVehicleFiltersUseCase {
  constructor(private productProvider: IProductProvider) {}

  public async execute(): Promise<VehicleOption[]> {
    return this.productProvider.getVehicles();
  }
}

