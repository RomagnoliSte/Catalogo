import { describe, it, expect } from 'vitest';
import { formatCurrency, formatAvailability } from '../../src/utils/formatters';

describe('Formatters', () => {
  it('deve formatar valor monetário em BRL corretamente', () => {
    const formatted = formatCurrency(189.90);
    // Deve conter R$ e 189,90
    expect(formatted).toContain('189,90');
    expect(formatted).toContain('R$');
  });

  it('deve formatar disponibilidade em estoque positiva com jogos', () => {
    const avail = formatAvailability(48, 'jg.');
    expect(avail.isAvailable).toBe(true);
    expect(avail.label).toBe('Disponível · 48 jogos');
  });

  it('deve formatar disponibilidade zerada como indisponível', () => {
    const avail = formatAvailability(0, 'un.');
    expect(avail.isAvailable).toBe(false);
    expect(avail.label).toBe('Indisponível');
  });
});

