import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Sliders } from 'lucide-react';
import styles from './MobileBottomNav.module.css';

export const MobileBottomNav: React.FC = () => {
  return (
    <nav className={styles.bottomNav}>
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${styles.navItem} ${isActive ? styles.active : ''}`
        }
      >
        <LayoutGrid size={20} />
        <span>Catálogo</span>
      </NavLink>

      <NavLink
        to="/exibicao"
        className={({ isActive }) =>
          `${styles.navItem} ${isActive ? styles.active : ''}`
        }
      >
        <Sliders size={20} />
        <span>Exibição</span>
      </NavLink>
    </nav>
  );
};

