import React, { useEffect, useState, useMemo } from "react";
import { Search, ArrowUpDown } from "lucide-react";
import { Product, CategoryCount, BrandCount } from "../../types/product";
import { productService } from "../../services/productService";
import { useDisplayPreferences } from "../../contexts/DisplayPreferencesContext";
import { useVehicle } from "../../contexts/VehicleContext";
import { Navbar } from "../../components/layout/Navbar/Navbar";
import { ContextHeader } from "../../components/layout/ContextHeader/ContextHeader";
import { MobileBottomNav } from "../../components/layout/MobileBottomNav/MobileBottomNav";
import { ProductCardGrid } from "../../components/products/ProductCardGrid/ProductCardGrid";
import { ProductCardList } from "../../components/products/ProductCardList/ProductCardList";
import { ProductFilterSidebar } from "../../components/products/ProductFilterSidebar/ProductFilterSidebar";
import { ProductFilterChips } from "../../components/products/ProductFilterChips/ProductFilterChips";
import { Spinner } from "../../components/common/Spinner/Spinner";
import { EmptyState } from "../../components/common/EmptyState/EmptyState";
import styles from "./CatalogPage.module.css";

export const CatalogPage: React.FC = () => {
  const { preferences } = useDisplayPreferences();
  const { selectedVehicle, simpleSearch, clearVehicle } = useVehicle();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryCount[]>([]);
  const [brands, setBrands] = useState<BrandCount[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Filtros locais
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<
    "relevance" | "price_asc" | "price_desc" | "name"
  >("relevance");

  useEffect(() => {
    let isMounted = true;

    async function loadCatalog() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const isSimple = preferences.applicationFilterMode === "simples";
        const response = await productService.getProducts({
          search: searchTerm,
          category: selectedCategories.length > 0 ? selectedCategories : undefined,
          brand: selectedBrands.length > 0 ? selectedBrands : undefined,
          application: isSimple ? (simpleSearch || undefined) : undefined,
          vehicleMake: !isSimple ? (selectedVehicle.make || undefined) : undefined,
          vehicleModel: !isSimple ? (selectedVehicle.model || undefined) : undefined,
          vehicleEngine: !isSimple ? (selectedVehicle.engine || undefined) : undefined,
          vehicleYear: !isSimple ? (selectedVehicle.year || undefined) : undefined,
          sortBy,
        });

        if (isMounted) {
          setProducts(response.products);
          setCategories(response.categories);
          setBrands(response.brands);
          setTotal(response.total);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Falha ao carregar catálogo:", err);
          setErrorMessage(
            "Não foi possível carregar as peças. Verifique se o servidor está ativo.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    const timer = setTimeout(loadCatalog, 150);
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [
    searchTerm,
    selectedCategories,
    selectedBrands,
    selectedVehicle,
    simpleSearch,
    preferences.applicationFilterMode,
    sortBy,
  ]);

  const handleToggleCategory = (catName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catName)
        ? prev.filter((c) => c !== catName)
        : [...prev, catName]
    );
  };

  const handleClearCategories = () => {
    setSelectedCategories([]);
  };

  const handleToggleBrand = (brandName: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  };

  const handleClearBrands = () => {
    setSelectedBrands([]);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    clearVehicle();
  };

  const vehicleSummary = useMemo(() => {
    if (preferences.applicationFilterMode === "simples") {
      return simpleSearch ? `Aplicação: "${simpleSearch}"` : "";
    }
    return [
      selectedVehicle.make,
      selectedVehicle.model,
      selectedVehicle.engine,
      selectedVehicle.year,
    ]
      .filter(Boolean)
      .join(" ");
  }, [selectedVehicle, simpleSearch, preferences.applicationFilterMode]);

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.container}>
          <ContextHeader
            breadcrumb="CATÁLOGO"
            title="A peça certa para você."
          />

          {/* Barra de Pesquisa Proeminente */}
          <div className={styles.searchBarWrapper}>
            <div className={styles.searchInputBox}>
              <Search size={20} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Busque por peça ou código"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
              {searchTerm && (
                <button
                  type="button"
                  className={styles.searchClearBtn}
                  onClick={() => setSearchTerm("")}
                >
                  Limpar
                </button>
              )}
            </div>
          </div>

          {/* Filtros em Chips para Tablet e Mobile */}
          <ProductFilterChips
            categories={categories}
            brands={brands}
            selectedCategories={selectedCategories}
            onToggleCategory={handleToggleCategory}
            onClearCategories={handleClearCategories}
            selectedBrands={selectedBrands}
            onToggleBrand={handleToggleBrand}
            onClearBrands={handleClearBrands}
            onClearFilters={handleClearFilters}
          />

          {/* Barra de Contagem e Ordenação */}
          <div className={styles.metaBar}>
            <div className={styles.metaCount}>
              <span className={styles.countText}>
                {total} {total === 1 ? "peça" : "peças"}
                {vehicleSummary && ` · ${vehicleSummary}`}
              </span>
            </div>

            <div className={styles.sortWrapper}>
              <ArrowUpDown size={14} className={styles.sortIcon} />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as
                    | "relevance"
                    | "price_asc"
                    | "price_desc"
                    | "name",
                  )
                }
                className={styles.sortSelect}
              >
                <option value="relevance">Relevância ↓</option>
                <option value="price_asc">Menor Preço</option>
                <option value="price_desc">Maior Preço</option>
                <option value="name">Nome A-Z</option>
              </select>
            </div>
          </div>

          {/* Área Principal: Sidebar + Produtos */}
          <div className={styles.contentLayout}>
            {/* Sidebar Desktop */}
            <ProductFilterSidebar
              categories={categories}
              brands={brands}
              selectedCategories={selectedCategories}
              onToggleCategory={handleToggleCategory}
              onClearCategories={handleClearCategories}
              selectedBrands={selectedBrands}
              onToggleBrand={handleToggleBrand}
              onClearBrands={handleClearBrands}
              onClearFilters={handleClearFilters}
            />

            {/* Grid ou Lista de Peças */}
            <div className={styles.productsArea}>
              {isLoading ? (
                <Spinner text="Consultando disponibilidade de autopeças..." />
              ) : errorMessage ? (
                <EmptyState
                  title="Erro ao carregar catálogo"
                  description={errorMessage}
                  actionLabel="Tentar Novamente"
                  onAction={() => window.location.reload()}
                />
              ) : products.length === 0 ? (
                <EmptyState
                  title="Nenhuma peça encontrada"
                  description="Tente ajustar sua busca ou limpar os filtros de aplicação veicular e grupo."
                  actionLabel="Limpar Filtros"
                  onAction={handleClearFilters}
                />
              ) : preferences.mode === "enxuto" ? (
                /* Modo Enxuto: Lista Compacta */
                <div className={styles.listViewContainer}>
                  {products.map((product) => (
                    <ProductCardList key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                /* Modo Completo: Grid de Cards */
                <div className={styles.gridViewContainer}>
                  {products.map((product) => (
                    <ProductCardGrid key={product.id} product={product} />
                  ))}
                </div>
              )}

              {/* Mensagem de Fim de Catálogo */}
              {!isLoading && products.length > 0 && (
                <div className={styles.catalogEndNotice}>
                  <span>Todas as peças filtradas foram exibidas.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Navegação Inferior Mobile */}
      <MobileBottomNav />
    </div>
  );
};
