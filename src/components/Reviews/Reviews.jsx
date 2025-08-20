import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import Login from '../Auth/Login';
import Register from '../Auth/Register';

const Reviews = () => {
  const { user, addReview, getReviews } = useAppContext();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showAddReview, setShowAddReview] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: ''
  });

  const reviews = getReviews ? getReviews() : [
    {
      id: 1,
      name: "Marie Kas.",
      rating: 5,
      comment: "Excellente expérience culinaire. Service impeccable et ambiance chaleureuse.",
      date: "12/06/2025"
    },
    {
      id: 2,
      name: "Pierre Kal.",
      rating: 4.5,
      comment: "EatDRC charmant avec une cuisine raffinée. Nous reviendrons certainement.",
      date: "28/05/2025"
    },
    {
      id: 3,
      name: "Sophie Mali.",
      rating: 5,
      comment: "Cadre agréable, personnel attentionné et plats délicieux. Je recommande vivement ce restaurant.",
      date: "15/05/2025"
    }
  ];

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

  const handleAddReviewClick = () => {
    if (!user) {
      alert('Veuillez vous connecter pour laisser un avis.');
      setShowLogin(true);
      return;
    }
    setShowAddReview(true);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    const reviewData = {
      ...formData,
      name: user.name,
      date: new Date().toLocaleDateString('fr-FR'),
      customerEmail: user.email
    };

    if (addReview) {
      addReview(reviewData);
    }
    
    alert('Merci pour votre avis !');
    setFormData({ rating: 5, comment: '' });
    setShowAddReview(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="flex items-center text-amber-400">
        {[...Array(fullStars)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
        {[...Array(5 - Math.ceil(rating))].map((_, i) => (
          <i key={i + fullStars} className="far fa-star text-gray-300"></i>
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Avis Clients</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-gray-50 p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                {renderStars(review.rating)}
                <span className="text-gray-500 text-sm ml-2">{review.date}</span>
              </div>
              <p className="text-gray-700 mb-4 italic">"{review.comment}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                  <i className="fas fa-user text-gray-500"></i>
                </div>
                <span className="font-medium text-gray-800">{review.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bouton pour ajouter un avis */}
        <div className="text-center mt-12">
          <button
            onClick={handleAddReviewClick}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full transition duration-300"
          >
            {user ? 'Laisser un avis' : 'Se connecter pour laisser un avis'}
          </button>
        </div>

        {/* Modal pour ajouter un avis */}
        {showAddReview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Laisser un avis</h3>
                <button 
                  onClick={() => setShowAddReview(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Note</label>
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                    <option value={4}>⭐⭐⭐⭐ Très bien</option>
                    <option value={3}>⭐⭐⭐ Bien</option>
                    <option value={2}>⭐⭐ Moyen</option>
                    <option value={1}>⭐ Décevant</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Commentaire</label>
                  <textarea
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Partagez votre expérience..."
                    required
                  ></textarea>
                </div>

                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="flex-1 bg-amber-600 text-white py-2 px-4 rounded-lg hover:bg-amber-700 transition duration-300 font-medium"
                  >
                    Publier l'avis
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddReview(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition duration-300"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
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

export default Reviews;
