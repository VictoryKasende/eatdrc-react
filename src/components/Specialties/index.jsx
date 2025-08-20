import React from 'react';
import { dishes } from '../../data/dishes';
import DishCard from '../DishCard';

const Specialties = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Nos Spécialités</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(dishes).map(([dishId, dish]) => (
            <DishCard key={dishId} dishId={dishId} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;
