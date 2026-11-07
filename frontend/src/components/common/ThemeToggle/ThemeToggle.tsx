import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../../contexts/ThemeContext';
import styles from './ThemeToggle.module.css';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={toggleTheme}
      title={theme === 'light' ? 'Mudar para Dark Mode' : 'Mudar para Light Mode'}
      aria-label="Alternar tema"
    >
      {theme === 'light' ? (
        <Moon className={styles.icon} size={18} />
      ) : (
        <Sun className={styles.icon} size={18} />
      )}
    </button>
  );
};

