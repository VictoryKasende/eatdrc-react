import React, { useState } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1720799359126-2cda1a741c52?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Chef en cuisine"
    },
    {
      id: 2,
      src: "https://i.pinimg.com/1200x/ee/8f/f2/ee8ff2a6b58918691abc557c6a41b05a.jpg",
      alt: "Plat traditionnel"
    },
    {
      id: 3,
      src: "https://i.pinimg.com/736x/14/11/7a/14117a76a3fe219ecb4c5484f18fef74.jpg",
      alt: "Spécialité congolaise"
    },
    {
      id: 4,
      src: "https://i.pinimg.com/1200x/2b/de/ec/2bdeec082dd7c7bc08fb640a2f3a4fee.jpg",
      alt: "Plat traditionnel"
    },
    {
      id: 5,
      src: "https://i.pinimg.com/736x/03/04/52/03045238291dc7662e5c13b12afdf216.jpg",
      alt: "Cuisine congolaise"
    },
    {
      id: 6,
      src: "https://i.pinimg.com/1200x/3b/b4/43/3bb4439887b86f395544d0d2e07f2ef6.jpg",
      alt: "Spécialité maison"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1702827482755-cb3c3fdef0c7?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Ambiance restaurant"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1527&q=80",
      alt: "Intérieur restaurant"
    }
  ];

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="galerie" className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Galerie</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image) => (
            <img
              key={image.id}
              src={image.src}
              alt={image.alt}
              className="w-full h-48 object-cover rounded-lg shadow hover:shadow-lg transition duration-300 cursor-pointer"
              onClick={() => openModal(image)}
            />
          ))}
        </div>
      </div>

      {/* Modal pour la galerie */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl w-full p-4">
            <span 
              className="absolute top-4 right-4 text-white text-3xl cursor-pointer z-10"
              onClick={closeModal}
            >
              &times;
            </span>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt}
              className="w-full max-h-screen object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
