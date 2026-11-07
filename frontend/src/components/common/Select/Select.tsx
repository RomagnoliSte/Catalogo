import React from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Select.module.css';

export interface Option {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Option[];
  placeholder?: string;
  error?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  placeholder,
  error,
  className = '',
  disabled,
  id,
  value,
  ...rest
}) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`${styles.container} ${className}`}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <div
        className={`${styles.selectWrapper} ${error ? styles.hasError : ''} ${
          disabled ? styles.disabled : ''
        }`}
      >
        <select
          id={selectId}
          value={value}
          disabled={disabled}
          className={styles.select}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className={styles.chevron}>
          <ChevronDown size={18} />
        </span>
      </div>
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};

