import React from 'react';
import { ThemeProvider } from '../contexts/ThemeContext';
import { AuthProvider } from '../contexts/AuthContext';
import { DisplayPreferencesProvider } from '../contexts/DisplayPreferencesContext';
import { VehicleProvider } from '../contexts/VehicleContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <VehicleProvider>
          <DisplayPreferencesProvider>
            {children}
          </DisplayPreferencesProvider>
        </VehicleProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

