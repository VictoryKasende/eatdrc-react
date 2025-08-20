import React from 'react';

const About = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
            <img 
              src="https://images.unsplash.com/photo-1720799359126-2cda1a741c52?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Notre chef" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Notre Histoire</h2>
            <p className="text-gray-600 mb-4">
              Fondé en 2025, Le EatDRC est un lieu incontournable pour les amateurs de cuisine traditionnelle congolaise revisitée avec une touche moderne.
            </p>
            <p className="text-gray-600 mb-6">
              Notre chef, Mujinga Roz, formée dans les meilleures écoles de cuisine française & congolaise, sélectionne personnellement chaque produit pour vous offrir une expérience culinaire exceptionnelle.
            </p>
            <div className="flex items-center">
              <i className="fas fa-leaf text-amber-600 text-2xl mr-3"></i>
              <span className="text-gray-700">Produits frais et locaux</span>
            </div>
            <div className="flex items-center mt-3">
              <i className="fas fa-wine-glass-alt text-amber-600 text-2xl mr-3"></i>
              <span className="text-gray-700">Carte des vins internationaux soigneusement sélectionnée</span>
            </div>
            <div className="flex items-center mt-3">
              <i className="fas fa-heart text-amber-600 text-2xl mr-3"></i>
              <span className="text-gray-700">Service attentionné et chaleureux a la congolaise</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
