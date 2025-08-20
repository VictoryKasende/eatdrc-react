import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { dishes } from '../../data/dishes';

const Favorites = () => {
  const { favorites } = useAppContext();

  return (
    <section id="favoris" className="py-16 favorites-section">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Mes Plats Favoris</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {favorites.length === 0 ? (
            <div className="col-span-full text-center py-8">
              <i className="fas fa-heart text-6xl text-white opacity-50 mb-4"></i>
              <p className="text-xl text-white opacity-75">Aucun plat favori pour le moment</p>
              <p className="text-white opacity-50">Cliquez sur le cœur des plats pour les ajouter à vos favoris</p>
            </div>
          ) : (
            favorites.map(dishId => {
              const dish = dishes[dishId];
              return (
                <div key={dishId} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300">
                  <img src={dish.image} alt={dish.name} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{dish.name}</h3>
                    <p className="text-gray-600 mb-4">{dish.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-amber-600 font-bold">{dish.price}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default Favorites;
