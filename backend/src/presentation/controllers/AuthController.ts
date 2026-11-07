import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AuthenticateUserUseCase } from '../../application/use-cases/AuthenticateUserUseCase.js';
import { AuthenticatedRequest } from '../middlewares/authMiddleware.js';
import { AppError } from '../middlewares/errorMiddleware.js';

const loginSchema = z.object({
  login: z.string().min(1, 'O login ou e-mail é obrigatório.'),
  password: z.string().min(1, 'A senha é obrigatória.'),
});

export class AuthController {
  private authenticateUserUseCase: AuthenticateUserUseCase;

  constructor() {
    this.authenticateUserUseCase = new AuthenticateUserUseCase();
  }

  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new AppError(`Dados de login inválidos: ${parsed.error.errors.map((e) => e.message).join(', ')}`, 400);
      }

      const { login, password } = parsed.data;
      const result = await this.authenticateUserUseCase.execute(login, password);

      if (!result) {
        throw new AppError('Credenciais inválidas. Verifique seu login e senha.', 401);
      }

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  public me = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user?.userId) {
        throw new AppError('Usuário não autenticado.', 401);
      }

      const user = await this.authenticateUserUseCase.getProfileById(req.user.userId);
      if (!user) {
        throw new AppError('Usuário não encontrado.', 404);
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };
}

