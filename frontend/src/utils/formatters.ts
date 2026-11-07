export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatAvailability(quantity: number = 0, unit: string = 'un.'): {
  isAvailable: boolean;
  label: string;
} {
  const qty = quantity ?? 0;
  if (qty <= 0) {
    return {
      isAvailable: false,
      label: 'Indisponível',
    };
  }

  const unitLabel = unit === 'jg.' ? (qty === 1 ? 'jogo' : 'jogos') : (qty === 1 ? 'unidade' : 'un.');
  return {
    isAvailable: true,
    label: `Disponível · ${qty} ${unitLabel}`,
  };
}

