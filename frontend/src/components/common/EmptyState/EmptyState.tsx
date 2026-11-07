import React from 'react';
import { PackageOpen } from 'lucide-react';
import { Button } from '../Button/Button';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        {icon || <PackageOpen size={48} className={styles.icon} />}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {actionLabel && onAction && (
        <Button variant="soft" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

