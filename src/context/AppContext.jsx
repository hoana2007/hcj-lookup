import { createContext, useContext } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { useRecent } from '../hooks/useRecent';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const favorites = useFavorites();
  const recent = useRecent();

  return (
    <AppContext.Provider value={{ ...favorites, ...recent }}>{children}</AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp phải được dùng bên trong AppProvider');
  return ctx;
}
