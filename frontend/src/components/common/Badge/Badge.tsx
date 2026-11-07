import React from 'react';
import styles from './Badge.module.css';

export interface BadgeProps {
  variant?: 'success' | 'danger' | 'warning' | 'primary' | 'neutral';
  withDot?: boolean;
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  withDot = false,
  children,
  className = '',
  size = 'md',
}) => {
  return (
    <span
      className={`${styles.badge} ${styles[variant]} ${styles[size]} ${className}`}
    >
      {withDot && <span className={`${styles.dot} ${styles[`dot_${variant}`]}`} />}
      <span>{children}</span>
    </span>
  );
};

