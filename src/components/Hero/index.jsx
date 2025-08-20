import React from 'react';

const Hero = () => {
  return (
    <section id="accueil" className="relative h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <img 
        src="https://images.unsplash.com/photo-1702827487086-9ab8a573d825?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
        alt="Intérieur du restaurant" 
        className="absolute inset-0 w-full h-full object-cover blur-sm"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 text-center px-4">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Bienvenue au EatDRC</h2>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Cuisine traditionnelle préparée avec des produits frais et locaux
        </p>
        <a 
          href="#reservation" 
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 pulse inline-block"
        >
          Réserver une table
        </a>
      </div>
    </section>
  );
};

export default Hero;
