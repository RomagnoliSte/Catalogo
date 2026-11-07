import React, { createContext, useContext, useEffect, useState } from "react";
import { SelectedVehicle, VehicleOption } from "../types/vehicle";
import { productService } from "../services/productService";

interface VehicleContextType {
  selectedVehicle: SelectedVehicle;
  availableVehicles: VehicleOption[];
  isLoadingVehicles: boolean;
  simpleSearch: string;
  setSimpleSearch: (search: string) => void;
  setVehicle: (vehicle: SelectedVehicle) => void;
  setMake: (make: string) => void;
  setModel: (model: string) => void;
  setEngine: (engine: string) => void;
  setYear: (year: string) => void;
  clearVehicle: () => void;
  isVehicleFiltered: boolean;
}

const DEFAULT_VEHICLE: SelectedVehicle = {
  make: "",
  model: "",
  engine: "",
  year: "",
};

const VehicleContext = createContext<VehicleContextType | undefined>(undefined);

export const VehicleProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selectedVehicle, setSelectedVehicle] = useState<SelectedVehicle>(
    () => {
      const saved = localStorage.getItem("auto_selected_vehicle");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return DEFAULT_VEHICLE;
        }
      }
      return DEFAULT_VEHICLE;
    },
  );

  const [simpleSearch, setSimpleSearchState] = useState<string>(() => {
    return localStorage.getItem("auto_simple_vehicle_search") || "";
  });

  const [availableVehicles, setAvailableVehicles] = useState<VehicleOption[]>(
    [],
  );
  const [isLoadingVehicles, setIsLoadingVehicles] = useState(true);

  useEffect(() => {
    async function loadVehicles() {
      try {
        const vehicles = await productService.getVehicles();
        setAvailableVehicles(vehicles);
      } catch (err) {
        console.error("Falha ao carregar opções veiculares:", err);
      } finally {
        setIsLoadingVehicles(false);
      }
    }
    loadVehicles();
  }, []);

  const setSimpleSearch = (search: string) => {
    setSimpleSearchState(search);
    localStorage.setItem("auto_simple_vehicle_search", search);
  };

  const setVehicle = (vehicle: SelectedVehicle) => {
    setSelectedVehicle(vehicle);
    localStorage.setItem("auto_selected_vehicle", JSON.stringify(vehicle));
  };

  const setMake = (make: string) => {
    const updated = { make, model: "", engine: "", year: "" };
    setVehicle(updated);
  };

  const setModel = (model: string) => {
    const updated = { ...selectedVehicle, model, engine: "", year: "" };
    setVehicle(updated);
  };

  const setEngine = (engine: string) => {
    const updated = { ...selectedVehicle, engine, year: "" };
    setVehicle(updated);
  };

  const setYear = (year: string) => {
    const updated = { ...selectedVehicle, year };
    setVehicle(updated);
  };

  const clearVehicle = () => {
    const cleared = { make: "", model: "", engine: "", year: "" };
    setSelectedVehicle(cleared);
    setSimpleSearchState("");
    localStorage.removeItem("auto_selected_vehicle");
    localStorage.removeItem("auto_simple_vehicle_search");
  };

  const isVehicleFiltered = !!(
    selectedVehicle.make ||
    selectedVehicle.model ||
    selectedVehicle.engine ||
    selectedVehicle.year ||
    simpleSearch.trim() !== ""
  );

  return (
    <VehicleContext.Provider
      value={{
        selectedVehicle,
        availableVehicles,
        isLoadingVehicles,
        simpleSearch,
        setSimpleSearch,
        setVehicle,
        setMake,
        setModel,
        setEngine,
        setYear,
        clearVehicle,
        isVehicleFiltered,
      }}
    >
      {children}
    </VehicleContext.Provider>
  );
};

export const useVehicle = (): VehicleContextType => {
  const context = useContext(VehicleContext);
  if (!context) {
    throw new Error(
      "useVehicle deve ser utilizado dentro de um VehicleProvider",
    );
  }
  return context;
};
