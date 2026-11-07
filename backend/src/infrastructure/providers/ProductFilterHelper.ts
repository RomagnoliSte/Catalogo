import { Product, ProductQueryParams, ProductListResponse } from '../../domain/entities/Product.js';

export function applyFiltersAndPagination(
  allProducts: Product[],
  params: ProductQueryParams
): ProductListResponse {
  let filtered = [...allProducts];

  // Filtro de busca textual (título, código de referência, marca, categoria, aplicação)
  if (params.search && params.search.trim()) {
    const q = params.search.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        (p.title && p.title.toLowerCase().includes(q)) ||
        (p.referenceCode && p.referenceCode.toLowerCase().includes(q)) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q)) ||
        (p.application && p.application.toLowerCase().includes(q))
    );
  }

  // Filtro por Categoria / Grupo (suporta único valor ou múltiplos grupos)
  if (params.category) {
    const rawCategories = Array.isArray(params.category)
      ? params.category
      : typeof params.category === 'string'
      ? params.category.split(',')
      : [];

    const activeCategories = rawCategories
      .map((c) => c.trim().toLowerCase())
      .filter((c) => c && c !== 'todos os grupos' && c !== 'all');

    if (activeCategories.length > 0) {
      filtered = filtered.filter(
        (p) => p.category && activeCategories.includes(p.category.toLowerCase())
      );
    }
  }

  // Filtro por Marca / Fabricante (suporta único valor ou múltiplas marcas)
  if (params.brand) {
    const rawBrands = Array.isArray(params.brand)
      ? params.brand
      : typeof params.brand === 'string'
      ? params.brand.split(',')
      : [];

    const activeBrands = rawBrands
      .map((b) => b.trim().toLowerCase())
      .filter((b) => b && b !== 'todas as marcas' && b !== 'all');

    if (activeBrands.length > 0) {
      filtered = filtered.filter(
        (p) => p.brand && activeBrands.includes(p.brand.toLowerCase())
      );
    }
  }

  // Filtro de Aplicação Simples (busca textual livre no campo de aplicação e nos veículos compatíveis)
  if (params.application && params.application.trim()) {
    const appQuery = params.application.toLowerCase().trim();
    filtered = filtered.filter((p) => {
      const matchAppText = p.application?.toLowerCase().includes(appQuery);
      const matchCompatible = p.compatibleVehicles?.some((v) =>
        v.make?.toLowerCase().includes(appQuery) ||
        v.model?.toLowerCase().includes(appQuery) ||
        v.engine?.toLowerCase().includes(appQuery) ||
        v.yearRange?.toLowerCase().includes(appQuery)
      );
      return matchAppText || matchCompatible;
    });
  }

  // Filtro por Aplicação Veicular Específica (Montadora, Modelo, Motor, Ano)
  if (params.vehicleMake && params.vehicleMake.trim()) {
    const make = params.vehicleMake.toLowerCase().trim();
    filtered = filtered.filter((p) =>
      p.compatibleVehicles?.some((v) =>
        v.make?.toLowerCase() === make &&
        (!params.vehicleModel || v.model?.toLowerCase() === params.vehicleModel.toLowerCase().trim())
      )
    );
  }

  // Ordenação
  if (params.sortBy) {
    switch (params.sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'relevance':
      default:
        // Ordem canônica padrão de relevância
        break;
    }
  }

  // Calcular contadores dinâmicos de categorias e marcas baseados no universo filtrado
  const categoryCounts = new Map<string, number>();
  const brandCounts = new Map<string, number>();

  for (const product of allProducts) {
    categoryCounts.set(product.category, (categoryCounts.get(product.category) || 0) + 1);
    brandCounts.set(product.brand, (brandCounts.get(product.brand) || 0) + 1);
  }

  const categories = Array.from(categoryCounts.entries()).map(([name, count]) => ({
    name,
    count,
  }));

  const brands = Array.from(brandCounts.entries()).map(([name, count]) => ({
    name,
    count,
  }));

  const total = filtered.length;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.max(1, Number(params.limit) || 20);
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedProducts = filtered.slice(startIndex, startIndex + limit);

  return {
    products: paginatedProducts,
    total,
    page,
    limit,
    totalPages,
    categories,
    brands,
  };
}

