import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import Login from '../Auth/Login';
import Register from '../Auth/Register';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const { visitors, favoritesCount, user, logout } = useAppContext();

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

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <i className="fas fa-utensils text-2xl text-amber-600 mr-2"></i>
            <h1 className="text-xl font-bold text-gray-800">EatDRC</h1>
            <span className="stats-badge">{visitors} visiteur{visitors > 1 ? 's' : ''}</span>
          </div>
          
          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              <li><a href="#accueil" className="text-gray-700 hover:text-amber-600 transition">Accueil</a></li>
              <li><a href="#menu" className="text-gray-700 hover:text-amber-600 transition">Menu</a></li>
              <li>
                <a href="#favoris" className="text-gray-700 hover:text-amber-600 transition">
                  Mes Favoris <span className="stats-badge">{favoritesCount}</span>
                </a>
              </li>
              <li><a href="#galerie" className="text-gray-700 hover:text-amber-600 transition">Galerie</a></li>
              <li><a href="#contact" className="text-gray-700 hover:text-amber-600 transition">Contact</a></li>
            </ul>
          </nav>

          <div className="flex items-center space-x-4">
            {/* <button
              onClick={() => window.open('/menu-complet.pdf', '_blank')}
              className="hidden lg:flex items-center text-amber-600 hover:text-amber-700 border border-amber-600 hover:border-amber-700 transition px-3 py-1 rounded-lg font-medium"
              title="Télécharger le menu complet"
            >
              <i className="fas fa-file-pdf mr-2"></i>
              Menu PDF
            </button> */}
            
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Bonjour, {user.name}</span>
                {user.role === 'admin' && (
                  <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                    Admin
                  </span>
                )}
                <button
                  onClick={logout}
                  className="text-red-600 hover:text-red-700 transition"
                >
                  <i className="fas fa-sign-out-alt"></i>
                </button>
              </div>
            ) : (
              <div className="hidden md:flex space-x-2">
                <button
                  onClick={() => setShowLogin(true)}
                  className="text-amber-600 hover:text-amber-700 border border-amber-600 hover:border-amber-700 transition px-4 py-2 rounded-lg font-medium"
                >
                  Connexion
                </button>
                <button
                  onClick={() => setShowRegister(true)}
                  className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition font-medium"
                >
                  S'inscrire
                </button>
              </div>
            )}
            
            <button 
              className="md:hidden text-gray-700" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className="fas fa-bars text-2xl"></i>
            </button>
          </div>
        </div>
        
        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden bg-white w-full py-2 px-4 shadow-md">
            <ul className="flex flex-col space-y-3">
              <li><a href="#accueil" className="block text-gray-700 hover:text-amber-600 transition">Accueil</a></li>
              <li><a href="#menu" className="block text-gray-700 hover:text-amber-600 transition">Menu</a></li>
              <li>
                <a href="#favoris" className="block text-gray-700 hover:text-amber-600 transition">
                  Mes Favoris <span className="stats-badge">{favoritesCount}</span>
                </a>
              </li>
              <li><a href="#galerie" className="block text-gray-700 hover:text-amber-600 transition">Galerie</a></li>
              <li><a href="#contact" className="block text-gray-700 hover:text-amber-600 transition">Contact</a></li>
              <li>
                {/* <button
                  onClick={() => window.open('/menu-complet.pdf', '_blank')}
                  className="block w-full text-left text-amber-600 hover:text-amber-700 border border-amber-600 hover:border-amber-700 transition py-2 px-4 rounded-lg font-medium"
                >
                  <i className="fas fa-file-pdf mr-2"></i>
                  Menu complet (PDF)
                </button> */}
              </li>
              
              {!user && (
                <>
                  <li>
                    <button
                      onClick={() => setShowLogin(true)}
                      className="block w-full text-left text-amber-600 hover:text-amber-700 border border-amber-600 hover:border-amber-700 transition py-2 px-4 rounded-lg font-medium"
                    >
                      Connexion
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setShowRegister(true)}
                      className="block w-full bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition font-medium"
                    >
                      S'inscrire
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        )}
      </header>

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

export default Header;
