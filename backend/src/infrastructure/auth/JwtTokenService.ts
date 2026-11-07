import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { User } from "../../domain/entities/User.js";
import { env } from "../../config/env.js";

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

// Usuários cadastrados para o ambiente de demonstração
export interface DemoUserRecord extends User {
  passwordHash: string;
}

// Senha pré-calculada para "auto123" usando bcrypt salt 10:
// bcrypt.hashSync('auto123', 10)
const DEMO_PASSWORD_HASH = bcrypt.hashSync("auto123", 10);

export const DEMO_USERS: DemoUserRecord[] = [
  {
    id: "user-01",
    name: "cliente",
    email: "cliente@autopecas.com.br",
    role: "representative",
    avatarInitials: "CC",
    clientAtendente: "Oficina Central Auto Peças",
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: "user-02",
    name: "vendedor",
    email: "vendedor@autopecas.com.br",
    role: "representative",
    avatarInitials: "VC",
    clientAtendente: "Representante comercial",
    passwordHash: DEMO_PASSWORD_HASH,
  },
];

export class JwtTokenService {
  public static generateToken(user: User): string {
    const payload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    return jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
    });
  }

  public static verifyToken(token: string): TokenPayload | null {
    try {
      const decoded = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
      return decoded;
    } catch {
      return null;
    }
  }

  public static async comparePassword(
    plain: string,
    hash: string,
  ): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}
