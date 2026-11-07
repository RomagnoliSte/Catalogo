import { Request, Response, NextFunction } from 'express';
import { JwtTokenService, TokenPayload } from '../../infrastructure/auth/JwtTokenService.js';

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      error: {
        message: 'Acesso negado. Token de autenticação não fornecido.',
        statusCode: 401,
      },
    });
    return;
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    res.status(401).json({
      success: false,
      error: {
        message: 'Acesso negado. Token inválido.',
        statusCode: 401,
      },
    });
    return;
  }

  const payload = JwtTokenService.verifyToken(token);

  if (!payload) {
    res.status(401).json({
      success: false,
      error: {
        message: 'Token expirado ou inválido. Por favor, realize login novamente.',
        statusCode: 401,
      },
    });
    return;
  }

  req.user = payload;
  next();
}

