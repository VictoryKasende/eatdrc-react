import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

const ManageMenu = () => {
  const { menuData, addMenuItem, updateMenuItem, deleteMenuItem } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('entrees');
  const [editingItem, setEditingItem] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: ''
  });

  const categories = [
    { id: 'entrees', name: 'Entrées' },
    { id: 'plats', name: 'Plats Principaux' },
    { id: 'desserts', name: 'Desserts' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingItem !== null) {
      updateMenuItem(activeCategory, editingItem, formData);
      setEditingItem(null);
    } else {
      addMenuItem(activeCategory, formData);
    }
    
    setFormData({ name: '', price: '', description: '', image: '' });
    setShowAddForm(false);
  };

  const handleEdit = (index, item) => {
    setEditingItem(index);
    setFormData(item);
    setShowAddForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
      deleteMenuItem(activeCategory, index);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', description: '', image: '' });
    setEditingItem(null);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Gestion du Menu</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition duration-300 font-medium"
        >
          <i className="fas fa-plus mr-2"></i>
          Ajouter un plat
        </button>
      </div>

      {/* Onglets des catégories */}
      <div className="flex space-x-1 bg-amber-50 p-1 rounded-lg border border-amber-200">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition duration-300 ${
              activeCategory === category.id
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-amber-700 hover:text-amber-800 hover:bg-amber-100'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Liste des éléments du menu */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {categories.find(c => c.id === activeCategory)?.name}
          </h3>
          
          {menuData[activeCategory]?.length > 0 ? (
            <div className="space-y-4">
              {menuData[activeCategory].map((item, index) => (
                <div key={index} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                    <p className="text-amber-600 font-bold mt-2">{item.price}</p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(index, item)}
                      className="text-blue-600 hover:text-blue-700 p-2"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Aucun élément dans cette catégorie</p>
          )}
        </div>
      </div>

      {/* Formulaire d'ajout/modification */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                {editingItem !== null ? 'Modifier' : 'Ajouter'} un plat
              </h3>
              <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                <i className="fas fa-times"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Nom du plat</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Prix</label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  placeholder="ex: 25.000fc"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">URL de l'image</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  placeholder="https://..."
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-amber-600 text-white py-2 px-4 rounded-lg hover:bg-amber-700 transition duration-300"
                >
                  {editingItem !== null ? 'Modifier' : 'Ajouter'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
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
  );
};

export default ManageMenu;
