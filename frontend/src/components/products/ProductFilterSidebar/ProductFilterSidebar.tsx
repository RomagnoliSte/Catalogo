import React from 'react';
import { Car, Search } from 'lucide-react';
import { CategoryCount, BrandCount } from '../../../types/product';
import { VehicleOption } from '../../../types/vehicle';
import { useVehicle } from '../../../contexts/VehicleContext';
import { useDisplayPreferences } from '../../../contexts/DisplayPreferencesContext';
import { Select } from '../../common/Select/Select';
import { Input } from '../../common/Input/Input';
import styles from './ProductFilterSidebar.module.css';

export interface ProductFilterSidebarProps {
  categories: CategoryCount[];
  brands: BrandCount[];
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  onClearCategories: () => void;
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;
  onClearBrands: () => void;
  onClearFilters: () => void;
}

export const ProductFilterSidebar: React.FC<ProductFilterSidebarProps> = ({
  categories,
  brands,
  selectedCategories,
  onToggleCategory,
  onClearCategories,
  selectedBrands,
  onToggleBrand,
  onClearBrands,
  onClearFilters,
}) => {
  const { preferences } = useDisplayPreferences();
  const {
    selectedVehicle,
    availableVehicles,
    simpleSearch,
    setSimpleSearch,
    setMake,
    setModel,
    setEngine,
    setYear,
    clearVehicle,
    isVehicleFiltered,
  } = useVehicle();

  const isSimpleMode = preferences.applicationFilterMode === 'simples';

  // Opções dinâmicas de modelos, motores e anos baseados na montadora selecionada
  const currentMakeObj = availableVehicles.find(
    (v: VehicleOption) => v.make.toLowerCase() === selectedVehicle.make.toLowerCase()
  );

  const modelOptions =
    currentMakeObj?.models.map((m: { name: string }) => ({ value: m.name, label: m.name })) || [];

  const currentModelObj = currentMakeObj?.models.find(
    (m: { name: string }) => m.name.toLowerCase() === selectedVehicle.model.toLowerCase()
  );

  const engineOptions =
    currentModelObj?.engines.map((e: { name: string }) => ({ value: e.name, label: e.name })) || [];

  const currentEngineObj = currentModelObj?.engines.find(
    (e: { name: string }) => e.name === selectedVehicle.engine
  );

  const yearOptions =
    currentEngineObj?.years.map((y: string) => ({ value: y, label: y })) || [];

  const makeOptions = availableVehicles.map((v: VehicleOption) => ({
    value: v.make,
    label: v.make,
  }));

  return (
    <aside className={styles.sidebar}>
      {/* Header com Ação de Limpar */}
      <div className={styles.header}>
        <h2 className={styles.title}>Filtros</h2>
        <button
          type="button"
          className={styles.clearBtn}
          onClick={onClearFilters}
        >
          Limpar
        </button>
      </div>

      {/* Bloco Aplicação Veicular */}
      <div className={styles.section}>
        <div className={styles.sectionTitleRow}>
          <Car size={16} className={styles.sectionIcon} />
          <span className={styles.sectionTitle}>
            {isSimpleMode ? 'Aplicação (Busca simples)' : 'Aplicação'}
          </span>
          {isVehicleFiltered && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={clearVehicle}
              style={{ marginLeft: 'auto', fontSize: '0.75rem' }}
              title="Limpar apenas filtro de veículo"
            >
              Limpar veículo
            </button>
          )}
        </div>

        {isSimpleMode ? (
          <div className={styles.simpleSearchWrapper}>
            <Input
              placeholder="Ex: Gol 1.6, Corolla, Civic..."
              value={simpleSearch}
              onChange={(e) => setSimpleSearch(e.target.value)}
              leftIcon={<Search size={16} />}
            />
            {simpleSearch && (
              <button
                type="button"
                className={styles.clearSimpleBtn}
                onClick={() => setSimpleSearch('')}
              >
                Limpar aplicação
              </button>
            )}
          </div>
        ) : (
          <div className={styles.vehicleFields}>
            <Select
              label="Montadora"
              options={makeOptions}
              value={selectedVehicle.make}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setMake(e.target.value)}
              placeholder="Selecione..."
            />
            <Select
              label="Modelo"
              options={modelOptions}
              value={selectedVehicle.model}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setModel(e.target.value)}
              disabled={!selectedVehicle.make}
              placeholder="Selecione..."
            />
            <Select
              label="Motor"
              options={engineOptions}
              value={selectedVehicle.engine}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setEngine(e.target.value)}
              disabled={!selectedVehicle.model}
              placeholder="Selecione..."
            />
            <Select
              label="Ano"
              options={yearOptions}
              value={selectedVehicle.year}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setYear(e.target.value)}
              disabled={!selectedVehicle.engine}
              placeholder="Selecione..."
            />
          </div>
        )}
      </div>

      {/* Bloco Grupo (Categorias) */}
      <div className={styles.section}>
        <div className={styles.sectionTitleRow}>
          <span className={styles.sectionTitle}>Grupo</span>
          {selectedCategories.length > 0 && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={onClearCategories}
              style={{ marginLeft: 'auto', fontSize: '0.75rem' }}
              title="Limpar seleção de grupos"
            >
              Limpar
            </button>
          )}
        </div>
        <div className={styles.checkList}>
          <label className={styles.checkItem}>
            <input
              type="checkbox"
              checked={selectedCategories.length === 0}
              onChange={onClearCategories}
              className={styles.checkInput}
            />
            <span className={styles.checkLabel}>Todos os grupos</span>
          </label>

          {categories.map((cat) => (
            <label key={cat.name} className={styles.checkItem}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.name)}
                onChange={() => onToggleCategory(cat.name)}
                className={styles.checkInput}
              />
              <span className={styles.checkLabel}>
                {cat.name} ({cat.count})
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Bloco Fabricante */}
      <div className={styles.section}>
        <div className={styles.sectionTitleRow}>
          <span className={styles.sectionTitle}>Fabricante</span>
          {selectedBrands.length > 0 && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={onClearBrands}
              style={{ marginLeft: 'auto', fontSize: '0.75rem' }}
              title="Limpar seleção de fabricantes"
            >
              Limpar
            </button>
          )}
        </div>
        <div className={styles.checkList}>
          <label className={styles.checkItem}>
            <input
              type="checkbox"
              checked={selectedBrands.length === 0}
              onChange={onClearBrands}
              className={styles.checkInput}
            />
            <span className={styles.checkLabel}>Mostrar todos</span>
          </label>

          {brands.map((b) => (
            <label key={b.name} className={styles.checkItem}>
              <input
                type="checkbox"
                checked={selectedBrands.includes(b.name)}
                onChange={() => onToggleBrand(b.name)}
                className={styles.checkInput}
              />
              <span className={styles.checkLabel}>
                {b.name} ({b.count})
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};
