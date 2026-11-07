import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MoreHorizontal, CheckCircle2 } from "lucide-react";
import { Product } from "../../types/product";
import { productService } from "../../services/productService";
import { useVehicle } from "../../contexts/VehicleContext";
import { Navbar } from "../../components/layout/Navbar/Navbar";
import { MobileBottomNav } from "../../components/layout/MobileBottomNav/MobileBottomNav";
import { Badge } from "../../components/common/Badge/Badge";
import { Spinner } from "../../components/common/Spinner/Spinner";
import { EmptyState } from "../../components/common/EmptyState/EmptyState";
import { formatCurrency, formatAvailability } from "../../utils/formatters";
import styles from "./ProductDetailPage.module.css";

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedVehicle } = useVehicle();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadProduct() {
      if (!id) return;
      setIsLoading(true);
      try {
        const prod = await productService.getProductById(id);
        if (isMounted) setProduct(prod);
      } catch (err) {
        if (isMounted) {
          console.error("Falha ao carregar peça:", err);
          setErrorMessage("Peça automotiva não encontrada.");
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadProduct();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className={styles.page}>
        <Navbar />
        <div className={styles.loadingContainer}>
          <Spinner size="lg" text="Carregando detalhes técnicos da peça..." />
        </div>
      </div>
    );
  }

  if (errorMessage || !product) {
    return (
      <div className={styles.page}>
        <Navbar />
        <div className={styles.container}>
          <EmptyState
            title="Peça não encontrada"
            description="Não conseguimos carregar as informações do item selecionado."
            actionLabel="Voltar ao Catálogo"
            onAction={() => navigate("/")}
          />
        </div>
      </div>
    );
  }

  const availability = formatAvailability(product.quantity, product.unit);

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* Top Bar com Voltar e Menu */}
          <div className={styles.topBar}>
            <button
              type="button"
              className={styles.backButton}
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={18} />
              <span>Detalhe da peça</span>
            </button>

            <button
              type="button"
              className={styles.moreButton}
              onClick={() =>
                alert(
                  "Opções da peça: compartilhar código de referência ou gerar ficha técnica.",
                )
              }
              aria-label="Mais opções"
            >
              <MoreHorizontal size={20} />
            </button>
          </div>

          {/* Breadcrumb navegável */}
          <nav className={styles.breadcrumbNav}>
            <span>Catálogo</span>
            <span>/</span>
            <span>{product.category}</span>
            <span>/</span>
            <span className={styles.currentBreadcrumb}>{product.title}</span>
          </nav>

          {/* Galeria de Fotos */}
          <div className={styles.imageGallery}>
            <img
              src={product.images[0] || product.thumbnail}
              alt={product.title}
              className={styles.mainImage}
            />
            <div className={styles.galleryBadge}>
              <span>1 / {product.images.length || 1}</span>
            </div>
          </div>

          {/* Informações Principais */}
          <div className={styles.infoSection}>
            {(product.brand || product.referenceCode) && (
              <span className={styles.brandCode}>
                {[product.brand, product.referenceCode ? `CÓD. ${product.referenceCode}` : '']
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            )}

            <h1 className={styles.productTitle}>{product.title}</h1>

            <div className={styles.stockBadgeWrapper}>
              <Badge
                variant={availability.isAvailable ? "success" : "danger"}
                withDot
                size="md"
              >
                {availability.isAvailable
                  ? `${availability.label} em estoque`
                  : "Indisponível no momento"}
              </Badge>
            </div>

            <p className={styles.descriptionText}>{product.description}</p>
          </div>

          {/* Bloco Aplicação Veicular */}
          <section className={styles.applicationSection}>
            <h2 className={styles.applicationHeading}>Aplicação</h2>

            {product.compatibleVehicles && product.compatibleVehicles.length > 0 ? (
              <>
                <div className={styles.compatibilityStatus}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span className={styles.compatibilityText}>
                    Compatível com {selectedVehicle.make} {selectedVehicle.model}{" "}
                    {selectedVehicle.engine} · {selectedVehicle.year}
                  </span>
                </div>

                {/* Lista de Modelos e Anos Compatíveis */}
                <div className={styles.vehiclesList}>
                  {product.compatibleVehicles.map((v, idx) => (
                    <div key={idx} className={styles.vehicleRow}>
                      <span className={styles.vehicleName}>
                        {v.make} {v.model} · {v.engine}
                      </span>
                      <span className={styles.vehicleYears}>{v.yearRange}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className={styles.descriptionText} style={{ margin: '12px 0', color: 'var(--color-text-muted)' }}>
                {product.application || "Aplicação universal / Não especificada pelo fornecedor."}
              </p>
            )}
          </section>

          {/* Bloco de Preço */}
          <section className={styles.purchaseSection}>
            <div className={styles.pricingRow}>
              <div className={styles.unitPriceBlock}>
                <span className={styles.pricingLabel}>
                  Preço por {product.unit === "jg." ? "jogo" : "unidade"}
                </span>
                <span className={styles.pricingValue}>
                  {formatCurrency(product.price)}
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
};
