import { IProductProvider } from '../../domain/providers/IProductProvider.js';
import { DummyJsonAdapter } from './DummyJsonAdapter.js';
import { FakeStoreAdapter } from './FakeStoreAdapter.js';
import { env } from '../../config/env.js';
import { logger } from '../logging/PinoLogger.js';

export class ProductProviderFactory {
  private static instance: IProductProvider | null = null;

  public static getProvider(providerName: string = env.PRODUCT_PROVIDER): IProductProvider {
    if (this.instance && this.instance.name === providerName) {
      return this.instance;
    }

    logger.info(`Iniciando provedor de produtos: ${providerName.toUpperCase()}`);

    switch (providerName.toLowerCase()) {
      case 'fakestore':
        this.instance = new FakeStoreAdapter();
        break;
      case 'dummyjson':
      default:
        this.instance = new DummyJsonAdapter();
        break;
    }

    return this.instance;
  }

  // Permite sobrescrever o provedor em tempo de teste ou injeção direta
  public static setProvider(provider: IProductProvider): void {
    this.instance = provider;
  }
}

