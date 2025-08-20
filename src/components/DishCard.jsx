import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import Login from './Auth/Login';
import Register from './Auth/Register';

const DishCard = ({ dishId, dish }) => {
  const { isFavorite, toggleFavorite, dishViews, viewDish, user, addOrder } = useAppContext();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const isInFavorites = isFavorite(dishId);
  const views = dishViews[dishId] || 0;

  const switchToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const switchToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const closeModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  const handleOrder = () => {
    if (!user) {
      alert('Veuillez vous connecter pour commander ce plat.');
      setShowLogin(true);
      return;
    }

    const orderData = {
      dishId,
      dishName: dish.name,
      price: dish.price,
      quantity: 1,
      customerEmail: user.email,
      customerName: user.name
    };

    addOrder(orderData);
    alert(`${dish.name} ajouté à votre commande !`);
  };

  const handleFavoriteClick = () => {
    if (!user) {
      alert('Veuillez vous connecter pour ajouter aux favoris.');
      setShowLogin(true);
      return;
    }
    toggleFavorite(dishId);
  };

  return (
    <>
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 relative">
        <button 
          className={`favorite-btn ${isInFavorites ? 'active' : ''}`}
          onClick={handleFavoriteClick}
        >
          <i className={`fa${isInFavorites ? 's' : 'r'} fa-heart`}></i>
        </button>
        <img 
          src={dish.image} 
          alt={dish.name} 
          className="w-full h-48 object-cover dish-image cursor-pointer" 
          onClick={() => viewDish(dishId)}
        />
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{dish.name}</h3>
          <p className="text-gray-600 mb-4">{dish.description}</p>
          <div className="flex justify-between items-center mb-4">
            <span className="text-amber-600 font-bold">{dish.price}</span>
            <span className="text-sm text-gray-500">{views} vue{views > 1 ? 's' : ''}</span>
          </div>
          <button
            onClick={handleOrder}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
          >
            {user ? 'Commander' : 'Se connecter pour commander'}
          </button>
        </div>
      </div>

      {/* Modals d'authentification */}
      {showLogin && (
        <Login onClose={closeModals} switchToRegister={switchToRegister} />
      )}
      {showRegister && (
        <Register onClose={closeModals} switchToLogin={switchToLogin} />
      )}
    </>
  );
};

export default DishCard;
