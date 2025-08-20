import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center">
              <i className="fas fa-utensils text-2xl text-amber-600 mr-2"></i>
              <h2 className="text-xl font-bold">EatDRC</h2>
            </div>
            <p className="text-gray-400 mt-2">Cuisine traditionnelle 2025</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <div className="flex space-x-4 mb-4">
              <a 
                href="https://www.facebook.com/vina.coeurdecristal?mibextid=ZbWKwL" 
                className="text-gray-400 hover:text-amber-400 transition duration-300"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
                href="https://www.instagram.com/iammujinga?igsh=MXBra20zbjN4amFxcg==" 
                className="text-gray-400 hover:text-amber-400 transition duration-300"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="https://x.com/iammujinga?t=Xlxq3-xwEl2L_7ZuRYnVaw&s=35" 
                className="text-gray-400 hover:text-amber-400 transition duration-300"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-amber-400 transition duration-300"
              >
                <i className="fab fa-tripadvisor"></i>
              </a>
            </div>
            <p className="text-gray-400 text-sm">&copy; 2025 . Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
