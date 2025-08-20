import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS, showToast } from '../utils/storage';
import { dishes } from '../data/dishes';

// Hook pour gérer les favoris
export const useFavorites = () => {
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);

  const toggleFavorite = (dishId) => {
    const isInFavorites = favorites.includes(dishId);
    if (isInFavorites) {
      setFavorites(prev => prev.filter(id => id !== dishId));
      showToast(`${dishes[dishId].name} retiré des favoris!`);
    } else {
      setFavorites(prev => [...prev, dishId]);
      showToast(`${dishes[dishId].name} ajouté aux favoris!`);
    }
  };

  const isFavorite = (dishId) => favorites.includes(dishId);

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    favoritesCount: favorites.length
  };
};
