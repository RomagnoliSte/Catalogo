export interface VehicleCompatibility {
  make: string;       // ex: "Volkswagen"
  model: string;      // ex: "Gol"
  engine: string;     // ex: "1.0 / 1.6"
  yearRange: string;  // ex: "2009–2016"
}

export interface VehicleFilterParams {
  make?: string;
  model?: string;
  engine?: string;
  year?: string;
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

