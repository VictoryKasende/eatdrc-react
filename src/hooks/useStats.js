import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS, showToast } from '../utils/storage';
import { dishes } from '../data/dishes';

// Hook pour gérer les statistiques
export const useStats = () => {
  const [visitors, setVisitors] = useLocalStorage(STORAGE_KEYS.VISITORS, 0);
  const [dishViews, setDishViews] = useLocalStorage(STORAGE_KEYS.DISH_VIEWS, {
    liboke: 0, fumbwa: 0, pondu: 0
  });
  const [reservations, setReservations] = useLocalStorage(STORAGE_KEYS.RESERVATIONS, []);

  const incrementVisitors = () => {
    setVisitors(prev => prev + 1);
  };

  const viewDish = (dishId) => {
    setDishViews(prev => ({
      ...prev,
      [dishId]: (prev[dishId] || 0) + 1
    }));
    const newViews = dishViews[dishId] + 1;
    showToast(`${dishes[dishId].name} - ${newViews} vue${newViews > 1 ? 's' : ''}`);
  };

  const addReservation = (reservationData) => {
    const newReservation = {
      ...reservationData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setReservations(prev => [...prev, newReservation]);
    showToast('Réservation enregistrée! Nous vous contacterons pour confirmation.');
  };

  const getPopularDish = () => {
    let popularDish = '-';
    let maxViews = 0;
    Object.entries(dishViews).forEach(([dish, views]) => {
      if (views > maxViews) {
        maxViews = views;
        popularDish = dishes[dish].name;
      }
    });
    return popularDish;
  };

  const getMonthlyReservations = () => {
    const currentMonth = new Date().getMonth();
    return reservations.filter(res => {
      const resDate = new Date(res.date);
      return resDate.getMonth() === currentMonth;
    }).length;
  };

  return {
    visitors,
    dishViews,
    reservations,
    incrementVisitors,
    viewDish,
    addReservation,
    getPopularDish,
    getMonthlyReservations
  };
};
