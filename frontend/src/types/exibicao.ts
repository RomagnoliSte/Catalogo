export type DisplayMode = 'enxuto' | 'completo';
export type ApplicationFilterMode = 'simples' | 'especifica';

export interface DisplayPreferences {
  mode: DisplayMode;
  applicationFilterMode: ApplicationFilterMode; // 'simples' (busca textual livre) ou 'especifica' (múltiplos campos)
  showTitle: boolean;         // Sempre true
  showBrand: boolean;         // Mostra a marca
  showReferenceCode: boolean; // Mostra o código de referência (ex: FRASLE - 12345)
  showStock: boolean;         // Mostra a quantidade disponível / disponibilidade
  showPrice: boolean;         // Valores visíveis ou ocultos
  showPhoto: boolean;         // Imagens visíveis ou ocultas
}

