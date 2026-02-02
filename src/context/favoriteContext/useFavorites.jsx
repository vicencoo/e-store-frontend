import { useContext } from 'react';
import { FavoritesContext } from './FavoritesProvider';

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within an CartProvider!');
  }
  return context;
};
