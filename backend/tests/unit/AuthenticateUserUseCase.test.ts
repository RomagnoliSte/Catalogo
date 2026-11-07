import { describe, it, expect } from "vitest";
import { AuthenticateUserUseCase } from "../../src/application/use-cases/AuthenticateUserUseCase.js";

describe("AuthenticateUserUseCase", () => {
  const useCase = new AuthenticateUserUseCase();

  it("deve autenticar usuário válido com email e senha corretos", async () => {
    const result = await useCase.execute("cliente@autopecas.com.br", "auto123");
    expect(result).not.toBeNull();
    expect(result?.user.name).toBe("cliente");
    expect(result?.token).toBeDefined();
    expect(result?.token.length).toBeGreaterThan(10);
  });

  it("deve autenticar usuário válido usando nome de usuário simples", async () => {
    const result = await useCase.execute("cliente", "auto123");
    expect(result).not.toBeNull();
    expect(result?.user.name).toBe("cliente");
  });

  it("deve rejeitar senha incorreta", async () => {
    const result = await useCase.execute(
      "cliente@autopecas.com.br",
      "senha_errada",
    );
    expect(result).toBeNull();
  });

  it("deve rejeitar usuário inexistente", async () => {
    const result = await useCase.execute(
      "naoexiste@autopecas.com.br",
      "auto123",
    );
    expect(result).toBeNull();
  });
});
