import { createContext, useContext, useState } from 'react';

// 1. Define your color tokens for both modes
const themes = {
  light: {
    background:    '#F8F8F8',
    card:          '#FFFFFF',
    text:          '#1A1A1A',
    textSecondary: '#757575',
    textMuted:     '#BDBDBD',
    border:        '#EEEEEE',
    primary:       '#E8442A',
    primaryDark:   '#C73820',
    tabBar:        '#FFFFFF',
    input:         '#F2F2F2',
  },
  dark: {
    background:    '#121212',
    card:          '#1E1E1E',
    text:          '#F5F5F5',
    textSecondary: '#AAAAAA',
    textMuted:     '#555555',
    border:        '#2C2C2C',
    primary:       '#E8442A',
    primaryDark:   '#C73820',
    tabBar:        '#1A1A1A',
    input:         '#2A2A2A',
  },
};

// 2. Create the context
const ThemeContext = createContext(null);

// 3. Create the provider — wraps your whole app
export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');

  const toggleTheme = () =>
    setMode(prev => (prev === 'light' ? 'dark' : 'light'));

  const value = {
    mode,
    isDark: mode === 'dark',
    colors: themes[mode],
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// 4. Custom hook — clean way to use theme anywhere
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}