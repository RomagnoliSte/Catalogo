import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './infrastructure/logging/PinoLogger.js';

const app = createApp();

app.listen(env.PORT, () => {
  logger.info(`Servidor backend rodando na porta ${env.PORT}`);
  logger.info(`Swagger UI disponível em http://localhost:${env.PORT}/api/docs`);
  logger.info(`Provedor de produtos ativo: ${env.PRODUCT_PROVIDER.toUpperCase()}`);
});

