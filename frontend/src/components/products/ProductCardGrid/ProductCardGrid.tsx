import React from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../types/product";
import { useDisplayPreferences } from "../../../contexts/DisplayPreferencesContext";
import { Badge } from "../../common/Badge/Badge";
import { formatCurrency, formatAvailability } from "../../../utils/formatters";
import styles from "./ProductCardGrid.module.css";

export interface ProductCardGridProps {
  product: Product;
}

export const ProductCardGrid: React.FC<ProductCardGridProps> = ({
  product,
}) => {
  const navigate = useNavigate();
  const { preferences } = useDisplayPreferences();

  const availability = formatAvailability(product.quantity, product.unit);

  const handleCardClick = () => {
    navigate(`/produto/${product.id}`);
  };

  return (
    <article className={styles.card} onClick={handleCardClick}>
      {/* Imagem do Produto (se visível nas preferências) */}
      {preferences.showPhoto && (
        <div className={styles.imageContainer}>
          <img
            src={product.thumbnail}
            alt={product.title}
            className={styles.image}
            loading="lazy"
          />
        </div>
      )}

      <div className={styles.content}>
        {/* Marca & Código de Referência */}
        {preferences.showBrand && (product.brand || product.referenceCode) && (
          <div className={styles.brandRow}>
            <span className={styles.brandText}>
              {[product.brand, product.referenceCode]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </div>
        )}

        {/* Título do Produto */}
        <h3 className={styles.title}>{product.title}</h3>

        {/* Resumo de Aplicação */}
        {product.application && (
          <span className={styles.application}>{product.application}</span>
        )}

        {/* Disponibilidade de Estoque */}
        {preferences.showStock && (
          <div className={styles.availability}>
            <Badge
              variant={availability.isAvailable ? "success" : "danger"}
              withDot
              size="md"
            >
              {availability.label}
            </Badge>
          </div>
        )}

        {/* Preço (se visível nas preferências) */}
        {preferences.showPrice && (
          <div className={styles.priceRow}>
            <span className={styles.price}>
              {formatCurrency(product.price)}
            </span>
            {product.unit && (
              <span className={styles.unit}>{product.unit}</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
