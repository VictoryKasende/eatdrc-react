import React from 'react';
import { useAppContext } from '../../context/AppContext';

const DishCard = ({ dishId, dish }) => {
  const { isFavorite, toggleFavorite, dishViews, viewDish } = useAppContext();
  const isInFavorites = isFavorite(dishId);
  const views = dishViews[dishId] || 0;

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 relative">
      <button 
        className={`favorite-btn ${isInFavorites ? 'active' : ''}`}
        onClick={() => toggleFavorite(dishId)}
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
        <div className="flex justify-between items-center">
          <span className="text-amber-600 font-bold">{dish.price}</span>
          <span className="text-sm text-gray-500">{views} vue{views > 1 ? 's' : ''}</span>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
