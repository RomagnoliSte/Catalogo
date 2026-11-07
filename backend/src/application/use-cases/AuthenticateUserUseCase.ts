import {
  DEMO_USERS,
  JwtTokenService,
} from "../../infrastructure/auth/JwtTokenService.js";
import { User } from "../../domain/entities/User.js";

export interface LoginResult {
  user: User;
  token: string;
}

export class AuthenticateUserUseCase {
  public async execute(
    login: string,
    passwordPlain: string,
  ): Promise<LoginResult | null> {
    const trimmedLogin = login.trim().toLowerCase();

    // Permite login por email (cliente@autopecas.com.br ou vendedor@autopecas.com.br) ou nome simples (cliente ou vendedor)
    const userRecord = DEMO_USERS.find(
      (u) =>
        u.email.toLowerCase() === trimmedLogin ||
        u.name.toLowerCase() === trimmedLogin,
    );

    if (!userRecord) {
      return null;
    }

    const isPasswordValid = await JwtTokenService.comparePassword(
      passwordPlain,
      userRecord.passwordHash,
    );

    if (!isPasswordValid) {
      return null;
    }

    const { passwordHash: _, ...userWithoutPassword } = userRecord;
    const token = JwtTokenService.generateToken(userWithoutPassword);

    return {
      user: userWithoutPassword,
      token,
    };
  }

  public async getProfileById(userId: string): Promise<User | null> {
    const userRecord = DEMO_USERS.find((u) => u.id === userId);
    if (!userRecord) return null;

    const { passwordHash: _, ...userWithoutPassword } = userRecord;
    return userWithoutPassword;
  }
}
