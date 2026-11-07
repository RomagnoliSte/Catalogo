import { Request, Response, NextFunction } from 'express';
import { logger } from '../../infrastructure/logging/PinoLogger.js';

export class AppError extends Error {
  constructor(public message: string, public statusCode: number = 400) {
    super(message);
    this.name = 'AppError';
  }
}

export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    logger.warn({ err: err.message, status: err.statusCode }, 'Erro de negócio');
    res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        statusCode: err.statusCode,
      },
    });
    return;
  }

  logger.error({ err }, 'Erro inesperado no servidor');
  res.status(500).json({
    success: false,
    error: {
      message: 'Ocorreu um erro interno no servidor.',
      statusCode: 500,
    },
  });
}

