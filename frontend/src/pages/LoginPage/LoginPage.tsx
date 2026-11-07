import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User as UserIcon,
  Lock,
  ArrowRight,
  ShieldCheck,
  Headphones,
  Wrench,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { Input } from "../../components/common/Input/Input";
import { Button } from "../../components/common/Button/Button";
import { ThemeToggle } from "../../components/common/ThemeToggle/ThemeToggle";
import styles from "./LoginPage.module.css";

export const LoginPage = () => {
  const [loginInput, setLoginInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await login(loginInput, passwordInput);
      navigate("/");
    } catch (err: unknown) {
      if (err && typeof err === "object" && "response" in err) {
        const axiosErr = err as {
          response?: { data?: { error?: { message?: string } } };
        };
        setError(
          axiosErr.response?.data?.error?.message || "Falha ao autenticar.",
        );
      } else {
        setError("Falha de conexão com a API.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      {/* Coluna Esquerda Decorativa (Desktop) */}
      <div className={styles.leftColumn}>
        <div className={styles.leftHeader}>
          <div className={styles.logoSquare}>
            <span>AP</span>
          </div>
          <div className={styles.brandInfo}>
            <span className={styles.brandTitle}>Auto Peças</span>
            <span className={styles.brandSubtitle}>
              DISTRIBUIDORA AUTOMOTIVA
            </span>
          </div>
        </div>

        <div className={styles.leftHero}>
          <div className={styles.heroTagRow}>
            <span className={styles.orangeLine} />
            <span className={styles.heroTag}>SEU CATÁLOGO DE AUTOPEÇAS</span>
          </div>

          <h1 className={styles.heroTitle}>A peça certa para você.</h1>
          <p className={styles.heroDesc}>
            Encontre peças e consulte aplicações em um só lugar.
          </p>
        </div>

        <div className={styles.leftFooter}>
          <Wrench size={18} className={styles.wrenchIcon} />
          <span>Conectando peças, oficinas e bons negócios.</span>
        </div>
      </div>

      {/* Coluna Direita (Formulário) */}
      <div className={styles.rightColumn}>
        {/* Top bar com suporte e ThemeToggle */}
        <div className={styles.topRightBar}>
          <ThemeToggle />
          <a
            href="#suporte"
            className={styles.supportLink}
            onClick={(e) => e.preventDefault()}
          >
            <Headphones size={16} />
            <span>Fale com a Auto Peças</span>
          </a>
        </div>

        {/* Card Central de Login */}
        <div className={styles.loginCard}>
          {/* Top header visível apenas no Tablet */}
          <div className={styles.tabletCardHeader}>
            <span className={styles.orangeLine} />
            <h2>A peça certa para cada você.</h2>
            <p>Consulte nosso catálogo.</p>
          </div>

          <div className={styles.cardContent}>
            <span className={styles.cardTag}>CATÁLOGO AUTO PEÇAS</span>
            <h2 className={styles.cardTitle}>Explore nosso catálogo</h2>
            <p className={styles.cardSubtitle}>
              Use seu login e senha para consultar peças.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              {error && <div className={styles.errorMessage}>{error}</div>}

              <Input
                label="Login"
                placeholder="Digite seu login"
                leftIcon={<UserIcon size={18} />}
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                required
              />

              <Input
                label="Senha"
                placeholder="Digite sua senha"
                leftIcon={<Lock size={18} />}
                isPassword
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
              />

              <div className={styles.forgotPasswordRow}>
                <a
                  href="#esqueci"
                  className={styles.forgotPassword}
                  onClick={(e) => {
                    e.preventDefault();
                    alert(
                      "Para recuperar o acesso, solicite à administração da Auto Peças.",
                    );
                  }}
                >
                  Esqueci a senha
                </a>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isLoading}
                icon={<ArrowRight size={18} />}
                iconPosition="right"
              >
                {isLoading ? "Entrando..." : "Entrar"}
              </Button>

              <div className={styles.securityNote}>
                <ShieldCheck size={16} className={styles.shieldIcon} />
                <span>Acesso exclusivo para clientes e representantes</span>
              </div>

              <div className={styles.divider} />

              <div className={styles.requestAccess}>
                <strong>Ainda não tem acesso?</strong>
                <span>Solicite seu login à equipe da Auto Peças.</span>
              </div>

              <div className={styles.demoCredentialsBox}>
                <span>
                  <strong>Ambiente de Demonstração</strong>:
                </span>
                <span>
                  Login: <code>cliente@autopecas.com.br</code> | Senha:{" "}
                  <code>auto123</code>
                </span>
              </div>
            </form>
          </div>
        </div>

        {/* Rodapé institucional */}
        <footer className={styles.pageFooter}>
          <span>Auto Peças · Distribuidora automotiva</span>
        </footer>
      </div>
    </div>
  );
};
