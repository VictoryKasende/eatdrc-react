import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import Login from '../Auth/Login';
import Register from '../Auth/Register';

const Reservation = () => {
  const { addReservation, user } = useAppContext();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Veuillez vous connecter pour effectuer une réservation.');
      setShowLogin(true);
      return;
    }

    const reservationData = {
      ...formData,
      customerEmail: user.email,
      customerName: user.name
    };
    
    addReservation(reservationData);
    alert('Merci pour votre réservation ! Nous vous contacterons pour confirmation.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2'
    });
  };

  return (
    <section id="reservation" className="py-16 bg-amber-600 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Réservez votre table</h2>
        
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 bg-amber-700 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">Horaires d'ouverture</h3>
              <ul className="space-y-3">
                <li className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span>12h - 14h30 / 19h - 22h30</span>
                </li>
                <li className="flex justify-between">
                  <span>Samedi</span>
                  <span>12h - 15h / 19h - 23h</span>
                </li>
                <li className="flex justify-between">
                  <span>Dimanche</span>
                  <span>12h - 15h</span>
                </li>
              </ul>
              
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-4">Contact</h3>
                <div className="flex items-center mb-3">
                  <i className="fas fa-map-marker-alt mr-3"></i>
                  <span>14 Avenue Kasapa, 11001 Lubumbashi</span>
                </div>
                <div className="flex items-center mb-3">
                  <i className="fas fa-phone mr-3"></i>
                  <span>08 92 63 58 90</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-envelope mr-3"></i>
                  <span>contact@EatDRC.cd</span>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-1">
                    Nom
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-medium mb-1">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="date" className="block text-gray-700 font-medium mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="time" className="block text-gray-700 font-medium mb-1">
                    Heure
                  </label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="guests" className="block text-gray-700 font-medium mb-1">
                    Nombre de personnes
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                  >
                    <option value="1">1 personne</option>
                    <option value="2">2 personnes</option>
                    <option value="3">3 personnes</option>
                    <option value="4">4 personnes</option>
                    <option value="5">5 personnes</option>
                    <option value="6">6 personnes</option>
                    <option value="7">7 personnes</option>
                    <option value="8">8+ personnes</option>
                  </select>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                  {user ? 'Réserver' : 'Se connecter pour réserver'}
                </button>
                
                {!user && (
                  <div className="mt-4 text-center text-gray-600">
                    <p className="mb-2">Pas encore de compte ?</p>
                    <button
                      onClick={() => setShowRegister(true)}
                      className="text-amber-600 hover:text-amber-700 font-medium"
                    >
                      Créer un compte
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
      
      {/* Modals d'authentification */}
      {showLogin && (
        <Login onClose={closeModals} switchToRegister={switchToRegister} />
      )}
      {showRegister && (
        <Register onClose={closeModals} switchToLogin={switchToLogin} />
      )}
    </section>
  );
};

export default Reservation;
