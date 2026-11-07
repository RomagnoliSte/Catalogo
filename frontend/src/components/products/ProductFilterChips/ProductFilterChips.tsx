import React, { useState } from 'react';
import { Car, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import { CategoryCount, BrandCount } from '../../../types/product';
import { VehicleOption } from '../../../types/vehicle';
import { useVehicle } from '../../../contexts/VehicleContext';
import { useDisplayPreferences } from '../../../contexts/DisplayPreferencesContext';
import { Modal } from '../../common/Modal/Modal';
import { Select } from '../../common/Select/Select';
import { Input } from '../../common/Input/Input';
import { Button } from '../../common/Button/Button';
import styles from './ProductFilterChips.module.css';

export interface ProductFilterChipsProps {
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

export const ProductFilterChips: React.FC<ProductFilterChipsProps> = ({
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
  } = useVehicle();

  const isSimpleMode = preferences.applicationFilterMode === 'simples';
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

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

  const vehicleSummary = [
    selectedVehicle.make,
    selectedVehicle.model,
    selectedVehicle.engine,
    selectedVehicle.year,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div className={styles.container}>
      {/* Barra de Filtros Rápidos (Chips) */}
      <div className={styles.chipsRow}>
        {/* Botão Dropdown / Seletor Grupo */}
        <button
          type="button"
          className={`${styles.chipButton} ${selectedCategories.length > 0 ? styles.chipButtonActive : ''}`}
          onClick={() => setIsFilterModalOpen(true)}
        >
          <span>
            {selectedCategories.length === 0
              ? 'Grupo'
              : selectedCategories.length === 1
              ? selectedCategories[0]
              : `${selectedCategories.length} grupos`}
          </span>
          <ChevronDown size={14} className={styles.chipChevron} />
        </button>

        {/* Botão Dropdown / Seletor Fabricante */}
        <button
          type="button"
          className={`${styles.chipButton} ${selectedBrands.length > 0 ? styles.chipButtonActive : ''}`}
          onClick={() => setIsFilterModalOpen(true)}
        >
          <span>
            {selectedBrands.length === 0
              ? 'Fabricante'
              : selectedBrands.length === 1
              ? selectedBrands[0]
              : `${selectedBrands.length} marcas`}
          </span>
          <ChevronDown size={14} className={styles.chipChevron} />
        </button>

        {/* Botão de Modal de Filtros Avançados */}
        <button
          type="button"
          className={styles.filterIconButton}
          onClick={() => setIsFilterModalOpen(true)}
          title="Filtros avançados"
          aria-label="Filtros avançados"
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* Banner de Aplicação Veicular Destacado */}
      <button
        type="button"
        className={styles.vehicleBanner}
        onClick={() => setIsVehicleModalOpen(true)}
      >
        <div className={styles.bannerLeft}>
          <Car size={18} className={styles.carIcon} />
          <div className={styles.bannerInfo}>
            <span className={styles.bannerLabel}>
              {isSimpleMode ? 'BUSCA POR APLICAÇÃO' : 'APLICAÇÃO VEICULAR'}
            </span>
            <span className={styles.bannerVehicle}>
              {isSimpleMode
                ? (simpleSearch ? `Aplicação: ${simpleSearch}` : 'Buscar aplicação (ex: Gol, Civic...)')
                : (vehicleSummary || 'Selecionar veículo compatível')}
            </span>
          </div>
        </div>
        <ChevronDown size={16} className={styles.bannerChevron} />
      </button>

      {/* Modal de Seleção Veicular / Aplicação */}
      <Modal
        isOpen={isVehicleModalOpen}
        onClose={() => setIsVehicleModalOpen(false)}
        title={isSimpleMode ? "Buscar por Aplicação" : "Selecionar Aplicação Veicular"}
      >
        <div className={styles.modalBody}>
          {isSimpleMode ? (
            <>
              <Input
                label="Aplicação / Veículo"
                placeholder="Ex: Gol 1.6, Corolla, Civic 2018..."
                value={simpleSearch}
                onChange={(e) => setSimpleSearch(e.target.value)}
                leftIcon={<Search size={16} />}
              />
              <div className={styles.modalActions}>
                <Button
                  variant="ghost"
                  onClick={() => {
                    clearVehicle();
                    setIsVehicleModalOpen(false);
                  }}
                >
                  Limpar
                </Button>
                <Button variant="primary" onClick={() => setIsVehicleModalOpen(false)}>
                  Concluir
                </Button>
              </div>
            </>
          ) : (
            <>
              <Select
                label="Montadora"
                options={makeOptions}
                value={selectedVehicle.make}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setMake(e.target.value)}
                placeholder="Selecione a montadora..."
              />
              <Select
                label="Modelo"
                options={modelOptions}
                value={selectedVehicle.model}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setModel(e.target.value)}
                disabled={!selectedVehicle.make}
                placeholder="Selecione o modelo..."
              />
              <Select
                label="Motorização"
                options={engineOptions}
                value={selectedVehicle.engine}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setEngine(e.target.value)}
                disabled={!selectedVehicle.model}
                placeholder="Selecione o motor..."
              />
              <Select
                label="Ano do Veículo"
                options={yearOptions}
                value={selectedVehicle.year}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setYear(e.target.value)}
                disabled={!selectedVehicle.engine}
                placeholder="Selecione o ano..."
              />

              <div className={styles.modalActions}>
                <Button
                  variant="ghost"
                  onClick={() => {
                    clearVehicle();
                    setIsVehicleModalOpen(false);
                  }}
                >
                  Limpar Veículo
                </Button>
                <Button variant="primary" onClick={() => setIsVehicleModalOpen(false)}>
                  Aplicar Filtro
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>

      {/* Modal de Filtros Gerais (Tablet / Mobile) */}
      <Modal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Filtros de Peças"
      >
        <div className={styles.modalBody}>
          <div className={styles.filterSection}>
            <div className={styles.modalSectionHeader}>
              <h4>Grupo de Peças</h4>
              {selectedCategories.length > 0 && (
                <button
                  type="button"
                  className={styles.modalClearSmallBtn}
                  onClick={onClearCategories}
                >
                  Limpar grupos
                </button>
              )}
            </div>
            <div className={styles.modalOptionsGrid}>
              <label className={styles.modalCheckLabel}>
                <input
                  type="checkbox"
                  checked={selectedCategories.length === 0}
                  onChange={onClearCategories}
                />
                <span>Todos os grupos</span>
              </label>
              {categories.map((c) => (
                <label key={c.name} className={styles.modalCheckLabel}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(c.name)}
                    onChange={() => onToggleCategory(c.name)}
                  />
                  <span>{c.name} ({c.count})</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.filterSection}>
            <div className={styles.modalSectionHeader}>
              <h4>Fabricantes</h4>
              {selectedBrands.length > 0 && (
                <button
                  type="button"
                  className={styles.modalClearSmallBtn}
                  onClick={onClearBrands}
                >
                  Limpar fabricantes
                </button>
              )}
            </div>
            <div className={styles.modalOptionsGrid}>
              <label className={styles.modalCheckLabel}>
                <input
                  type="checkbox"
                  checked={selectedBrands.length === 0}
                  onChange={onClearBrands}
                />
                <span>Mostrar todos</span>
              </label>
              {brands.map((b) => (
                <label key={b.name} className={styles.modalCheckLabel}>
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(b.name)}
                    onChange={() => onToggleBrand(b.name)}
                  />
                  <span>{b.name} ({b.count})</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.modalActions}>
            <Button
              variant="ghost"
              onClick={() => {
                onClearFilters();
                setIsFilterModalOpen(false);
              }}
            >
              Limpar Tudo
            </Button>
            <Button variant="primary" onClick={() => setIsFilterModalOpen(false)}>
              Ver Resultados
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
