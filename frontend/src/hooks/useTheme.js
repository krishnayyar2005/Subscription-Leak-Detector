import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext.jsx';

// Convenience hook to access theme state and toggleTheme; guards against missing ThemeProvider.
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
