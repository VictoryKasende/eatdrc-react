import React from 'react';
import { menuData } from '../../data/dishes';

const Menu = () => {
  return (
    <section id="menu" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Notre Menu</h2>
        
        <div className="flex flex-col md:flex-row mb-12">
          {/* Menu Entrées */}
          <div className="md:w-1/3 mb-8 md:mb-0 md:pr-6">
            <h3 className="text-2xl font-semibold text-amber-600 mb-6 pb-2 border-b-2 border-amber-200">Entrées</h3>
            <ul>
              {menuData.entrees.map((item, index) => (
                <li key={index} className="mb-6">
                  <div className="flex justify-between">
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <span className="text-amber-600 font-bold">{item.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Menu Plats */}
          <div className="md:w-1/3 mb-8 md:mb-0 md:px-6">
            <h3 className="text-2xl font-semibold text-amber-600 mb-6 pb-2 border-b-2 border-amber-200">Plats Principaux</h3>
            <ul>
              {menuData.plats.map((item, index) => (
                <li key={index} className="mb-6">
                  <div className="flex justify-between">
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <span className="text-amber-600 font-bold">{item.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Menu Desserts */}
          <div className="md:w-1/3 md:pl-6">
            <h3 className="text-2xl font-semibold text-amber-600 mb-6 pb-2 border-b-2 border-amber-200">Desserts</h3>
            <ul>
              {menuData.desserts.map((item, index) => (
                <li key={index} className="mb-6">
                  <div className="flex justify-between">
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <span className="text-amber-600 font-bold">{item.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <button 
            onClick={() => window.open('/menu-complet.pdf', '_blank')}
            className="inline-flex items-center bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full transition duration-300"
          >
            <i className="fas fa-file-pdf mr-2"></i>
            Voir le menu complet (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
