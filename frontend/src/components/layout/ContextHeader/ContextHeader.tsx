import React from "react";
import styles from "./ContextHeader.module.css";

interface ContextHeaderProps {
  breadcrumb: string;
  title: string;
}

export const ContextHeader: React.FC<ContextHeaderProps> = ({
  breadcrumb,
  title,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <span className={styles.breadcrumb}>{breadcrumb}</span>
        <h1 className={styles.title}>{title}</h1>
      </div>
    </div>
  );
};
