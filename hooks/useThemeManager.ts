import React, { createContext, useState, useContext, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { colorSchemes, ColorScheme } from '../constants/colorSchemes';

type Theme = 'light' | 'dark';

interface ThemeManagerContextType {
  theme: Theme;
  toggleTheme: () => void;
  colorScheme: ColorScheme;
  setColorScheme: (schemeName: string) => void;
  schemes: ColorScheme[];
}

const ThemeManagerContext = createContext<ThemeManagerContextType | undefined>(undefined);

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'dark';
  const storedTheme = localStorage.getItem('theme') as Theme | null;
  if (storedTheme) return storedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getInitialColorScheme = (): ColorScheme => {
    if (typeof window === 'undefined') return colorSchemes[0];
    const storedSchemeName = localStorage.getItem('colorScheme');
    const foundScheme = colorSchemes.find(s => s.name === storedSchemeName);
    return foundScheme || colorSchemes[0];
}

const applyColorScheme = (scheme: ColorScheme) => {
    const lightRoot = document.documentElement;
    const darkRootQuery = '.dark';
    
    const lightVars = Object.entries(scheme.light).map(([key, value]) => `${key}: ${value};`).join('\n');
    const darkVars = Object.entries(scheme.dark).map(([key, value]) => `${key}: ${value};`).join('\n');

    const styleId = 'dynamic-theme-styles';
    let styleTag = document.getElementById(styleId);
    if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = styleId;
        document.head.appendChild(styleTag);
    }
    styleTag.innerHTML = `
        :root {
            ${lightVars}
        }
        .dark {
            ${darkVars}
        }
    `;
}

export const ThemeManagerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [colorScheme, _setColorScheme] = useState<ColorScheme>(getInitialColorScheme);

  // Apply on initial load
  useEffect(() => {
    applyColorScheme(colorScheme);
  }, []);


  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const setColorScheme = useCallback((schemeName: string) => {
    const newScheme = colorSchemes.find(s => s.name === schemeName);
    if (newScheme) {
        _setColorScheme(newScheme);
        localStorage.setItem('colorScheme', newScheme.name);
        applyColorScheme(newScheme);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo(() => ({ 
    theme, 
    toggleTheme, 
    colorScheme, 
    setColorScheme,
    schemes: colorSchemes,
  }), [theme, toggleTheme, colorScheme, setColorScheme]);
  
  return React.createElement(ThemeManagerContext.Provider, { value }, children);
};

export const useThemeManager = (): ThemeManagerContextType => {
  const context = useContext(ThemeManagerContext);
  if (!context) {
    throw new Error('useThemeManager must be used within a ThemeManagerProvider');
  }
  return context;
};
