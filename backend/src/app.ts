import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import productRoutes from './presentation/routes/productRoutes.js';
import authRoutes from './presentation/routes/authRoutes.js';
import { errorMiddleware } from './presentation/middlewares/errorMiddleware.js';
import { swaggerDocument } from './presentation/docs/swaggerConfig.js';
import { logger } from './infrastructure/logging/PinoLogger.js';

export function createApp(): Express {
  const app = express();

  // Segurança com Helmet (permitindo inline scripts para Swagger se necessário)
  app.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );

  // CORS configurável
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(',').map((o) => o.trim()),
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(express.json());

  // Logging de requisições simples
  app.use((req, _res, next) => {
    logger.info({ method: req.method, path: req.path }, 'HTTP Request');
    next();
  });

  // Documentação Swagger em /api/docs
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Catálogo API',
      timestamp: new Date().toISOString(),
      provider: env.PRODUCT_PROVIDER,
    });
  });

  // Rotas da API
  app.use('/api', productRoutes);
  app.use('/api', authRoutes);

  // Middleware de erro centralizado
  app.use(errorMiddleware);

  return app;
}
