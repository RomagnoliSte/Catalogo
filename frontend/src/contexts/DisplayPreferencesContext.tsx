import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DisplayMode,
  DisplayPreferences,
  ApplicationFilterMode,
} from "../types/exibicao";

interface DisplayPreferencesContextType {
  // Preferências salvas (efetivas no catálogo)
  preferences: DisplayPreferences;
  // Preferências temporárias (sendo editadas na tela de exibição)
  draftPreferences: DisplayPreferences;
  isDirty: boolean;
  setMode: (mode: DisplayMode) => void;
  setApplicationFilterMode: (mode: ApplicationFilterMode) => void;
  setField: (
    field: keyof Omit<
      DisplayPreferences,
      "mode" | "showTitle" | "applicationFilterMode"
    >,
    value: boolean,
  ) => void;
  savePreferences: () => void;
  cancelPreferences: () => void;
}

const DEFAULT_PREFERENCES: DisplayPreferences = {
  mode: "completo",
  applicationFilterMode: "simples",
  showTitle: true,
  showBrand: true,
  showPrice: true,
  showPhoto: true,
  showReferenceCode: true,
  showStock: true,
};

const DisplayPreferencesContext = createContext<
  DisplayPreferencesContextType | undefined
>(undefined);

export const DisplayPreferencesProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [preferences, setPreferences] = useState<DisplayPreferences>(() => {
    const saved = localStorage.getItem("auto_display_prefs");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_PREFERENCES,
          ...parsed,
        };
      } catch {
        return DEFAULT_PREFERENCES;
      }
    }
    return DEFAULT_PREFERENCES;
  });

  const [draftPreferences, setDraftPreferences] =
    useState<DisplayPreferences>(preferences);

  // Sincroniza draft quando preferences são atualizadas
  useEffect(() => {
    setDraftPreferences(preferences);
  }, [preferences]);

  const isDirty =
    JSON.stringify(preferences) !== JSON.stringify(draftPreferences);

  const setMode = (mode: DisplayMode) => {
    setDraftPreferences((prev) => {
      if (mode === "enxuto") {
        return {
          ...prev,
          mode: "enxuto",
          showTitle: true,
          showBrand: true,
          showReferenceCode: true,
          showPrice: false,
          showStock: false,
          showPhoto: false,
        };
      } else {
        return {
          ...prev,
          mode: "completo",
          showTitle: true,
          showBrand: true,
          showReferenceCode: true,
          showPrice: true,
          showStock: true,
          showPhoto: true,
        };
      }
    });
  };

  const setApplicationFilterMode = (mode: ApplicationFilterMode) => {
    setDraftPreferences((prev) => ({
      ...prev,
      applicationFilterMode: mode,
    }));
  };

  const setField = (
    field: keyof Omit<
      DisplayPreferences,
      "mode" | "showTitle" | "applicationFilterMode"
    >,
    value: boolean,
  ) => {
    setDraftPreferences((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const savePreferences = () => {
    setPreferences(draftPreferences);
    localStorage.setItem(
      "auto_display_prefs",
      JSON.stringify(draftPreferences),
    );
  };

  const cancelPreferences = () => {
    setDraftPreferences(preferences);
  };

  return (
    <DisplayPreferencesContext.Provider
      value={{
        preferences,
        draftPreferences,
        isDirty,
        setMode,
        setApplicationFilterMode,
        setField,
        savePreferences,
        cancelPreferences,
      }}
    >
      {children}
    </DisplayPreferencesContext.Provider>
  );
};

export const useDisplayPreferences = (): DisplayPreferencesContextType => {
  const context = useContext(DisplayPreferencesContext);
  if (!context) {
    throw new Error(
      "useDisplayPreferences deve ser utilizado dentro de um DisplayPreferencesProvider",
    );
  }
  return context;
};
