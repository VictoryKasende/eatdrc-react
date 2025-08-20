import React, { createContext, useContext, useEffect, useState } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { useStats } from '../hooks/useStats';
import { storage, STORAGE_KEYS } from '../utils/storage';
import { menuData as initialMenuData } from '../data/dishes';

// Création du contexte
const AppContext = createContext();

// Provider pour l'état global
export const AppProvider = ({ children }) => {
  const favorites = useFavorites();
  const stats = useStats();

  // États pour l'authentification et l'administration
  const [user, setUser] = useState(() => storage.get('eatdrc_user', null));
  const [customers, setCustomers] = useState(() => storage.get('eatdrc_customers', []));
  const [reservations, setReservations] = useState(() => storage.get(STORAGE_KEYS.RESERVATIONS, []));
  const [orders, setOrders] = useState(() => storage.get('eatdrc_orders', []));
  const [menuData, setMenuData] = useState(() => storage.get('eatdrc_menu_data', initialMenuData));
  const [reviews, setReviews] = useState(() => storage.get('eatdrc_reviews', []));

  // Incrémenter le compteur de visiteurs au chargement
  useEffect(() => {
    stats.incrementVisitors();
  }, []);

  // Sauvegarder les changements
  useEffect(() => {
    storage.set('eatdrc_user', user);
  }, [user]);

  useEffect(() => {
    storage.set('eatdrc_customers', customers);
  }, [customers]);

  useEffect(() => {
    storage.set(STORAGE_KEYS.RESERVATIONS, reservations);
  }, [reservations]);

  useEffect(() => {
    storage.set('eatdrc_orders', orders);
  }, [orders]);

  useEffect(() => {
    storage.set('eatdrc_menu_data', menuData);
  }, [menuData]);

  useEffect(() => {
    storage.set('eatdrc_reviews', reviews);
  }, [reviews]);

  // Fonctions d'authentification
  const login = (email, password) => {
    // Vérification admin
    if (email === 'admin@eatdrc.cd' && password === 'admin123') {
      const adminUser = { email, role: 'admin', name: 'Administrateur' };
      setUser(adminUser);
      return adminUser;
    }

    // Vérification client
    const customer = customers.find(c => c.email === email && c.password === password);
    if (customer) {
      const userData = { email: customer.email, role: 'customer', name: customer.name };
      setUser(userData);
      return userData;
    }

    return false;
  };

  const register = (userData) => {
    // Vérifier si l'email existe déjà
    if (customers.find(c => c.email === userData.email)) {
      return false;
    }

    const newCustomer = {
      ...userData,
      registeredAt: new Date().toISOString(),
      id: Date.now()
    };

    setCustomers([...customers, newCustomer]);
    
    // Connecter automatiquement après inscription
    const userLogin = { email: userData.email, role: 'customer', name: userData.name };
    setUser(userLogin);
    
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  // Fonctions admin pour les réservations
  const addReservation = (reservationData) => {
    const newReservation = {
      ...reservationData,
      id: Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setReservations([...reservations, newReservation]);
  };

  const updateReservationStatus = (index, status) => {
    const updatedReservations = [...reservations];
    updatedReservations[index] = { ...updatedReservations[index], status };
    setReservations(updatedReservations);
  };

  const deleteReservation = (index) => {
    const updatedReservations = reservations.filter((_, i) => i !== index);
    setReservations(updatedReservations);
  };

  // Fonctions admin pour le menu
  const addMenuItem = (category, item) => {
    const updatedMenu = { ...menuData };
    if (!updatedMenu[category]) updatedMenu[category] = [];
    updatedMenu[category].push(item);
    setMenuData(updatedMenu);
  };

  const updateMenuItem = (category, index, item) => {
    const updatedMenu = { ...menuData };
    updatedMenu[category][index] = item;
    setMenuData(updatedMenu);
  };

  const deleteMenuItem = (category, index) => {
    const updatedMenu = { ...menuData };
    updatedMenu[category] = updatedMenu[category].filter((_, i) => i !== index);
    setMenuData(updatedMenu);
  };

  // Fonctions pour les commandes
  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: Date.now(),
      status: 'pending',
      date: new Date().toLocaleDateString('fr-FR')
    };
    setOrders([...orders, newOrder]);
  };

  const updateOrderStatus = (index, status) => {
    const updatedOrders = [...orders];
    updatedOrders[index] = { ...updatedOrders[index], status };
    setOrders(updatedOrders);
  };

  const deleteOrder = (index) => {
    const updatedOrders = orders.filter((_, i) => i !== index);
    setOrders(updatedOrders);
  };

  // Fonctions pour les clients
  const deleteCustomer = (index) => {
    const updatedCustomers = customers.filter((_, i) => i !== index);
    setCustomers(updatedCustomers);
  };

  // Fonctions pour les avis
  const addReview = (reviewData) => {
    const newReview = {
      ...reviewData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setReviews([...reviews, newReview]);
  };

  const getReviews = () => reviews;

  const deleteReview = (index) => {
    const updatedReviews = reviews.filter((_, i) => i !== index);
    setReviews(updatedReviews);
  };

  // Getters pour les données
  const getReservations = () => reservations;
  const getCustomers = () => customers;
  const getOrders = () => orders;
  const getTotalRevenue = () => {
    return orders
      .filter(order => order.status === 'delivered')
      .reduce((total, order) => total + (order.total || 0), 0);
  };

  const contextValue = {
    ...favorites,
    ...stats,
    
    // Authentification
    user,
    login,
    register,
    logout,
    
    // Données admin
    menuData,
    
    // Réservations
    addReservation,
    getReservations,
    updateReservationStatus,
    deleteReservation,
    
    // Menu admin
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    
    // Commandes
    addOrder,
    getOrders,
    updateOrderStatus,
    deleteOrder,
    
    // Clients
    getCustomers,
    deleteCustomer,
    
    // Avis
    addReview,
    getReviews,
    deleteReview,
    
    // Statistiques
    getTotalRevenue
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

// Hook pour utiliser le contexte
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
