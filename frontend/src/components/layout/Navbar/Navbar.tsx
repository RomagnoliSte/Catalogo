import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext";
import { ThemeToggle } from "../../common/ThemeToggle/ThemeToggle";
import styles from "./Navbar.module.css";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Brand / Logo */}
        <NavLink to="/" className={styles.brand}>
          <div className={styles.logoSquare}>
            <span>CA</span>
          </div>
          <div className={styles.brandInfo}>
            <span className={styles.brandName}>Cliente Autopeças</span>
            <span className={styles.brandSub}>DISTRIBUIDORA AUTOMOTIVA</span>
          </div>
        </NavLink>

        {/* Navigation Tabs (Desktop & Tablet) */}
        <nav className={styles.navLinks}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.activeNavLink : ""}`
            }
          >
            Catálogo
          </NavLink>

          <NavLink
            to="/exibicao"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.activeNavLink : ""}`
            }
          >
            Exibição
          </NavLink>
        </nav>

        {/* User, Theme Toggle & Status */}
        <div className={styles.rightSection}>
          <ThemeToggle />

          {user && (
            <div className={styles.userSection}>
              <div className={styles.avatar}>{user.avatarInitials || "S"}</div>
              <span className={styles.userName}>{user.name}</span>
              <button
                type="button"
                className={styles.logoutBtn}
                onClick={handleLogout}
                title="Sair do sistema"
                aria-label="Sair"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
