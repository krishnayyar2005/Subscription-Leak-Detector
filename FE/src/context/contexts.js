import { createContext } from 'react';

// Context objects live separately from Provider components so Vite Fast Refresh stays clean.
export const ThemeContext = createContext(null);
export const AuthContext = createContext(null);
export const CurrencyContext = createContext(null);
export const BudgetContext = createContext(null);
