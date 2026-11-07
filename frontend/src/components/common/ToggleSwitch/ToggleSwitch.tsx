import React from 'react';
import styles from './ToggleSwitch.module.css';

export interface ToggleSwitchProps {
  id?: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false,
}) => {
  const switchId = id || `toggle-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={`${styles.container} ${disabled ? styles.disabled : ''}`}>
      <div className={styles.info}>
        <label htmlFor={switchId} className={styles.label}>
          {label}
        </label>
        {description && <span className={styles.description}>{description}</span>}
      </div>
      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={`${styles.switch} ${checked ? styles.checked : ''}`}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span className={styles.thumb} />
      </button>
    </div>
  );
};

