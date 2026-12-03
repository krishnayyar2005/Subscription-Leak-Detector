import { createContext, useEffect, useState } from 'react';

export const ThemeContext = createContext(null);

// Manages light/dark mode state, syncing the <html> "dark" class and localStorage ("essara_theme").
export function ThemeProvider({ children }) {
  // Initialize lazily from the DOM class so we match what the inline <head> script already applied.
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  useEffect(() => {
    const htmlEl = document.documentElement;
    if (theme === 'dark') {
      htmlEl.classList.add('dark');
    } else {
      htmlEl.classList.remove('dark');
    }

    try {
      localStorage.setItem('essara_theme', theme);
    } catch {
      // Ignore storage errors (e.g. private browsing or restricted storage).
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const value = {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
