export interface VehicleCompatibility {
  make: string;
  model: string;
  engine: string;
  yearRange: string;
}

export interface VehicleOption {
  make: string;
  models: {
    name: string;
    engines: {
      name: string;
      years: string[];
    }[];
  }[];
}

export interface SelectedVehicle {
  make: string;
  model: string;
  engine: string;
  year: string;
}

