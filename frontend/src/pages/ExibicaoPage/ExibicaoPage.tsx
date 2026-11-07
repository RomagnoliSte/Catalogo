import { useNavigate } from "react-router-dom";
import { Sliders, Monitor, Search, Car } from "lucide-react";
import { useDisplayPreferences } from "../../contexts/DisplayPreferencesContext";
import { Navbar } from "../../components/layout/Navbar/Navbar";
import { MobileBottomNav } from "../../components/layout/MobileBottomNav/MobileBottomNav";
import { Badge } from "../../components/common/Badge/Badge";
import { Button } from "../../components/common/Button/Button";
import { ToggleSwitch } from "../../components/common/ToggleSwitch/ToggleSwitch";
import styles from "./ExibicaoPage.module.css";

export const ExibicaoPage = () => {
  const navigate = useNavigate();
  const {
    preferences,
    draftPreferences,
    isDirty,
    setMode,
    setApplicationFilterMode,
    setField,
    savePreferences,
    cancelPreferences,
  } = useDisplayPreferences();

  const handleSave = () => {
    savePreferences();
    alert("Configurações de exibição salvas com sucesso!");
    navigate("/");
  };

  const handleCancel = () => {
    cancelPreferences();
    navigate("/");
  };

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* Header */}
          <div className={styles.headerRow}>
            <div className={styles.headerLeft}>
              <span className={styles.breadcrumb}>PREFERÊNCIAS</span>
              <h1 className={styles.title}>Exibição do catálogo</h1>
              <p className={styles.subtitle}>
                Defina o que o seu cliente vê durante a apresentação, sem
                alterar os dados ou os valores dos itens.
              </p>
            </div>

            {isDirty && (
              <Badge
                variant="primary"
                size="md"
                className={styles.unsavedBadge}
              >
                Alterações não salvas
              </Badge>
            )}
          </div>

          <div className={styles.contentGrid}>
            {/* Coluna Esquerda: Formulário de Configuração */}
            <div className={styles.settingsColumn}>
              {/* Card de Status Atual */}
              <div className={styles.statusCard}>
                <div className={styles.statusHeader}>
                  <Sliders size={18} className={styles.statusIcon} />
                  <span className={styles.statusTitle}>
                    Exibição do catálogo
                  </span>
                </div>
                <div className={styles.statusBody}>
                  <span className={styles.currentModeLabel}>EM USO AGORA</span>
                  <strong className={styles.currentModeValue}>
                    {preferences.mode === "completo"
                      ? "Modo completo"
                      : "Modo enxuto"}
                  </strong>
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      color: "var(--color-primary)",
                      marginTop: "4px",
                      fontWeight: 600,
                    }}
                  >
                    {preferences.applicationFilterMode === "simples"
                      ? "Aplicação Simples (Texto)"
                      : "Aplicação Específica (Múltiplos Campos)"}
                  </span>
                  <p className={styles.statusHint}>
                    A nova configuração será aplicada ao catálogo após salvar.
                  </p>
                </div>
                <div className={styles.statusFooter}>
                  <Monitor size={16} />
                  <span>
                    A mesma preferência será aplicada para celular, tablet e
                    computador.
                  </span>
                </div>
              </div>

              {/* Informações Visíveis */}
              <div className={styles.formCard}>
                <h2 className={styles.formCardTitle}>Informações visíveis</h2>

                {/* Seletor Mestre de Modos */}
                <div className={styles.modesGrid}>
                  {/* Card Enxuto */}
                  <div
                    className={`${styles.modeOption} ${
                      draftPreferences.mode === "enxuto"
                        ? styles.modeSelected
                        : ""
                    }`}
                    onClick={() => setMode("enxuto")}
                  >
                    <div className={styles.radioCircle}>
                      {draftPreferences.mode === "enxuto" && (
                        <div className={styles.radioDot} />
                      )}
                    </div>
                    <div className={styles.modeText}>
                      <strong className={styles.modeName}>Enxuto</strong>
                      <span className={styles.modeDesc}>
                        Por padrão, somente nome + fabricante + código
                        referência
                      </span>
                    </div>
                  </div>

                  {/* Card Completo */}
                  <div
                    className={`${styles.modeOption} ${
                      draftPreferences.mode === "completo"
                        ? styles.modeSelected
                        : ""
                    }`}
                    onClick={() => setMode("completo")}
                  >
                    <div className={styles.radioCircle}>
                      {draftPreferences.mode === "completo" && (
                        <div className={styles.radioDot} />
                      )}
                    </div>
                    <div className={styles.modeText}>
                      <strong className={styles.modeName}>Completo</strong>
                      <span className={styles.modeDesc}>
                        Por padrão, todos os campos disponíveis
                      </span>
                    </div>
                  </div>
                </div>

                {/* Switches Granulares */}
                <div className={styles.togglesSection}>
                  <ToggleSwitch
                    label="Nome do produto"
                    description="Sempre visível para identificar a peça"
                    checked={true}
                    disabled={true}
                    onChange={() => {}}
                  />

                  <ToggleSwitch
                    label="Fabricante"
                    description="Mostra a marca da peça"
                    checked={draftPreferences.showBrand}
                    onChange={(val) => setField("showBrand", val)}
                  />

                  <ToggleSwitch
                    label="Código de Referência"
                    description="Mostra o código da peça"
                    checked={draftPreferences.showReferenceCode}
                    onChange={(val) => setField("showReferenceCode", val)}
                  />

                  <ToggleSwitch
                    label="Preço"
                    description="Valores visíveis no catálogo"
                    checked={draftPreferences.showPrice}
                    onChange={(val) => setField("showPrice", val)}
                  />

                  <ToggleSwitch
                    label="Disponibilidade de estoque"
                    description="Mostra a quantidade em estoque"
                    checked={draftPreferences.showStock}
                    onChange={(val) => setField("showStock", val)}
                  />

                  <ToggleSwitch
                    label="Foto do produto"
                    description="Imagens visíveis no catálogo"
                    checked={draftPreferences.showPhoto}
                    onChange={(val) => setField("showPhoto", val)}
                  />
                </div>

                <div className={styles.disclaimerText}>
                  As configurações salvas definem exatamente o nível de detalhe
                  visível nas peças durante o atendimento ao cliente.
                </div>
              </div>
            </div>

            {/* Coluna Direita: Prévia do Catálogo (Live Preview) */}
            <div className={styles.previewColumn}>
              {/* Filtro de Aplicação (Simples vs Específica) */}
              <div className={styles.formCard}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.formCardTitle}>Filtro de Aplicação</h2>
                  <p className={styles.sectionSubtitle}>
                    Escolha como a aplicação veicular será filtrada: campo único
                    de texto ou campos específicos detalhados.
                  </p>
                </div>

                <div className={styles.modesGrid}>
                  {/* Card Aplicação Específica */}
                  <div
                    className={`${styles.modeOption} ${
                      draftPreferences.applicationFilterMode === "especifica"
                        ? styles.modeSelected
                        : ""
                    }`}
                    onClick={() => setApplicationFilterMode("especifica")}
                  >
                    <div className={styles.radioCircle}>
                      {draftPreferences.applicationFilterMode ===
                        "especifica" && <div className={styles.radioDot} />}
                    </div>
                    <div className={styles.modeText}>
                      <strong className={styles.modeName}>Específica</strong>
                      <span className={styles.modeDesc}>
                        Filtro guiado com múltiplos campos (Montadora, Modelo,
                        Motor e Ano)
                      </span>
                    </div>
                  </div>

                  {/* Card Aplicação Simples */}
                  <div
                    className={`${styles.modeOption} ${
                      draftPreferences.applicationFilterMode === "simples"
                        ? styles.modeSelected
                        : ""
                    }`}
                    onClick={() => setApplicationFilterMode("simples")}
                  >
                    <div className={styles.radioCircle}>
                      {draftPreferences.applicationFilterMode === "simples" && (
                        <div className={styles.radioDot} />
                      )}
                    </div>
                    <div className={styles.modeText}>
                      <strong className={styles.modeName}>Simples</strong>
                      <span className={styles.modeDesc}>
                        Apenas um campo de texto para busca livre de aplicação
                        (ex: Gol, Civic, Uno)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.previewCard}>
                <div className={styles.previewHeader}>
                  <h3 className={styles.previewTitle}>Prévia do catálogo</h3>
                  <Badge variant="primary" size="sm">
                    {draftPreferences.mode === "enxuto"
                      ? "MODO ENXUTO"
                      : "MODO COMPLETO"}
                  </Badge>
                </div>
                <p className={styles.previewSubtitle}>
                  {draftPreferences.mode === "enxuto"
                    ? "Assim as peças serão exibidas: informações em formato de linha."
                    : "Assim as peças serão exibidas: informações em formato de card."}
                </p>
                {/* Mini Search Bar */}
                <div className={styles.miniSearch}>
                  <Search size={14} className={styles.miniSearchIcon} />
                  <span>Buscar no catálogo</span>
                </div>
                {/* Pill indicadora de Aplicação */}
                <div className={styles.appFilterPill}>
                  <Car size={13} />
                  <span>
                    {draftPreferences.applicationFilterMode === "simples"
                      ? "Filtro Simples: Campo de busca de texto"
                      : "Filtro Específico: Montadora / Modelo / Motor / Ano"}
                  </span>
                </div>
                {/* Lista / Grid de Prévia Interativa fiel às preferências marcadas */}
                {draftPreferences.mode === "completo" ? (
                  <div className={styles.miniGrid}>
                    <div className={styles.miniCard}>
                      {draftPreferences.showPhoto && (
                        <div className={styles.miniCardImageWrapper}>
                          <img
                            src="https://images.unsplash.com/photo-1600790142055-619df03207e6?w=400&auto=format&fit=crop&q=80"
                            alt="Pastilha de freio"
                            className={styles.miniCardImage}
                          />
                        </div>
                      )}
                      <div className={styles.miniCardBody}>
                        {draftPreferences.showBrand &&
                        draftPreferences.showReferenceCode ? (
                          <div className={styles.brandRow}>
                            <span className={styles.miniCardBrand}>
                              Fras-le · CAB05
                            </span>
                          </div>
                        ) : (
                          <>
                            {draftPreferences.showBrand && (
                              <span className={styles.miniCardBrand}>
                                Fras-le
                              </span>
                            )}

                            {draftPreferences.showReferenceCode && (
                              <span className={styles.miniCardBrand}>
                                CAB05
                              </span>
                            )}
                          </>
                        )}

                        <span className={styles.miniCardTitle}>
                          Pastilha de freio dianteira
                        </span>

                        {draftPreferences.showStock && (
                          <div className={styles.availability}>
                            <Badge variant={"success"} withDot size="md">
                              {`Disponível - 15 un`}
                            </Badge>
                          </div>
                        )}

                        {draftPreferences.showPrice && (
                          <span className={styles.miniCardPrice}>
                            R$ 189,90 jg.
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={styles.miniCard}>
                      {draftPreferences.showPhoto && (
                        <div className={styles.miniCardImageWrapper}>
                          <img
                            src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&auto=format&fit=crop&q=80"
                            alt="Filtro de óleo"
                            className={styles.miniCardImage}
                          />
                        </div>
                      )}
                      <div className={styles.miniCardBody}>
                        {draftPreferences.showBrand &&
                        draftPreferences.showReferenceCode ? (
                          <div className={styles.brandRow}>
                            <span className={styles.miniCardBrand}>
                              MAHLE · 18B467
                            </span>
                          </div>
                        ) : (
                          <>
                            {draftPreferences.showBrand && (
                              <span className={styles.miniCardBrand}>
                                MAHLE
                              </span>
                            )}

                            {draftPreferences.showReferenceCode && (
                              <span className={styles.miniCardBrand}>
                                18B467
                              </span>
                            )}
                          </>
                        )}
                        <span className={styles.miniCardTitle}>
                          Filtro de óleo
                        </span>

                        {draftPreferences.showStock && (
                          <div className={styles.availability}>
                            <Badge variant={"danger"} withDot size="md">
                              {`Indisponível`}
                            </Badge>
                          </div>
                        )}

                        {draftPreferences.showPrice && (
                          <span className={styles.miniCardPrice}>
                            R$ 39,90 un.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={styles.miniList}>
                    <div className={styles.miniRow}>
                      <div className={styles.miniRowWithThumb}>
                        {draftPreferences.showPhoto && (
                          <img
                            src="https://images.unsplash.com/photo-1600790142055-619df03207e6?w=200&auto=format&fit=crop&q=80"
                            alt="Pastilha de freio"
                            className={styles.miniListThumb}
                          />
                        )}

                        <div className={styles.miniInfo}>
                          <span className={styles.miniTitle}>
                            Pastilha de freio dianteira
                          </span>

                          {draftPreferences.showBrand &&
                          draftPreferences.showReferenceCode ? (
                            <div className={styles.brandRow}>
                              <span className={styles.miniBrand}>
                                Fras-le · CAB05
                              </span>
                            </div>
                          ) : (
                            <>
                              {draftPreferences.showBrand && (
                                <span className={styles.miniBrand}>
                                  Fras-le
                                </span>
                              )}

                              {draftPreferences.showReferenceCode && (
                                <span className={styles.miniBrand}>CAB05</span>
                              )}
                            </>
                          )}

                          {draftPreferences.showStock && (
                            <div className={styles.availability}>
                              <Badge variant={"success"} withDot size="md">
                                {`Disponível - 15 un`}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                      {draftPreferences.showPrice && (
                        <span className={styles.miniPrice}>R$ 189,90 jg.</span>
                      )}
                    </div>

                    <div className={styles.miniRow}>
                      <div className={styles.miniRowWithThumb}>
                        {draftPreferences.showPhoto && (
                          <img
                            src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=200&auto=format&fit=crop&q=80"
                            alt="Filtro de óleo"
                            className={styles.miniListThumb}
                          />
                        )}
                        <div className={styles.miniInfo}>
                          <span className={styles.miniTitle}>
                            Filtro de óleo
                          </span>

                          {draftPreferences.showBrand &&
                          draftPreferences.showReferenceCode ? (
                            <div className={styles.brandRow}>
                              <span className={styles.miniBrand}>
                                MAHLE · 18B467
                              </span>
                            </div>
                          ) : (
                            <>
                              {draftPreferences.showBrand && (
                                <span className={styles.miniBrand}>MAHLE</span>
                              )}

                              {draftPreferences.showReferenceCode && (
                                <span className={styles.miniBrand}>18B467</span>
                              )}
                            </>
                          )}

                          {draftPreferences.showStock && (
                            <div className={styles.availability}>
                              <Badge variant={"danger"} withDot size="md">
                                {`Indisponível`}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                      {draftPreferences.showPrice && (
                        <span className={styles.miniPrice}>R$ 39,90 un.</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Botões de Ação */}
              <div className={styles.actionsRow}>
                <Button variant="outline" size="md" onClick={handleCancel}>
                  Cancelar
                </Button>
                <Button variant="primary" size="md" onClick={handleSave}>
                  Salvar exibição
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
};
