import { describe, it, expect } from 'vitest';
import { applyFiltersAndPagination } from '../../src/infrastructure/providers/ProductFilterHelper.js';
import { CANONICAL_AUTO_PARTS } from '../../src/infrastructure/providers/AutoPartsCatalogEnricher.js';

describe('ProductFilterHelper', () => {
  it('deve retornar todos os produtos sem filtros', () => {
    const result = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, {});
    expect(result.total).toBe(CANONICAL_AUTO_PARTS.length);
    expect(result.products.length).toBe(CANONICAL_AUTO_PARTS.length);
  });

  it('deve filtrar produtos por termo de busca no título ou código', () => {
    const resultTitle = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { search: 'pastilha' });
    expect(resultTitle.total).toBe(1);
    expect(resultTitle.products[0]?.title).toContain('Pastilha');

    const resultCode = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { search: 'OC 90' });
    expect(resultCode.total).toBe(1);
    expect(resultCode.products[0]?.referenceCode).toBe('OC 90');
  });

  it('deve filtrar produtos por categoria / grupo', () => {
    const result = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { category: 'Freios' });
    expect(result.total).toBe(2);
    expect(result.products.every((p) => p.category === 'Freios')).toBe(true);
  });

  it('deve permitir filtrar por múltiplas categorias / grupos com array ou vírgula', () => {
    const resultArr = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { category: ['Freios', 'Filtros'] });
    expect(resultArr.total).toBe(4);
    expect(resultArr.products.every((p) => p.category === 'Freios' || p.category === 'Filtros')).toBe(true);

    const resultCsv = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { category: 'Freios,Filtros' });
    expect(resultCsv.total).toBe(4);
  });

  it('deve filtrar produtos por fabricante', () => {
    const result = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { brand: 'MAHLE' });
    expect(result.total).toBe(2);
    expect(result.products.every((p) => p.brand === 'MAHLE')).toBe(true);
  });

  it('deve ordenar produtos por preço crescente e decrescente', () => {
    const asc = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { sortBy: 'price_asc' });
    expect(asc.products[0]?.price).toBeLessThanOrEqual(asc.products[1]?.price || 0);

    const desc = applyFiltersAndPagination(CANONICAL_AUTO_PARTS, { sortBy: 'price_desc' });
    expect(desc.products[0]?.price).toBeGreaterThanOrEqual(desc.products[1]?.price || 0);
  });
});

