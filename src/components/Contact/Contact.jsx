import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Votre message a bien été envoyé. Nous vous répondrons dès que possible.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <>
      <section id="contact" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Nous Contacter</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2 p-8">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contactName" className="block text-gray-700 font-medium mb-1">
                        Nom
                      </label>
                      <input
                        type="text"
                        id="contactName"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="contactEmail" className="block text-gray-700 font-medium mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        id="contactEmail"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="contactSubject" className="block text-gray-700 font-medium mb-1">
                        Sujet
                      </label>
                      <input
                        type="text"
                        id="contactSubject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="contactMessage" className="block text-gray-700 font-medium mb-1">
                        Message
                      </label>
                      <textarea
                        id="contactMessage"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                    >
                      Envoyer
                    </button>
                  </form>
                </div>
                
                <div className="md:w-1/2 bg-gray-800 text-white p-8">
                  <h3 className="text-2xl font-bold mb-6">Informations</h3>
                  
                  <div className="mb-8">
                    <h4 className="text-xl font-semibold mb-3">Adresse</h4>
                    <div className="flex items-start">
                      <i className="fas fa-map-marker-alt mt-1 mr-3 text-amber-400"></i>
                      <div>
                        <p>EatDRC</p>
                        <p>14 Rue Kasapa</p>
                        <p>11001 Lubumbashi, RDC</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="text-xl font-semibold mb-3">Contact</h4>
                    <div className="flex items-center mb-2">
                      <i className="fas fa-phone mr-3 text-amber-400"></i>
                      <span>08 92 63 58 90</span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-envelope mr-3 text-amber-400"></i>
                      <span>contact@EatDRC.cd</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-semibold mb-3">Réseaux sociaux</h4>
                    <div className="flex space-x-4">
                      <a 
                        href="https://www.facebook.com/vina.coeurdecristal?mibextid=ZbWKwL" 
                        className="text-white hover:text-amber-400 transition duration-300"
                      >
                        <i className="fab fa-facebook-f text-xl"></i>
                      </a>
                      <a 
                        href="https://www.instagram.com/iammujinga?igsh=MXBra20zbjN4amFxcg==" 
                        className="text-white hover:text-amber-400 transition duration-300"
                      >
                        <i className="fab fa-instagram text-xl"></i>
                      </a>
                      <a 
                        href="https://x.com/iammujinga?t=Xlxq3-xwEl2L_7ZuRYnVaw&s=35" 
                        className="text-white hover:text-amber-400 transition duration-300"
                      >
                        <i className="fab fa-twitter text-xl"></i>
                      </a>
                      <a 
                        href="#" 
                        className="text-white hover:text-amber-400 transition duration-300"
                      >
                        <i className="fab fa-tripadvisor text-xl"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carte */}
      <div className="h-96 w-full">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.8973421128276!2d27.482289274054402!3d-11.630664934290987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1972393e9d335885%3A0xa1ba338d6db113e5!2sFacult%C3%A9%20des%20Sciences%2C%20B%C3%A2timent%20G%C3%A9ologie!5e0!3m2!1sfr!2scd!4v1755457455792!5m2!1sfr!2scd"
          width="100%" 
          height="100%" 
          style={{border:0}} 
          allowFullScreen="" 
          loading="lazy" 
          className="filter grayscale-20"
        ></iframe>
      </div>
    </>
  );
};

export default Contact;
