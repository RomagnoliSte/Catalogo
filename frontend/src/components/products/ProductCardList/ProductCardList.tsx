import React from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../types/product";
import { useDisplayPreferences } from "../../../contexts/DisplayPreferencesContext";
import { Badge } from "../../common/Badge/Badge";
import { formatCurrency, formatAvailability } from "../../../utils/formatters";
import styles from "./ProductCardList.module.css";

export interface ProductCardListProps {
  product: Product;
}

export const ProductCardList: React.FC<ProductCardListProps> = ({
  product,
}) => {
  const navigate = useNavigate();
  const { preferences } = useDisplayPreferences();

  const availability = formatAvailability(product.quantity, product.unit);

  const handleRowClick = () => {
    navigate(`/produto/${product.id}`);
  };

  return (
    <div className={styles.row} onClick={handleRowClick}>
      {/* Miniatura Opcional se habilitada */}
      {preferences.showPhoto && (
        <div className={styles.thumbWrapper}>
          <img
            src={product.thumbnail}
            alt={product.title}
            className={styles.thumb}
          />
        </div>
      )}

      <div className={styles.mainInfo}>
        <h4 className={styles.title}>{product.title}</h4>

        {/* Marca & Código de Referência */}
        {preferences.showBrand && (product.brand || product.referenceCode) && (
          <div className={styles.brandRow}>
            <span className={styles.brand}>
              {[product.brand, product.referenceCode]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </div>
        )}

        {preferences.showStock && (
          <div className={styles.stock}>
            <Badge
              variant={availability.isAvailable ? "success" : "danger"}
              withDot
              size="sm"
            >
              {availability.label}
            </Badge>
          </div>
        )}
      </div>

      {preferences.showPrice && (
        <div className={styles.priceCol}>
          <span className={styles.price}>{formatCurrency(product.price)}</span>
        </div>
      )}
    </div>
  );
};
